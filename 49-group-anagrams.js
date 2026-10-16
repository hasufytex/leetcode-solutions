/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function (strs) {
    const groups = new Map();
    for (const word of strs) {
        const key = word.split("").sort().join("");
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(word);
    }
    return [...groups.values()];
};













































// ---- driver code ----
const tests = [
    { strs: ["eat", "tea", "tan", "ate", "nat", "bat"], expected: [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]] },
    { strs: [""], expected: [[""]] },
    { strs: ["a"], expected: [["a"]] },
    { strs: ["a", "a"], expected: [["a", "a"]] },             // duplicates stay
    { strs: ["ad", "bc"], expected: [["ad"], ["bc"]] },       // same char-code sum, not anagrams
    { strs: ["aab", "abb"], expected: [["aab"], ["abb"]] },   // same letters, different counts
];

// Groups may come back in any order, and so may the words inside a group.
// Sort both so that answers in a different order still count as equal.
function normalize(groups) {
    if (!Array.isArray(groups)) return groups;
    return groups
        .map(group => [...group].sort())
        .sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
}

let passed = 0;
for (const { strs, expected } of tests) {
    const got = groupAnagrams([...strs]);
    const ok = JSON.stringify(normalize(got)) === JSON.stringify(normalize(expected));
    if (ok) passed++;
    console.log(`${ok ? 'PASS' : 'FAIL'}  strs = ${JSON.stringify(strs)}`);
    if (!ok) console.log(`      expected ${JSON.stringify(expected)}\n      got      ${JSON.stringify(got)}`);
}
console.log(`\n${passed}/${tests.length} passed`);
