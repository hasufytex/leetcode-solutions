/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function (nums) {
    const seen = new Set();

    for (const num of nums) {
        if(seen.has(num))
            return true;
        seen.add(num)
    }
    return false;
};

// ---- driver code ----
const tests = [
    { nums: [1, 2, 3, 1], expected: true },
    { nums: [1, 2, 3, 4], expected: false },
    { nums: [1, 1, 1, 3, 3, 4, 3, 2, 4, 2], expected: true },
    { nums: [7], expected: false },
    { nums: [5, 5], expected: true },
];

let passed = 0;
for (const { nums, expected } of tests) {
    const got = containsDuplicate(nums);
    const ok = got === expected;
    if (ok) passed++;
    console.log(`${ok ? 'PASS' : 'FAIL'}  nums = [${nums}]  expected ${expected}, got ${got}`);
}
console.log(`\n${passed}/${tests.length} passed`);