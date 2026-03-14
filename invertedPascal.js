const rows = 5;

// Loop from 4 down to 0 (representing the 5th row down to the 1st row of Pascal's Triangle)
for (let i = rows - 1; i >= 0; i--) {
    let output = "";

    // 1. Add leading spaces
    for (let s = 0; s < (rows - 1 - i); s++) {
        output += " ";
    }

    // 2. Calculate Pascal's row values
    let val = 1;
    for (let j = 0; j <= i; j++) {
        output += val + " ";
        // Binomial coefficient formula: val = val * (i - j) / (j + 1)
        val = val * (i - j) / (j + 1);
    }

    console.log(output.trimEnd());
}
