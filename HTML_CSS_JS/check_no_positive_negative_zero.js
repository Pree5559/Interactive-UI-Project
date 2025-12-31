function runProgram(input) {
    input = input.trim();
    let num = input;
    checkNumber(num);
}


function checkNumber(num) {
    if (num > 0) console.log("Positive");
    else if (num < 0) console.log("Negative");
    else console.log("Zero");
}
process.stdin.resume();
process.stdin.setEncoding("ascii");
let read = "";

process.stdin.on("data", function (input) {
    read += input;
});

process.stdin.on("end", function () {
    read = read.trim();
    runProgram(read);
});
