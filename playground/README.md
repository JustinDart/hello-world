# AI Picture Playground

This folder contains a small web app where you can:

- Generate images from a text prompt
- Switch between different AI models/providers over time
- Generate multiple images in one run (1 to 6)

## 1) Install

```bash
cd playground
npm install
```

## 2) Configure keys

```bash
cp .env.example .env
```

Then add the API keys for providers you want to use.

## 3) Run

```bash
npm start
```

Open: <http://localhost:8787>

## Change models over time

Edit `models.json`.

- Set `enabled` true/false to show/hide a model.
- Update provider/model values as APIs evolve.
- Add new entries with a unique `id`.

## Notes

- This is a starter project; providers may update payload details.
- Replicate models commonly require a specific `version`. If needed, add a `version` property to the model entry.
- Never expose API keys in client-side JavaScript. This app keeps key usage on the server.
