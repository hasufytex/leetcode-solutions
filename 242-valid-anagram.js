/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function (s, t) {
    let zero = new Map()

    if (s.length != t.length) return false;
    for (let i = 0; i < s.length; i++) {
        zero.set(s[i], (zero.get(s[i]) ?? 0) + 1)
        zero.set(t[i], (zero.get(t[i]) ?? 0) - 1)
    }
    for (const value of zero.values()) {
        if (value != 0)
            return false
    }
    return true;
};

















































// ---- driver code ----
const tests = [
    { s: "anagram", t: "nagaram", expected: true },
    { s: "rat", t: "car", expected: false },
    { s: "a", t: "a", expected: true },
    { s: "ab", t: "ba", expected: true },
    { s: "a", t: "ab", expected: false },
    { s: "aacc", t: "ccac", expected: false },
];

let passed = 0;
for (const { s, t, expected } of tests) {
    const got = isAnagram(s, t);
    const ok = got === expected;
    if (ok) passed++;
    console.log(`${ok ? 'PASS' : 'FAIL'}  s = "${s}", t = "${t}"  expected ${expected}, got ${got}`);
}
console.log(`\n${passed}/${tests.length} passed`);
