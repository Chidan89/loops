function isPrime(n) {
    if (!Number.isInteger(n)) {
        return "Error: Input must be an integer";
    }
    if (n < 2) return false;
    if (n === 2) return true;
    if (n % 2 ===0) return false;
    for (let i = 3; i<=Math.sqrt(n); i += 2) {
        if (n % i ===0) return false;
    }
    return true;
}

function nextPrime(n) {
    if (!Number.isInteger(n)) {
        return "Error: Input must be an integer";
    }
    let current = n+1
    while (!isPrime(current)) {
        current++;
    }
    return current;
}

function primesInRange(lo,hi) {
    if (!Number.isInteger(lo) || !Number.isInteger(hi)) {
        return "Error: Input must be an integer";
    }
    if (lo > hi) {
        [lo,hi] = [hi,lo];
    }
    if (hi < 2) return [];
    const primes = [];
    for (let n = lo; n <= hi; n++) {
        if (isPrime(n)) {
            primes.push(n);
        }
    }
    return primes;
}

console.log(isPrime(29));
console.log(isPrime(1));
console.log(nextPrime(13));
console.log(nextPrime(30));
console.log(primesInRange(10,20));
console.log(primesInRange(22,22));
console.log(primesInRange(20,10));



function encode(text) {
    if (typeof text !== "string") {
        return "Error: Input must be a string";
    }
    if (text.length === 0) return "";
    let result = "";
    let count = 1;
    for (let i = 1; i <= text.length; i++) {
        if (text[i] === text[i - 1]) {
            count++;
        }
        else {
            result += text[i - 1] + count;
            count = 1;
        }
    }
    return result;
}

function decode(rle) {
    if (typeof rle !== "string") {
        return "error: input must be a string";
    }
    if (rle.length === 0) {
        return "";
    }
    let result = "";
    let i = 0;
    while (i < rle.length) {
        let char = rle[i];
        i++;
        if (i >= rle.length) {
        return "error: missing count after character";
    }
    let numStr = "";
     while (i < rle.length && rle[i] >= "0" && rle[i] <= "9") {
        numStr += rle[i];
        i++;
     }
     if (numStr === "") {
        return "error: missing count after character";
     }
     let count = Number(numStr);
     if (isNaN(count) || count < 0) {
        return "error: invalid count";
     }
     result += char.repeat(count);
    }
    return result;
}

console.log(encode("aaabbc"));
console.log(encode("xxxxxx"));
console.log(decode("x6"));
console.log(decode("a1b10c0"));
console.log(decode("a"));
console.log(decode("a-1"));


function gradebookStats(scores) {
    if (!Array.isArray(scores) || scores.length === 0) {
         return "error: scores list cannot be empty";
    }
    for (let i = 0; i < scores.length; i++) {
        let s = scores[i];
        if (typeof s !== "number" || s < 0 || s > 100) {
            return "error: invalid score " + s;
        }
    }
    let sum = 0;
    for (let i = 0; i < scores.length; i++) {
        sum += scores[i];
    }
    let avg = sum / scores.length;
    avg = Math.round(avg * 10) / 10;

    let min = scores[0];
    let max = scores[0];
    for (let i = 1; i < scores.length; i++) {
        if (scores[i] < min) min = scores[i];
        if (scores[i] > max) max = scores[i];
    }

    let sorted = scores.slice().sort(function(a, b) { return a - b; });
    let mid = Math.floor(sorted.length / 2);
    let median;
    if (sorted.length % 2 === 0) {
        median = (sorted[mid - 1] + sorted[mid]) / 2;
    } else {
        median = sorted[mid];
    }

    let letter;
    if (avg >= 70) {
        letter = "A";
    } else if (avg >= 60) {
        letter = "B";
    } else if (avg >= 50) {
        letter = "C";
    } else if (avg >= 45) {
        letter = "D";
    } else {
        letter = "F";
    }
    return {
        avg: avg,
        min: min,
        max: max,
         median: median,
         letter: letter
    }
}

console.log(gradebookStats([78, 55, 92, 63, 81]));
console.log(gradebookStats([40, 49, 50, 50, 60]));
console.log(gradebookStats([]));
console.log(gradebookStats(20,110));


function checkTicTacToe(board) {
    if (!Array.isArray(board) || board.length !== 9) {
        return "error: board must have 9 items";
    }
    let countX = 0;
    let countO = 0;
    for (let i = 0; i < board.length; i++) {
        if (board[i] === "X") countX++;
        else if (board[i] === "O") countO++;
        else if (board[i] !== "") return "error: invalid symbol " + board[i];
    }
    if (!(countX === countO || countX === countO + 1)) {
        return "Invalid";
    }
    let lines = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];
    let xWins = false;
    let oWins = false;
    for (let i = 0; i < lines.length; i++) {
        let [a, b, c] = lines[i];
        if (board[a] !== "" && board[a] === board[b] && board[b] === board[c]) {
            if (board[a] === "X") xWins = true;
            if (board[a] === "O") oWins = true;
        }
    }
    if (xWins && oWins) return "Invalid";
    if (xWins && countX !== countO + 1) return "Invalid";
    if (oWins && countX !== countO) return "Invalid";
    if (xWins) return "X wins";
    if (oWins) return "O wins";
    if (countX + countO === 9) return "Draw";
    return "Ongoing";
}

console.log(checkTicTacToe(["X","X","X","O","O","","","",""]));
console.log(checkTicTacToe(["X","O","X","O","X","O","O","X","O"]));
console.log(checkTicTacToe(["O","O","O","X","","","","","X"]));


function passwordStrength(pw) {
    let score = 0;
    score += pw.length * 2;
    let hasLower = false;
    let hasUpper = false;
    let hasDigit = false;
    let hasSymbol = false;
    let symbols = "!@#$%^&*()_+[]{}|;:',.<>?/`~";

    for (let i = 0; i < pw.length; i++) {
        let ch = pw[i];
        if (ch >= "a" && ch <= "z") hasLower = true;
        else if (ch >= "A" && ch <= "Z") hasUpper = true;
        else if (ch >= "0" && ch <= "9") hasDigit = true;
        else if (symbols.includes(ch)) hasSymbol = true;
    }
    if (hasLower) score += 1;
    if (hasUpper) score += 1;
    if (hasDigit) score += 1;
    if (hasSymbol) score += 2;
    for (let i = 0; i < pw.length - 1; i++) {
        if (pw[i] === pw[i + 1]) {
            score -= 1;
        }
    }
    for (let i = 0; i < pw.length - 2; i++) {
        let a = pw.charCodeAt(i);
        let b = pw.charCodeAt(i + 1);
        let c = pw.charCodeAt(i + 2);
        if (b === a + 1 && c === b + 1) {
            score -= 2;
        }
    }
    let label;
    if (score >= 20) label = "Very Strong";
    else if (score >= 15) label = "Strong";
    else if (score >= 10) label = "Medium";
    else if (score >= 6) label = "Weak";
    else label = "Very Weak";
    return { score: score, label: label };
}

console.log(passwordStrength(""));
console.log(passwordStrength("abc"));
console.log(passwordStrength("Abc123!"));
console.log(passwordStrength("123"));
console.log(passwordStrength("A!b2C3d4E5"));


