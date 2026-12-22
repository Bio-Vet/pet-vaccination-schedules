# pet-vaccination-schedules

**Typical vaccination schedules for pets** — dogs, cats, rabbits and
ferrets: core/non-core vaccines, first-dose age, series intervals, boosters,
legal notes (rabies, RF) and preparation rules.

> **Status: pre-release (0.9).** The dataset is assembled from the production
> vaccination planner at [bio.vet](https://bio.vet) and WSAVA-derived facts;
> it is currently undergoing formal review by the veterinarians of the
> BioVet clinic network. Version 1.0 will carry the review date. What the
> vets have already confirmed is listed per species in
> `meta.review_by_species`; the kitten series is still open.

No machine-readable open dataset of pet vaccination schedules existed before
this one: guidelines live in PDFs, and every reminder app hardcodes its own
tables. This repo gives developers one validated JSON.

## Data

One file — [`data/schedules.json`](data/schedules.json): 9 records — 2 for
dogs, 3 for cats, 1 for rabbits, 2 for ferrets and the preparation rules.
Bilingual (en/ru). Release notes are in `meta.changelog`; see
`scripts/validate.mjs` for the enforced shape.

## License

Data: CC BY 4.0 — free to use with attribution
("Data: BioVet veterinary clinic network, bio.vet"). Code: MIT.

## Disclaimer

Typical schedules for healthy animals, for educational use. The exact plan is
always chosen by a veterinarian for the specific vaccine brand and animal.
