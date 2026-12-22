/** Dependency-free validator for data/schedules.json (CI runs on every push). */
import { readFileSync } from "node:fs";
const d = JSON.parse(readFileSync(new URL("../data/schedules.json", import.meta.url), "utf8"));
const errors = [];
const err = (m) => errors.push(m);
const SPECIES = new Set(["dog", "cat", "rabbit", "ferret", "all"]);
const CATS = new Set(["core", "non-core", "preparation"]);
if (!d.meta?.name) err("meta.name missing");
if (d.meta?.license !== "CC-BY-4.0") err("meta.license must be CC-BY-4.0");
const ids = new Set();
for (const it of d.schedules ?? []) {
	const at = `schedule "${it.id ?? "?"}"`;
	if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(it.id ?? "")) err(`${at}: bad id`);
	if (ids.has(it.id)) err(`${at}: duplicate id`); ids.add(it.id);
	if (!SPECIES.has(it.species)) err(`${at}: bad species`);
	if (!CATS.has(it.category)) err(`${at}: bad category`);
	for (const lang of ["en", "ru"]) {
		if (!it.vaccine?.[lang]) err(`${at}: vaccine.${lang} missing`);
		if ((it.notes?.[lang] ?? "").length < 20) err(`${at}: notes.${lang} too short`);
	}
	for (const s of it.series ?? []) {
		if (!s.when || (s.when.age_weeks == null && s.when.offset_months == null)) err(`${at}: series step without when`);
	}
	if (!Array.isArray(it.sources) || !it.sources.length) err(`${at}: sources required`);
}
if (d.meta?.changelog?.at(-1)?.version !== d.meta?.version) err("meta.changelog: last entry must describe meta.version");
if (errors.length) { console.error(`✗ ${errors.length}:`); errors.forEach((e) => console.error(" -", e)); process.exit(1); }
console.log(`✓ ${d.schedules.length} schedules valid`);
