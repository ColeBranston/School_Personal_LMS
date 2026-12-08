# Term Notes LMS

A small Next.js learning-management app for Year 3 / Term 1. It turns the course notes in the Obsidian vault into:

- **Courses**: one per folder in `Western Engineering/Third Year/First Term`
- **Modules**: one per lecture note in each course's `Note/` folder, with the `![[concept]]` embeds inlined
- **A quiz at the end of each module**, with instant feedback and explanations
- **A final test** per course: shuffled, with answers shown only after you submit
- **A concept index**: every page in `Content/` gets its own page, and wiki-links between them work

Quiz scores are saved in your browser's localStorage.

## Run with Docker

```bash
docker compose up --build -d
```

Open http://localhost:3000. Stop it with `docker compose down`.

## Run locally

```bash
npm install
npm run dev
```

## Updating notes

The notes are copied into `content/` so the Docker build doesn't need the vault. After editing notes in Obsidian:

```bash
npm run sync-notes
docker compose up --build -d
```

`sync-notes` reads from `../Obsidian_Vault/Western Engineering/Third Year/First Term` by default; set `VAULT_TERM_DIR` to point somewhere else.

## Adding quizzes

Quizzes live in `quizzes/<course-slug>.json` (e.g. `se-3352a.json`):

```json
{
  "modules": {
    "01-intro-to-sdlc-and-agile": [
      { "q": "Question?", "options": ["A", "B", "C"], "answer": 1, "explain": "Optional explanation." }
    ]
  },
  "final": [ ... ]
}
```

Module keys are the lecture note's filename, slugified. `answer` is the index into `options`. Options are shuffled when shown. Run `npm run check-quizzes` to validate the files; the Docker build runs it as well.

All six courses have a quiz for every module plus a final test. After adding new lecture notes, give them a quiz in the matching file; until then the module shows notes only.
