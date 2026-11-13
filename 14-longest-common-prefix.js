var longestCommonPrefix = function (strs) {
    function row_check(members, character, external_index) {
        for (let i = 1; i < members.length; i++) {

            if (members[i][external_index] == character)
                continue;
            else
                return false;
        }
        return true;
    }

    let prefix = ""



    let first_member = strs[0]

    for (let i = 0; i < first_member.length; i++) {

        let character_to_check = strs[0][i]

        if (row_check(strs, character_to_check, i)) {

            prefix = prefix.concat(character_to_check)
            continue
        }
        else {
            return prefix;
        }


    }
    return prefix
};


// ---- driver code ----
const tests = [
    { strs: ["flower", "flow", "flight"], expected: "fl" },
    { strs: ["dog", "racecar", "car"], expected: "" },
    { strs: ["a"], expected: "a" },
    { strs: [""], expected: "" },
    { strs: ["", "flower"], expected: "" },
    { strs: ["ab", "a"], expected: "a" },               // shortest word is the prefix
    { strs: ["same", "same", "same"], expected: "same" }, // identical words
    { strs: ["abc", "abc", "abx"], expected: "ab" },    // check every word
];

let passed = 0;
for (const { strs, expected } of tests) {
    const got = longestCommonPrefix([...strs]);
    const ok = got === expected;
    if (ok) passed++;
    console.log(`${ok ? 'PASS' : 'FAIL'}  strs = ${JSON.stringify(strs)}  expected ${JSON.stringify(expected)}, got ${JSON.stringify(got)}`);
}
console.log(`\n${passed}/${tests.length} passed`);
