function runProgram(input) {
  let [A, B, C] = input.trim().split(" ").map(Number);
    multiplyAndAdd(A, B, C);
}

function multiplyAndAdd(A, B, C) {
    let res = (A * B) + C;
    console.log(res);
}

if (process.env.USER === "") {
  runProgram(``);
} else {
  process.stdin.resume();
  process.stdin.setEncoding("ascii");
  let read = "";
  process.stdin.on("data", function (input) {
    read += input;
  });
  process.stdin.on("end", function () {
    read = read.replace(/\n$/, "");
    read = read.replace(/\n$/, "");
    runProgram(read);
  });
  process.on("SIGINT", function () {
    read = read.replace(/\n$/, "");
    runProgram(read);
    process.exit(0);
  });
}
