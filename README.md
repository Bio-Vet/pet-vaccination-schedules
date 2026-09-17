# pet-vaccination-schedules

**Vet-reviewed typical vaccination schedules for pets** — dogs, cats and
rabbits: core/non-core vaccines, first-dose age, series intervals, boosters,
legal notes (rabies, RF) and preparation rules.

> **Status: pre-release (0.9).** The dataset is assembled from the production
> vaccination planner at [bio.vet](https://bio.vet) and WSAVA-derived facts;
> it is currently undergoing formal review by licensed veterinarians of the
> BioVet clinic network. Version 1.0 will carry the review date.

No machine-readable open dataset of pet vaccination schedules existed before
this one: guidelines live in PDFs, and every reminder app hardcodes its own
tables. This repo gives developers one validated JSON.

## Data

One file — [`data/schedules.json`](data/schedules.json). Bilingual (en/ru).
See `scripts/validate.mjs` for the enforced shape.

## License

Data: CC BY 4.0 — free to use with attribution
("Data: BioVet veterinary clinic network, bio.vet"). Code: MIT.

## Disclaimer

Typical schedules for healthy animals, for educational use. The exact plan is
always chosen by a veterinarian for the specific vaccine brand and animal.
