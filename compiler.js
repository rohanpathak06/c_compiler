// Simple C interpreter/compiler simulation
// In a real implementation, this would use WebAssembly or call a backend API

const editor = document.getElementById('editor');
const output = document.getElementById('output');
const compileBtn = document.getElementById('compileBtn');
const clearBtn = document.getElementById('clearBtn');

// Tab key support in textarea
editor.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        e.preventDefault();
        const start = this.selectionStart;
        const end = this.selectionEnd;
        this.value = this.value.substring(0, start) + '    ' + this.value.substring(end);
        this.selectionStart = this.selectionEnd = start + 4;
    }
});

// Event listeners
compileBtn.addEventListener('click', compileAndRun);
clearBtn.addEventListener('click', clearOutput);

/**
 * Clear the output terminal
 */
function clearOutput() {
    output.innerHTML = 'Output cleared.<span class="typing-cursor">▋</span>';
}

/**
 * Compile and run the C code
 */
function compileAndRun() {
    const code = editor.value;
    output.innerHTML = '<span class="warning">» Compiling...</span>\n';
    
    setTimeout(() => {
        try {
            const result = executeC(code);
            output.innerHTML = result;
        } catch (error) {
            output.innerHTML = `<span class="error">» Compilation Error:</span>\n${error.message}`;
        }
    }, 500);
}

/**
 * Execute C code (simplified simulation)
 * @param {string} code - The C source code
 * @returns {string} - HTML formatted output
 */
function executeC(code) {
    let outputText = '<span class="success">» Compilation successful!</span>\n';
    outputText += '<span class="success">» Executing program...</span>\n';
    outputText += '─'.repeat(50) + '\n\n';

    // Simple pattern matching for common C operations
    // This is a VERY basic simulation for demonstration purposes
    
    // Check for basic syntax errors
    if (!code.includes('int main')) {
        throw new Error('No main() function found');
    }
    
    // Extract printf statements
    const printfPattern = /printf\s*\(\s*"([^"]*)"/g;
    let match;
    let execOutput = '';

    while ((match = printfPattern.exec(code)) !== null) {
        let printStr = match[1];
        // Handle escape sequences
        printStr = printStr.replace(/\\n/g, '\n')
                         .replace(/\\t/g, '\t')
                         .replace(/\\\\/g, '\\');
        
        // Simple variable substitution (limited)
        if (printStr.includes('%d')) {
            // For Fibonacci example, compute it
            if (code.includes('Fibonacci')) {
                const fib = computeFibonacci(10);
                printStr = printStr.replace('%d', '10');
                execOutput += printStr;
                execOutput += fib.join(' ') + '\n';
                continue;
            } else {
                printStr = printStr.replace(/%d/g, '42');
            }
        } else if (printStr.includes('%s')) {
            printStr = printStr.replace(/%s/g, 'string');
        } else if (printStr.includes('%f')) {
            printStr = printStr.replace(/%f/g, '3.14');
        } else if (printStr.includes('%c')) {
            printStr = printStr.replace(/%c/g, 'A');
        }
        
        execOutput += printStr;
    }

    // If no output was captured, provide a generic message
    if (!execOutput.trim()) {
        execOutput = 'Program executed successfully.\n(No output to display)\n';
    }

    outputText += execOutput;
    outputText += '\n' + '─'.repeat(50) + '\n';
    outputText += '<span class="success">» Program exited with code 0</span>\n';
    outputText += '<span class="typing-cursor">▋</span>';

    return outputText;
}

/**
 * Compute Fibonacci sequence
 * @param {number} n - Number of Fibonacci numbers to generate
 * @returns {Array} - Array of Fibonacci numbers
 */
function computeFibonacci(n) {
    const fib = [];
    for (let i = 0; i < n; i++) {
        if (i <= 1) {
            fib.push(i);
        } else {
            fib.push(fib[i - 1] + fib[i - 2]);
        }
    }
    return fib;
}

/**
 * Initialize the terminal with welcome message
 */
function initializeTerminal() {
    output.innerHTML = '<span class="success">» System initialized</span>\n';
    output.innerHTML += '<span class="success">» Ready to compile C code</span>\n';
    output.innerHTML += '<span class="warning">» Click "Compile & Run" to execute</span>\n';
    output.innerHTML += '<span class="typing-cursor">▋</span>';
}

// Initialize on page load
window.addEventListener('load', () => {
    setTimeout(initializeTerminal, 1000);
});
