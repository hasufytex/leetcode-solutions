// Two Sum, just for giggles: several variants raced against each other.
// Run with:  node --expose-gc twosum-variants.js
// (--expose-gc is only needed for the memory column)

// 1. One pass with a Map
function mapSolution(nums, target) {
    const seen = new Map()
    for (let i = 0; i < nums.length; i++) {
        const partner = target - nums[i]
        if (seen.has(partner)) return [seen.get(partner), i]
        seen.set(nums[i], i)
    }
}

// 2. Same, but one lookup (get) instead of two (has + get)
function mapOneLookup(nums, target) {
    const seen = new Map()
    for (let i = 0; i < nums.length; i++) {
        const j = seen.get(target - nums[i])
        if (j !== undefined) return [j, i]
        seen.set(nums[i], i)
    }
}

// 3. Plain object instead of Map
function objectSolution(nums, target) {
    const seen = {}
    for (let i = 0; i < nums.length; i++) {
        const j = seen[target - nums[i]]
        if (j !== undefined) return [j, i]
        seen[nums[i]] = i
    }
}

// 4. Hand-rolled hash table on typed arrays (open addressing, linear probing).
//    No JS objects per entry, just two flat Int32Arrays.
function typedHash(nums, target) {
    const n = nums.length
    let bits = 1
    while ((1 << bits) < 2 * n) bits++          // table at most half full
    const size = 1 << bits, mask = size - 1, shift = 32 - bits
    const keys = new Int32Array(size)
    const vals = new Int32Array(size)           // stores index + 1, so 0 means "empty"

    for (let i = 0; i < n; i++) {
        const partner = target - nums[i]
        let h = Math.imul(partner | 0, 0x9E3779B1) >>> shift
        while (vals[h] !== 0) {
            if (keys[h] === partner) return [vals[h] - 1, i]
            h = (h + 1) & mask
        }
        const x = nums[i]
        h = Math.imul(x, 0x9E3779B1) >>> shift
        while (vals[h] !== 0) h = (h + 1) & mask
        keys[h] = x
        vals[h] = i + 1
    }
}

// 5. Same table, but allocated once and reused across calls.
//    A "generation" stamp marks which slots belong to the current call,
//    so the table never has to be cleared.
let rKeys = new Int32Array(0), rVals = new Int32Array(0), rStamp = new Uint32Array(0), gen = 0
function typedHashReused(nums, target) {
    const n = nums.length
    let bits = 1
    while ((1 << bits) < 2 * n) bits++
    const size = 1 << bits, mask = size - 1, shift = 32 - bits
    if (rKeys.length < size) {
        rKeys = new Int32Array(size); rVals = new Int32Array(size); rStamp = new Uint32Array(size); gen = 0
    }
    gen++

    for (let i = 0; i < n; i++) {
        const partner = target - nums[i]
        let h = Math.imul(partner | 0, 0x9E3779B1) >>> shift
        while (rStamp[h] === gen) {
            if (rKeys[h] === partner) return [rVals[h], i]
            h = (h + 1) & mask
        }
        const x = nums[i]
        h = Math.imul(x, 0x9E3779B1) >>> shift
        while (rStamp[h] === gen) h = (h + 1) & mask
        rKeys[h] = x
        rVals[h] = i
        rStamp[h] = gen
    }
}

// 6. Sort + two pointers. O(n log n) time, but only one Float64Array of memory.
//    Trick: pack value and original index into one number so the native
//    comparator-free sort keeps track of indices for free.
function sortedPacked(nums, target) {
    const n = nums.length
    const OFFSET = 1e9                          // shift values to be >= 0
    const packed = new Float64Array(n)
    for (let i = 0; i < n; i++) packed[i] = (nums[i] + OFFSET) * n + i
    packed.sort()

    let lo = 0, hi = n - 1
    while (lo < hi) {
        const iLo = packed[lo] % n, iHi = packed[hi] % n
        const sum = (packed[lo] - iLo) / n + (packed[hi] - iHi) / n - 2 * OFFSET
        if (sum === target) return iLo < iHi ? [iLo, iHi] : [iHi, iLo]
        if (sum < target) lo++
        else hi--
    }
}

