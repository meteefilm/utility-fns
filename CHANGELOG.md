# Changelog

All notable changes to `utility-fns` are documented here.

## 2.2.0 (unreleased)

- Treat unzoned calendar strings as UTC in the new date helpers and reject impossible dates.
- Preserve draft rows for missing IDs and type absent counts as optional.
- Add `uniqueBy`, `countBy`, `sumBy`, `upsertBy` and `removeBy` for arrays of records.
- Add `toTimestamp` and stable `sortByDate` with invalid dates last in either direction.
- Include TypeScript declarations and tests for all seven helpers.

## 2.1.0

- Add array-data helpers `getFirstRowValue` and `getFirstValueFromRows` for `getFirstValue`-style lookup in row lists.
- Add easier `buildFullName` presets and options, including `buildFullName(data, "en")` and custom `nameKeys`/`surnameKeys`.
- Add package health documentation: changelog, contributing guide, and security policy.
- Add GitHub Actions CI for Node.js 14, 16, 18, and 20.
- Add README badges, quick examples, compatibility notes, and package health guidance.
- Add `pack:dry` and `prepack` scripts so package contents are checked before publishing.
- Improve npm metadata with broader keywords, public publish config, and side-effect metadata.

## 2.0.0

- Add object helpers such as `getFirstValue`, `buildName`, `buildFullName`, `getPath`, `setPath`, `renameKeys`, and `omitByKeys`.
- Add form/payload helpers such as `reqKeys`, `reqCheck`, `reqValues`, `cleanPayload`, `trimPayload`, `emptyToNull`, and `removeEmptyKeys`.
- Add runtime-safe UUID helpers: `generateUUID`, `generateUUIDClient`, `generateUUIDNode`, and `uuid`.
- Add string helpers such as `normalizeText`, `onlyDigits`, `maskText`, `padNumber`, `isThaiText`, and `isEnglishText`.
- Add safer conversion helpers and `TypeConverter`.
- Add TypeScript declarations for the public API.
- Keep the existing CommonJS entrypoint for compatibility with older Node and existing company projects.

## 1.x

- Initial shared utility helpers for dates, null/default handling, arrays, trees, text, validation, and store utilities.
