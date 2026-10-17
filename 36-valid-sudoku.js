/**
 * @param {character[][]} board
 * @return {boolean}
 */
var isValidSudoku = function (board) {
    for (const row of board) {
        let rowSet = new Set()
        for (const entry of row) {
            if (entry == ".")
                continue
            if (rowSet.has(entry)) {
                return false;
            }
            rowSet.add(entry)
        }
    }
    for (let c = 0; c < 9; c++) {
        let columnSet = new Set()
        for (let e = 0; e < 9; e++) {
            let entry = board[e][c]
            if (entry == ".")
                continue
            if (columnSet.has(entry)) {
                return false;
            }
            columnSet.add(entry)
        }
    }
    var isValidSquare = function (square) {
        let repeating = new Set()
        for (const entry of square) {
            if (entry == ".")
                continue
            if (repeating.has(entry)) {
                return false;
            }
            repeating.add(entry)
        }
        return true;
    };

    for (let squareRow = 0; squareRow < 9; squareRow += 3) {
        for (let squareColumn = 0; squareColumn < 9; squareColumn += 3) {
            let square = [
                board[squareRow].slice(squareColumn, squareColumn + 3),
                board[squareRow + 1].slice(squareColumn, squareColumn + 3),
                board[squareRow + 2].slice(squareColumn, squareColumn + 3),
            ].flat()
            if (!isValidSquare(square))
                return false;
        }
    }

    return true;
};




















// ---- driver code ----

// Writing out 9x9 arrays by hand is noisy, so boards are built two ways:
// fromRows takes nine 9-character strings ("." = empty cell),
// place starts from an empty board and puts digits at [row, col].
const fromRows = rows => rows.map(row => row.split(""));
const place = (...cells) => {
    const board = Array.from({ length: 9 }, () => Array(9).fill("."));
    for (const [r, c, digit] of cells) board[r][c] = digit;
    return board;
};

const example = [
    "53..7....",
    "6..195...",
    ".98....6.",
    "8...6...3",
    "4..8.3..1",
    "7...2...6",
    ".6....28.",
    "...419..5",
    "....8..79",
];

const tests = [
    { name: "LeetCode example 1", board: fromRows(example), expected: true },
    { name: "LeetCode example 2 (8 twice in top-left box)", board: fromRows(["83..7....", ...example.slice(1)]), expected: false },
    { name: "empty board", board: place(), expected: true },
    {
        name: "fully solved board", board: fromRows([
            "534678912",
            "672195348",
            "198342567",
            "859761423",
            "426853791",
            "713924856",
            "961537284",
            "287419635",
            "345286179",
        ]), expected: true
    },
    { name: "repeat in a row only", board: place([0, 0, "1"], [0, 8, "1"]), expected: false },
    { name: "repeat in a column only", board: place([0, 0, "1"], [8, 0, "1"]), expected: false },
    { name: "repeat in top-left box only", board: place([0, 0, "1"], [1, 1, "1"]), expected: false },
    { name: "repeat in middle box only", board: place([4, 4, "5"], [3, 5, "5"]), expected: false },
    { name: "repeat in bottom-right box only", board: place([6, 8, "9"], [8, 6, "9"]), expected: false },
    { name: "same digit in diagonal neighbouring boxes", board: place([2, 2, "5"], [3, 3, "5"]), expected: true },
    { name: "same digit in boxes 1 and 3", board: place([0, 3, "7"], [3, 0, "7"]), expected: true },   // box index r/3 + c/3 wrongly says same box
    {
        name: "valid even though it can't be solved", board: fromRows([
            "12345678.",
            "........9",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
        ]), expected: true
    },   // only filled cells are checked
];

let passed = 0;
for (const { name, board, expected } of tests) {
    const got = isValidSudoku(board.map(row => [...row]));
    const ok = got === expected;
    if (ok) passed++;
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}  expected ${expected}, got ${got}`);
}
console.log(`\n${passed}/${tests.length} passed`);
