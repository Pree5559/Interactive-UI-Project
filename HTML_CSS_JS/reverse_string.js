function reverseStrings(arr, t) {
    for (let i = 0; i < t; i++) {
        let s = arr[i].trim();
        let reversed = "";

        for (let j = s.length - 1; j >= 0; j--) {
            reversed += s[j];
        }

        console.log(reversed);
    }
}

function runProgram(input) {
    input = input.trim().split("\n");
    let t = parseInt(input[0]);
    let arr = input.slice(1);

    reverseStrings(arr, t);
}

process.stdin.resume();
process.stdin.setEncoding("utf-8");
let inputData = "";
process.stdin.on("data", function (input) {
    inputData += input;
});
process.stdin.on("end", function () {
    runProgram(inputData);
});
