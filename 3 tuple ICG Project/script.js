function precedence(op) {
    if (op == '+' || op == '-') return 1;
    if (op == '*' || op == '/') return 2;
    return 0;
}

// Infix → Postfix
function infixToPostfix(infix) {
    let stack = [];
    let postfix = "";

    for (let ch of infix) {
        if (/[a-zA-Z0-9]/.test(ch)) {
            postfix += ch;
        } 
        else if (ch === '(') {
            stack.push(ch);
        } 
        else if (ch === ')') {
            while (stack.length && stack[stack.length - 1] !== '(') {
                postfix += stack.pop();
            }
            stack.pop();
        } 
        else {
            while (stack.length && precedence(stack[stack.length - 1]) >= precedence(ch)) {
                postfix += stack.pop();
            }
            stack.push(ch);
        }
    }

    while (stack.length) {
        postfix += stack.pop();
    }

    return postfix;
}

// Generate 3AC + Tuple
function generate3AC(postfix) {
    let stack = [];
    let t = 1;
    let tac = "";
    let tuple = "";

    for (let ch of postfix) {
        if (/[a-zA-Z0-9]/.test(ch)) {
            stack.push(ch);
        } else {
            let b = stack.pop();
            let a = stack.pop();

            let temp = "t" + t++;

            // 3-address code
            tac += `${temp} = ${a} ${ch} ${b}\n`;

            // 3-tuple
            tuple += `(${ch}, ${a}, ${b})\n`;

            stack.push(temp);
        }
    }

    return { tac, tuple };
}

// Generate Output
function process() {
    let infix = document.getElementById("infix").value;

    if (!/^[a-zA-Z0-9+\-*/()]+$/.test(infix)) {
        document.getElementById("output").innerText = "Invalid Expression!";
        return;
    }

    let postfix = infixToPostfix(infix);
    let result = generate3AC(postfix);

    document.getElementById("output").innerText =
        "Postfix: " + postfix +
        "\n\n3-Address Code:\n" + result.tac +
        "\n3-Tuple Representation:\n" + result.tuple;
}

// AUTOMATED TESTING
function runTests() {
    let tests = [
        {input: "a+b*c", expected: "abc*+"},
        {input: "(a+b)*c", expected: "ab+c*"},
        {input: "a+b", expected: "ab+"},
        {input: "a+b@c", expected: "error"}
    ];

    let output = "Automated Test Results:\n\n";

    tests.forEach((test, i) => {
        let result;

        if (!/^[a-zA-Z0-9+\-*/()]+$/.test(test.input)) {
            result = "error";
        } else {
            result = infixToPostfix(test.input);
        }

        if (result === test.expected) {
            output += `Test ${i+1}: PASS\n`;
        } else {
            output += `Test ${i+1}: FAIL\n`;
        }
    });

    document.getElementById("testOutput").innerText = output;
}