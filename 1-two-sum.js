/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (nums, target) {
    const seen = new Map()

    for (let i = 0; i < nums.length; i++) {
        const partner = target - nums[i]
        if (seen.has(partner))
            return [seen.get(partner), i]
        seen.set(nums[i], i)
    }
};

// ---- driver code ----
const tests = [
    { nums: [2, 7, 11, 15], target: 9, expected: [0, 1] },
    { nums: [3, 2, 4], target: 6, expected: [1, 2] },
    { nums: [3, 3], target: 6, expected: [0, 1] },              // same value twice
    { nums: [-3, 4, 3, 90], target: 0, expected: [0, 2] },      // negative numbers
    { nums: [1, 3, 4, 2], target: 6, expected: [2, 3] },        // 3 + 3 must not count
];

// The two indices may come back in either order, so sort before comparing.
const normalize = arr => Array.isArray(arr) ? [...arr].sort((a, b) => a - b) : arr;

let passed = 0;
for (const { nums, target, expected } of tests) {
    const got = twoSum(nums, target);
    const ok = JSON.stringify(normalize(got)) === JSON.stringify(normalize(expected));
    if (ok) passed++;
    console.log(`${ok ? 'PASS' : 'FAIL'}  nums = [${nums}], target = ${target}  expected [${expected}], got ${JSON.stringify(got)}`);
}
console.log(`\n${passed}/${tests.length} passed`);
