# TablaDabba

Learn tabla on two empty takeaway dabbas: https://sanchitkamat.github.io/tabladabba/

- **Build:** a 3D guide that turns two tubs and packing tape into a dayan and a bayan.
- **Learn:** 22 lessons, from your first Na to six taals, a kaida, a tihai and a short solo. Play in time, or one stroke at a time with no clock.
- **Ears and habit:** name-that-stroke rounds, a bol dictionary, and a ten-minute session that changes every day.
- **Guru mode:** the camera tracks your fingers (MediaPipe Hand Landmarker, on the device) while the mic listens. Every hit gets ten checks (sound, dabba, hands, together, spot, fingers, shape, lift, loudness, timing), one thing to fix and a slow replay. Eight kinds of practice: one bol, pairs, words, copy me, keep time, whole taals, your weak spots, free play. The page is not allowed to send data to any other server.
- **Play the real ones:** the page listens through the microphone, tells small from big and scores your timing. Dabba check measures your drum's note and ring. Audio never leaves the device.
- **Practise:** a tanpura, speed control, and a box where you type bols and hear them. Your pattern fits in a link.

## Why packing tape

`tools/head_test.py` models a struck drum head (tension, stiffness, the black patch, air around it, air trapped in the tub, a vent hole) and tries 120 slightly different builds of each head on a one-litre tub:

| Head | Typical note | Middle half of builds | Ring |
|---|---|---|---|
| Packing tape + 25 mm hole | 138 Hz | 130 to 144 | 0.27 s |
| Latex glove + hole | 172 Hz | 154 to 253 | 0.19 s |
| Its own plastic lid | 359 Hz | 345 to 371 | 0.09 s |
| Packing tape, no hole | 408 Hz | 391 to 442 | 0.11 s |
| Balloon | 517 Hz | 230 to 560 | 0.07 s |

It is a simulation, not a lab bench. Material values are typical ones, and nobody has measured a real tub yet.

## How the guru decides

Four small networks, 400 KB in all, run in plain JavaScript (`src/net.js`). A 14-layer ear compares each hit with four of yours, helped by an untrained template match. Two 8-layer eyes read 14 moments of each hand. A 3-layer judge weighs them and picks the fault. Training code is in `tools/train`: 5,200 virtual dabba pairs (600,000 hits), 4,000 virtual players and 2,100 full sessions.

Tests used kits, players and noises it never trained on:

| Test | Before | Now |
|---|---|---|
| 18 filmed players, camera and mic: bol named right | 83% | 96% |
| Same players: mistakes caught | 71% | 96% |
| Same players: good strokes accepted | 84% | 88% |
| Same players, mic only: bol named right | 75% | 82% |
| Simulated dabbas, sound only | 83% | 90% |
| Four sets of real tabla recordings, sound only | 75, 94, 91, 77% | 85, 94, 93, 82% |

The filmed players are 3D renders seen by the real hand tracker, with simulated drum sound. No real person on real dabbas has been tested yet. Two of the four real sets have no labels, so their strokes were sorted by pitch and ring. The ear's mixing weights were chosen on two real sets and confirmed on the other two. On sound alone it cannot see hand mistakes and catches about 65%. The camera should look down at 35 degrees or more, because the tracker loses hands from lower.

Everything is made in code. The sounds are synthesised (`src/synth.js`), the hands are a mesh built from a formula (`tools/make_hand.py`), and the six videos are filmed from the same 3D stage the site uses (`tools/film.js`).

## Change it

```
npm install
npm run build      # bundles src/ into app.js
python3 -m http.server
```

GitHub Pages serves the root of `main`, so pushing is deploying.

Fonts: Anek Latin and Anek Devanagari by Ek Type (SIL Open Font License). 3D: three.js (MIT). Hand tracking: MediaPipe Tasks Vision 0.10.21 and its hand model (Apache 2.0). Not connected to Swiggy or any delivery app.

Training noise: public-domain (CC0) clips from ESC-50. Test recordings, not included here: Sonic Pi, Dirt-Samples, tabla-js (Pete Lockett) and ESC-50.
