/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var topKFrequent = function (nums, k) {

    let freqMap = new Map()
    for (const num of nums) {
        freqMap.set(num, (freqMap.get(num) ?? 0) + 1)
    }
    const buckets = []
    for (const [num, count] of freqMap) {
        if (!buckets[count]) buckets[count] = []
        buckets[count].push(num)
    }
    const result = []
    for (let i = buckets.length - 1; i >= 1; i--) {
        if (!buckets[i]) continue
        for (const num of buckets[i]) {
            result.push(num)
            if (result.length === k) return result
        }
    }
};






// ---- driver code ----
const tests = [
    { nums: [1, 1, 1, 2, 2, 3], k: 2, expected: [1, 2] },
    { nums: [1], k: 1, expected: [1] },
    { nums: [1, 2, 1, 2, 1, 2, 3, 1, 3, 2], k: 2, expected: [1, 2] },
    { nums: [-1, -1, 2], k: 1, expected: [-1] },               // negative numbers
    { nums: [0, 0, 1], k: 1, expected: [0] },                  // 0 is a value too
    { nums: [4, 4, 5, 6, 6, 6], k: 3, expected: [6, 4, 5] },   // k = every distinct number
    { nums: [7, 3, 3, 9, 9, 9, 3, 9], k: 1, expected: [9] },   // most frequent isn't first
];

// The answer may come back in any order, so sort before comparing.
const normalize = arr => Array.isArray(arr) ? [...arr].sort((a, b) => a - b) : arr;

let passed = 0;
for (const { nums, k, expected } of tests) {
    const got = topKFrequent([...nums], k);
    const ok = JSON.stringify(normalize(got)) === JSON.stringify(normalize(expected));
    if (ok) passed++;
    console.log(`${ok ? 'PASS' : 'FAIL'}  nums = [${nums}], k = ${k}  expected [${expected}], got ${JSON.stringify(got)}`);
}
console.log(`\n${passed}/${tests.length} passed`);