// 7. Brute force, but j starts at i + 1. O(n^2) time, O(1) extra memory.
function bruteForce(nums, target) {
    for (let i = 0; i < nums.length; i++)
        for (let j = i + 1; j < nums.length; j++)
            if (nums[i] + nums[j] === target) return [i, j]
}

const variants = { mapSolution, mapOneLookup, objectSolution, typedHash, typedHashReused, sortedPacked, bruteForce }

// ---------------------------------------------------------------------------
// Test data: worst case for everyone. The only valid pair is at the very end.
// All filler values are even and target is odd, so no accidental pairs exist.

function makeCase(n) {
    const rand = () => Math.floor(Math.random() * 5e8) * 2 - 5e8      // even, about ±5e8
    const a = rand() + 1                                               // the one odd number
    const target = a + rand()
    const b = target - a
    const nums = []
    while (nums.length < n - 2) {
        const v = rand()
        if (v !== b) nums.push(v)
    }
    nums.push(a, b)
    return { nums, target }
}

function check(name, fn, cases) {
    for (const { nums, target } of cases) {
        const r = fn(nums, target)
        if (!r || r[0] === r[1] || nums[r[0]] + nums[r[1]] !== target) {
            throw new Error(`${name} gave a wrong answer: ${r}`)
        }
    }
}

function timeIt(fn, cases, rounds) {
    for (let w = 0; w < 3; w++) for (const c of cases) fn(c.nums, c.target)    // warm up the JIT
    const times = []
    for (let r = 0; r < rounds; r++) {
        const t0 = process.hrtime.bigint()
        for (const c of cases) fn(c.nums, c.target)
        times.push(Number(process.hrtime.bigint() - t0) / 1e3 / cases.length)
    }
    times.sort((x, y) => x - y)
    return times[Math.floor(times.length / 2)]                                  // median µs per call
}

// Approximate bytes allocated by one call (heap + typed-array backing stores).
// V8 frees dead typed arrays on a background thread after gc() returns,
// so wait a moment or that late cleanup gets subtracted from our number.
const settle = () => new Promise(resolve => setTimeout(resolve, 50))
async function memoryOf(fn, c) {
    if (typeof gc !== 'function') return NaN
    const samples = []
    for (let k = 0; k < 5; k++) {
        gc()
        await settle()
        const m0 = process.memoryUsage()
        fn(c.nums, c.target)
        const m1 = process.memoryUsage()
        samples.push((m1.heapUsed - m0.heapUsed) + (m1.arrayBuffers - m0.arrayBuffers))
    }
    samples.sort((x, y) => x - y)
    return samples[2]
}

async function run(n, count, rounds, skip = []) {
    const cases = Array.from({ length: count }, () => makeCase(n))
    console.log(`\nn = ${n.toLocaleString()}  (${count} arrays, median of ${rounds} rounds)`)
    console.log('variant'.padEnd(18) + 'time/call'.padStart(12) + 'extra memory'.padStart(15))
    for (const [name, fn] of Object.entries(variants)) {
        if (skip.includes(name)) continue
        check(name, fn, cases)
        const us = timeIt(fn, cases, rounds)
        const kb = await memoryOf(fn, cases[0]) / 1024
        const time = us >= 1000 ? (us / 1000).toFixed(2) + ' ms' : us.toFixed(1) + ' µs'
        const mem = Number.isNaN(kb) ? 'n/a' : (kb < 1 ? '~0' : kb.toFixed(0)) + ' KB'
        console.log(name.padEnd(18) + time.padStart(12) + mem.padStart(15))
    }
}

;(async () => {
    await run(10_000, 50, 15)                        // LeetCode's max input size
    await run(1_000_000, 5, 5, ['bruteForce'])       // brute force would take minutes here
})()
