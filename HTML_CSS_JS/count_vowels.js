function runProgram(input) {
    input = input.trim().split("\n");
    let idx = 0;
    let t = parseInt(input[idx++]);
    const vowels = new Set(["a","e","i","o","u"]);

    while (t--) {
        let [n, m] = input[idx++].split(" ").map(Number);
        let matrix = [];

        for (let i = 0; i < n; i++) {
            matrix.push(input[idx++].trim().split(" "));
        }

        // If width > height, impossible to form V path
        if (n < m) {
            console.log(-1);
            continue;
        }

        let count = 0;
        let i = 0, j = m - 1;

        // First half: go down-left M steps
        for (let step = 0; step < m; step++) {
            if (vowels.has(matrix[i][j])) count++;
            i++; j--;
        }

        // After loop, we are at (M, 1) or (m-1, 0 in zero indexing)
        // Move down-right until we reach (N, M)
        j = 1; // second column

        while (i < n && j < m) {
            if (vowels.has(matrix[i][j])) count++;
            i++; j++;
        }

        // If we did not reach bottom-right successfully
        if (!(i === n && j === m)) {
            console.log(-1);
        } else {
            console.log(count);
        }
    }
}

// Boilerplate for online judge
if (typeof process !== "undefined") {
    process.stdin.resume();
    process.stdin.setEncoding("utf8");
    let data = "";
    process.stdin.on("data", (chunk) => data += chunk);
    process.stdin.on("end", () => runProgram(data));
}
