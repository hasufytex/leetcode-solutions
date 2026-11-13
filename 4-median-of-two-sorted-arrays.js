/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */


var findMedianSortedArrays = function (nums1, nums2) {
    function compareNumbers(a, b) {
        return a - b;
    }
    nums1.splice(1, 0, ...nums2)
    nums1.sort(compareNumbers)

    if (nums1.length == 2) {

        return (nums1[0] + nums1[1]) / 2
    }
    if (nums1.length % 2 == 0) {
        let left = nums1[Math.round(nums1.length / 2)]
        let right = nums1[(Math.round(nums1.length / 2) - 1)]
        return (left + right) / 2
    }
    else {
        return nums1[Math.round(nums1.length / 2) - 1]
    }

};

// ---- driver code ----
const tests = [
    { nums1: [1, 3], nums2: [2], expected: 2 },
    { nums1: [1, 2], nums2: [3, 4], expected: 2.5 },
    { nums1: [], nums2: [1], expected: 1 },
    { nums1: [2], nums2: [], expected: 2 },
    { nums1: [], nums2: [1, 2], expected: 1.5 },
    { nums1: [0, 0], nums2: [0, 0], expected: 0 },
    { nums1: [1, 1], nums2: [1, 2], expected: 1 },     // duplicates
    { nums1: [-5, -3, -1], nums2: [-2], expected: -2.5 },
    { nums1: [-2, -1], nums2: [1, 2], expected: 0 },
    { nums1: [1], nums2: [2, 3, 4, 5, 6, 7], expected: 4 },
    { nums1: [2, 3, 4, 5, 6, 7], nums2: [1], expected: 4 },
    { nums1: [1, 3, 5], nums2: [2, 4, 6], expected: 3.5 },
    { nums1: [], nums2: [], expected: 0 },
];

let passed = 0;
for (const { nums1, nums2, expected } of tests) {
    const got = findMedianSortedArrays([...nums1], [...nums2]);
    const ok = got === expected;
    if (ok) passed++;
    console.log(`${ok ? 'PASS' : 'FAIL'}  nums1 = ${JSON.stringify(nums1)}, nums2 = ${JSON.stringify(nums2)}  expected ${expected}, got ${got}`);
}
console.log(`\n${passed}/${tests.length} passed`);
