# TablaDabba

Learn tabla on two empty takeaway dabbas: https://sanchitkamat.github.io/tabladabba/

- **Build:** a 3D guide that turns two tubs, a balloon and some tape into a dayan and a bayan.
- **Learn:** ten lessons, from your first Na to Dadra, Keherwa, Teental and a first kaida, with 3D hands and timing scores.
- **Play the real ones:** the page listens through the microphone, tells the small dabba from the big one and scores your timing. Audio never leaves the device.
- **Practise:** five taals, a tanpura, speed control, and a box where you type bols and hear them. Your pattern fits in a link.

Everything is made in code. The sounds are synthesised (`src/synth.js`), the hands are a mesh built from a formula (`tools/make_hand.py`), and the three videos are filmed from the same 3D stage the site uses (`tools/film.js`).

## Change it

```
npm install
npm run build      # bundles src/ into app.js
python3 -m http.server
```

GitHub Pages serves the root of `main`, so pushing is deploying.

Fonts: Anek Latin and Anek Devanagari by Ek Type (SIL Open Font License). 3D: three.js (MIT). Not connected to Swiggy or any delivery app.
