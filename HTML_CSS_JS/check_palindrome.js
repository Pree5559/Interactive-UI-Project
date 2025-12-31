function runProgram(input) {
    input = input.trim();
    let str = input;
    checkPalindrome(str);
}

function checkPalindrome(str) {
    let l = 0, r = str.length - 1;

    while (l < r) {
        if (str[l] !== str[r]) {
            console.log("No");
            return;
        }
        l++;
        r--;
    }
    console.log("Yes");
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
