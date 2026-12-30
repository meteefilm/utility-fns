"use strict";

const assert = require("assert");
const { uniqueBy, countBy, sumBy, upsertBy, removeBy, toTimestamp, sortByDate } = require("../index");

const rows = Object.freeze([
    Object.freeze({ id: 0, status: false, amount: "2.5", date: "invalid" }),
    Object.freeze({ id: 1, status: false, amount: -1, date: 0 }),
    Object.freeze({ id: 0, status: true, amount: "bad", date: new Date(1000) }),
    Object.freeze({ id: "0", status: true, amount: true, date: "1970-01-01T00:00:00Z" }),
]);
const [a, b, c, d] = rows;
assert.deepStrictEqual(uniqueBy(rows, "id"), [a, b, d]);
assert.deepStrictEqual(uniqueBy(rows, "id", { keep: "last" }), [b, c, d]);
assert.deepStrictEqual(uniqueBy(rows, ["id", "status"]), rows);
const pairs = [{ x: "a|b", y: "c" }, { x: "a", y: "b|c" }];
assert.deepStrictEqual(uniqueBy([...pairs, { ...pairs[0] }], ["x", "y"]), pairs);
const missing = [{}, { id: null }, { id: "" }, { id: "  " }];
assert.deepStrictEqual(uniqueBy(missing, "id"), missing);
assert.deepStrictEqual(uniqueBy([...missing, a], "id", { missing: "drop" }), [a]);
assert.deepStrictEqual(uniqueBy([a, b], "status"), [a]);
assert.deepStrictEqual(uniqueBy(null, "id"), []);

assert.deepStrictEqual({ ...countBy(rows, "status") }, { false: 2, true: 2 });
const counts = countBy([...missing, a, d, { id: "__proto__" }, { id: "constructor" }], "id");
assert.strictEqual(counts["0"], 2);
assert.strictEqual(counts.__proto__, 1);
assert.strictEqual(counts.constructor, 1);
assert.strictEqual(Object.keys(counts).length, 3);
assert.strictEqual(sumBy(rows, "amount"), 1.5);
assert.strictEqual(sumBy([{ n: Infinity }, { n: null }, { n: NaN }, { n: "" }], "n"), 0);
assert.strictEqual(sumBy(undefined, "n"), 0);

const replacement = { id: 0, amount: 10 };
assert.deepStrictEqual(upsertBy(rows, replacement, "id"), [replacement, b, c, d]);
assert.deepStrictEqual(upsertBy([b], a, "id"), [b, a]);
assert.deepStrictEqual(upsertBy([], b, "id"), [b]);
assert.deepStrictEqual(upsertBy(rows, {}, "id"), rows);
assert.deepStrictEqual(removeBy(rows, "id", 0), [b, d]);
assert.deepStrictEqual(removeBy(rows, "status", false), [c, d]);
assert.notStrictEqual(removeBy(rows, "id", 99), rows);

assert.strictEqual(toTimestamp(0), 0);
assert.strictEqual(toTimestamp(new Date(-1)), -1);
assert.strictEqual(toTimestamp("1970-01-01T07:00:00+07:00"), 0);
assert.strictEqual(toTimestamp("2026-12-30 10:30:00"), Date.UTC(2026, 11, 30, 10, 30));
for (const value of [null, undefined, "", "   ", "invalid", new Date(NaN), Infinity, false]) {
    assert.strictEqual(toTimestamp(value), null);
}
assert.deepStrictEqual(sortByDate(rows, "date"), [b, d, c, a]);
assert.deepStrictEqual(sortByDate([...rows, {}], "date", "desc"), [c, b, d, a, {}]);
assert.deepStrictEqual(sortByDate(null, "date"), []);

// Invalid IDs must never merge unrelated rows or remove unsaved drafts.
for (const id of [undefined, null, "", "  ", NaN, Infinity, -Infinity, {}, [], Object.create(null),
    { toString: 0 }, Symbol("id"), 1n, () => 1]) {
    const drafts = Object.freeze([{ id }, { id }, {}, a]);
    assert.deepStrictEqual(uniqueBy(drafts, "id"), drafts);
    assert.deepStrictEqual(uniqueBy(drafts, "id", { missing: "drop" }), [a]);
    assert.deepStrictEqual(uniqueBy([{ x: 0, id }], ["x", "id"], { missing: "drop" }), []);
    assert.deepStrictEqual({ ...countBy(drafts, "id") }, { "0": 1 });
    assert.deepStrictEqual(upsertBy(drafts, { id, name: "update" }, "id"), drafts);
    assert.deepStrictEqual(removeBy(drafts, "id", id), drafts);
    assert.notStrictEqual(removeBy(drafts, "id", id), drafts);
}
assert.deepStrictEqual(upsertBy([a], { status: false }, "status"), [{ status: false }]);
assert.deepStrictEqual(uniqueBy(rows, []), rows);
assert.deepStrictEqual(uniqueBy([...rows, {}], "id", { keep: "last", missing: "drop" }), [b, c, d]);
assert.strictEqual(Object.getPrototypeOf(counts), null);
assert.strictEqual(counts.absent, undefined);
assert.strictEqual(counts.absent ?? 0, 0);
assert.strictEqual(counts.hasOwnProperty, undefined);
const special = countBy([{ id: "hasOwnProperty" }, { id: "toString" }], "id");
assert.strictEqual(special.hasOwnProperty, 1);
assert.strictEqual(special.toString, 1);
assert.strictEqual(Object.prototype.hasOwnProperty.call(special, "toString"), true);

// Preserve full replacement and convertNumber semantics.
assert.deepStrictEqual(upsertBy([{ id: 1, status: "active" }], { id: 1 }, "id"), [{ id: 1 }]);
for (const [n, expected] of [["1,000.50", 0], ["0x10", 16], ["1e3", 1000], ["100.50", 100.5]]) {
    assert.strictEqual(sumBy([{ n }], "n"), expected);
}

for (const value of ["0", "1", "1700000000000", "20260101", "01/02/2026", "2026-02-29",
    "1900-02-29", "2026-04-31", "2026-00-01", "2026-13-01", "2026-01-00", "2026-02-30T01:00:00+07:00",
    "2026-01-01 24:00", "2026-01-01T12:60", "2026-01-01T12:00:60", "2026-01-01T12:00+24:00",
    "2026-01-01T12:00-00:60", "2026-01-01T12:00:00Zjunk", NaN, 8640000000000001]) {
    assert.strictEqual(toTimestamp(value), null, String(value));
}
assert.strictEqual(toTimestamp(1700000000000), 1700000000000);
assert.strictEqual(toTimestamp(" 2000-02-29 "), Date.UTC(2000, 1, 29));
assert.strictEqual(toTimestamp("2024-02-29 01:02:03.4"), Date.UTC(2024, 1, 29, 1, 2, 3, 400));
assert.strictEqual(toTimestamp("1969-12-31T19:00-05:00"), 0);
assert.strictEqual(toTimestamp("1970-01-01T00:00:00.012Z"), 12);
assert.strictEqual(toTimestamp("1970-01-01 00:00"), 0);
const mixed = ["2026-02-29", "2026-01-01 01:00:00", "2026-01-01", "2026-01-01T07:00:00+07:00", null]
    .map(date => ({ date }));
const [bad, later, midnight, same, empty] = mixed;
assert.deepStrictEqual(sortByDate(mixed, "date"), [midnight, same, later, bad, empty]);
assert.deepStrictEqual(sortByDate(mixed, "date", "desc"), [later, midnight, same, bad, empty]);
