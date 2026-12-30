# utility-fns

[![npm version](https://img.shields.io/npm/v/utility-fns.svg)](https://www.npmjs.com/package/utility-fns)
[![npm downloads](https://img.shields.io/npm/dm/utility-fns.svg)](https://www.npmjs.com/package/utility-fns)
[![license](https://img.shields.io/npm/l/utility-fns.svg)](LICENSE)
[![CI](https://github.com/meteefilm/utility-fns/actions/workflows/ci.yml/badge.svg)](https://github.com/meteefilm/utility-fns/actions/workflows/ci.yml)

Shared JavaScript utility functions for company Node, Next.js, and React projects.

```bash
npm install utility-fns
```

## Why This Package

`utility-fns` keeps common helper code in one package so teams do not need to copy/paste form validation, null handling, date formatting, UUID generation, object mapping, string cleanup, and payload preparation between projects.

It is intentionally CommonJS-first for compatibility with existing Node, Next.js, and React codebases, and includes TypeScript declarations for editor autocomplete.

## Version 2

`utility-fns@2.x` keeps the old CommonJS entrypoint and common function names, while adding helpers for object mapping, form validation, payload cleanup, UUID generation, strings, dates, and locale data.

```js
const {
  NullString,
  formatDate,
  getFirstValue,
  buildName,
  reqKeys,
  reqValues,
  generateUUID,
} = require("utility-fns");
```

## Main Groups

- Null/default helpers
- Convert/type helpers
- Date helpers
- Object/data helpers
- Payload/form helpers
- String helpers
- Array/list helpers
- Tree helpers
- Validate helpers
- UUID helpers
- Locale constants

## Quick Examples

Null/default helpers:

```js
NullString(null); // ""
NullInt(null); // 0
NullArray(null); // []
toStringSafe(0); // "0"
isBlank(" "); // true
```

Form validation:

```js
const valid = reqKeys(formData, ["roleId", "status"], ["seq"], true);
const result = reqCheck(formData, ["roleId", "status"], ["seq"], true);
```

Payload cleanup:

```js
const payload = cleanPayload(formData, {
  trim: true,
  removeEmpty: true,
});
```

Object mapping:

```js
const userId = getFirstValue(data, ["userId", "user_id", "login"]);
const displayName = buildName(data, ["companyTitle", "companyName"]);
```

Array payload:

```js
const firstRowId = getFirstRowValue(dataList, ["customerId", "customer_id"]);
const firstFoundId = getFirstValueFromRows(dataList, ["customerId", "customer_id"]);
```

UUID:

```js
const id = generateUUID();
```

## Object Helpers

Use `getFirstValue` when payload keys can differ by casing or naming convention.

```js
const userId = getFirstValue(payload, ["userId", "user_id", "username", "login"]);
```

For array data, use `getFirstRowValue` when only the first row should be checked.

```js
const customerId = getFirstRowValue(dataList, ["customerId", "customer_id"]);
```

Use `getFirstValueFromRows` when any row can contain the first usable value.

```js
const customerId = getFirstValueFromRows(dataList, ["customerId", "customer_id"]);
```

Use `buildName` to compose any label from selected keys.

```js
const companyName = buildName(company, ["companyTitle", "companyName"]);
const personName = buildName(user, [["name", "Name"], ["surName", "SurName"]]);
```

Use `buildFullName` for the common person-name pattern. It supports `titleName`, `title`, or `prefix` before the name.

```js
const fullName = buildFullName({
  titleName: "Title",
  Name: "First",
  SurName: "Last",
});
```

Use the built-in English preset when the source data uses English-name keys.

```js
const fullNameEN = buildFullName(grantor, "en");
```

Use an options object when a project has custom key names.

```js
const fullName = buildFullName(grantor, {
  titleKeys: ["personTitle"],
  nameKeys: ["NameEn", "nameEn", "Name", "name"],
  surnameKeys: ["surNameEn", "surName"],
});
```

Nested object helpers:

```js
const value = getPath(data, "user.profile.id");
const nextData = setPath(data, "user.profile.id", "U001");
const renamed = renameKeys(data, { user_id: "userId" });
const omitted = omitByKeys(data, ["password"]);
```

## Form Validation

Use `reqKeys` for short key-based required validation.

```js
const onValidate = (_data) => {
  const valid = reqKeys(_data, ["roleId", "status"], ["seq"], true);
  setSubmitted(!valid);
  return valid;
};
```

Signature:

```js
reqKeys(data, keys, intKeys, allowZero);
```

Use `reqCheck` when you need details.

```js
const result = reqCheck(data, ["roleId", "status"], ["seq"]);

console.log(result.valid);
console.log(result.submitted);
console.log(result.missingAll);
```

Use `reqValues` when you already have values instead of keys.

```js
const valid = reqValues([data.roleId, data.status], [data.seq], true);
```

Full validation helpers are also available:

```js
const result = validateRequiredKeys(data, {
  keys: ["roleId", "status"],
  intKeys: ["seq"],
  allowZero: true,
});
```

## Payload Helpers

```js
const cleaned = cleanPayload(formData, {
  trim: true,
  removeEmpty: true,
});

const trimmed = trimPayload(formData);
const nullPayload = emptyToNull(formData);
const emptyPayload = nullToEmpty(formData);
const missing = getMissingKeys(formData, ["roleId", "status"]);
```

## String Helpers

```js
normalizeText("  A   B  "); // "A B"
onlyDigits("A-123-B"); // "123"
maskText("1234567890", { visibleStart: 2, visibleEnd: 2 }); // "12******90"
padNumber(7, 3); // "007"
isEnglishText("John Doe"); // true
```

## UUID Helpers

Use `generateUUID` for general code. It chooses a suitable implementation for the current runtime.

```js
const id = generateUUID();
```

Runtime-specific helpers are also available:

```js
const clientId = generateUUIDClient();
const nodeId = generateUUIDNode();
const aliasId = uuid();
```

## Date Helpers

The old names still work:

```js
formatDate({ date: new Date() });
formatDateInt({ date: new Date() });
formatDateTH({ date: new Date() });
```

New aliases are easier to read:

```js
formatDateTime(new Date());
formatDateOnly(new Date());
formatDateCompact(new Date(), true);
formatThaiDate(new Date(), true);
parseDateInt("20240102");
```

## Convert Helpers

```js
convertNumber("123"); // 123
convertString(null, "N/A"); // "N/A"
convertBoolean("Y"); // true

TypeConverter.number("123");
TypeConverter.string(null);
TypeConverter.boolean("0");
TypeConverter.array(null);
```

## Null Helpers

Existing helpers are kept for compatibility:

```js
NullString(null); // ""
NullInt(null); // 0
NullArray(null); // []
NullToPoint(null); // "-"
```

For new code that needs to preserve `0`, prefer:

```js
toStringSafe(0); // "0"
isBlank(" "); // true
```

## Array/List Helpers

```js
sortIndexOfList({ arr: list });
sortAndOrderList({ arr: list, key: "index" });
groupBy(users, "department");
findList({ arr: options, code: "A", key: "value", name: "label" });
```

### Array and date helpers in 2.2.0

```js
const {
  uniqueBy, countBy, sumBy, upsertBy, removeBy, toTimestamp, sortByDate,
} = require("utility-fns");

const rows = [
  { id: 1, status: "open", amount: "12.50", date: "2026-01-01" },
  { id: 2, status: "open", amount: 3, date: null },
  { id: 1, status: "paid", amount: 4, date: "2026-01-03" },
];

uniqueBy(rows, "id"); // first two rows
uniqueBy(rows, "id", { keep: "last", missing: "drop" }); // IDs [2, 1]
uniqueBy(rows, ["id", "status"]); // all three rows
countBy(rows, "status").open; // 2
sumBy(rows, "amount"); // 19.5
upsertBy(rows, { ...rows[1], amount: 5 }, "id"); // replace ID 2
removeBy(rows, "id", 1); // only ID 2 remains
toTimestamp("1970-01-01T00:00:00Z"); // 0
sortByDate(rows, "date", "desc"); // Jan 3, Jan 1, null
```

These helpers read direct fields. Array results are new arrays that share the retained row objects. A missing or non-array list behaves like an empty list.

### Keys and updates

Use nonblank strings, finite numbers or booleans as IDs. Both `0` and `false` are valid. Strings keep their original case and spacing. Missing keys include null, undefined, blank text, NaN, infinities and unsupported values such as objects, arrays, symbols and BigInts.

- `uniqueBy` keeps the first occurrence by default. With `keep: "last"`, retained rows follow their last occurrence order. If any part of a composite key is missing, the row stays separate unless `missing: "drop"` is set. An empty key list returns a copy.
- `upsertBy` replaces the first match with the complete supplied row or appends it. Fields omitted from the replacement are lost. Spread the old row first when editing only some fields.
- `removeBy(list, key, value)` removes all strict matches. Both update helpers return an unchanged copy when the incoming key value is missing. Numeric and string IDs are distinct for updates and deduplication.

```js
const drafts = [{ id: 0 }, { id: null }, {}];
removeBy(drafts, "id", undefined); // all three rows remain
removeBy(drafts, "id", 0); // only the two unsaved rows remain
uniqueBy(drafts, "id", { missing: "drop" }); // [{ id: 0 }]
```

### Counts and totals

`countBy` skips missing keys. It converts keys to strings, so `1` and `"1"` share a count. Absent keys return `undefined`. The dictionary has no prototype. Names such as `__proto__`, `constructor` and `hasOwnProperty` can hold counts. Use `groupBy` to retrieve the rows in each group.

```js
const counts = countBy(rows, "status");
const closed = counts.closed ?? 0;
const hasOpen = Object.prototype.hasOwnProperty.call(counts, "open");
```

`sumBy` uses `convertNumber` for numbers and numeric strings. It accepts `"1e3"` (1000) and `"0x10"` (16). Formatted strings such as `"1,000.50"`, booleans and non-finite inputs contribute zero. Normalize formatted amounts before summing. Standard JavaScript floating-point precision applies.

### Dates and time zones

`toTimestamp` accepts a valid Date, numeric epoch milliseconds or a calendar string. It returns epoch milliseconds or `null`. Strings use `YYYY-MM-DD` with an optional time after a space or `T`. Time requires `HH:mm` and can include seconds and one to three fractional digits. Use `Z` or `±HH:mm` after the time for an explicit offset. Date-only and unzoned date-time strings both use **UTC**. To represent local wall time, supply its offset or pass a Date.

```js
toTimestamp("1970-01-01"); // 0
toTimestamp("1970-01-01 01:00:00"); // 3600000
toTimestamp("1970-01-01T07:00:00+07:00"); // 0
toTimestamp("2026-02-29"); // null
toTimestamp("1700000000000"); // null, pass milliseconds as a number
```

`sortByDate` applies the same rules. It defaults to `"asc"` and accepts `"desc"`. Equal times retain their input order. Missing and invalid dates stay last in either direction. The source array remains in its original order.

## Tree Helpers

```js
const tree = convertListToTree(list, "level", "parentId", "id");
const key = findTreeKey(tree, "menu001", "id", "key");
const node = findTreeNode(tree, "1-1");
```

## Locale Constants

```js
TH_MONTH_NAMES;
TH_MONTH_NAMES_SHORT;
EN_MONTH_NAMES;
EN_DAY_NAMES;
TH_CALENDAR_LOCALE;
```

## Migration Notes

See `MIGRATION_V2.md` for upgrade notes and compatibility details.

## Package Health

- Security policy: `SECURITY.md`
- Contributing guide: `CONTRIBUTING.md`
- Changelog: `CHANGELOG.md`
- Tests: `npm test`
- Dry-run package check: `npm run pack:dry`

## Compatibility

- Node.js 14 and newer
- CommonJS entrypoint: `require("utility-fns")`
- TypeScript declarations: `index.d.ts`
