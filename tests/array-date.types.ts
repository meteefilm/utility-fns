import { countBy, uniqueBy, sumBy, upsertBy, removeBy, toTimestamp, sortByDate } from "../index";

type Row = { id: number; name: string; date?: string };
const rows: readonly Row[] = [{ id: 1, name: "a" }];
const result: Row[] = uniqueBy(rows, ["id", "name"], { keep: "last" });
const counts = countBy(result, "name");
const total: number = (counts.a ?? 0) + sumBy(rows, "id");
const time: number | null = toTimestamp(sortByDate(rows, "date", "desc")[0].date);
upsertBy(rows, { id: 2, name: "b" }, "id");
removeBy(rows, "id", 1);
// @ts-expect-error Missing keys can be undefined.
counts.missing.toFixed();
// @ts-expect-error A dictionary entry is not a method.
counts.hasOwnProperty("a");
// @ts-expect-error Invalid field.
uniqueBy(rows, "foo");
// @ts-expect-error Wrong ID type.
removeBy(rows, "id", "1");
// @ts-expect-error Full replacement requires a complete row.
upsertBy(rows, { id: 1 }, "id");
