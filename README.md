# OPORA EU Market Intelligence Deck

Interactive RU/EN strategy deck covering audience, TAM/SAM/SOM, competitors, pricing hypotheses, regulatory constraints and a 90-day validation plan.

## Local preview

```powershell
node ./node_modules/vite/bin/vite.js --host 127.0.0.1 --port 4173 --strictPort
```

Open `http://127.0.0.1:4173/`.

## Controls

- Arrow keys, Page Up / Page Down, Space, Home and End navigate slides.
- RU/EN switches language and persists the choice.
- Data & sources opens the evidence register, competitor table and interactive sizing model.
- Fullscreen and print layouts are supported.

## Evidence policy

- `P` means primary or official source.
- `V` means a vendor-published claim and is not treated as independent validation.
- `A` means a scenario assumption.

TAM/SAM/SOM inputs live in `src/marketData.js`. All external claims in the deck link to their source from the evidence drawer.
