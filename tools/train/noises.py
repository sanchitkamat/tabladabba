"""Cuts real everyday sounds into background beds and sudden noises. ESC-50 clips marked CC0 train; fold 5 only ever tests.
  python3 noises.py path/to/ESC-50 """
import sys, os, re, csv, glob, subprocess, numpy as np, soundfile as sf
from scipy.signal import resample_poly
root = sys.argv[1]; SR = 48000; git = lambda f: subprocess.run(['git', '-C', root, 'show', 'HEAD:' + f], capture_output=True, text=True).stdout
cc0 = {m[0] for m in re.findall(r'\[([^\]]+?)\.ogg\][^\n]*?\[(CC0)\]', git('LICENSE'))}; R = {r['filename']: r for r in csv.DictReader(git('meta/esc50.csv').splitlines())}
A = set('vacuum_cleaner washing_machine rain wind breathing engine train chirping_birds crickets airplane helicopter thunderstorm crackling_fire laughing crying_baby coughing clapping footsteps keyboard_typing clock_tick pouring_water'.split())
S = set('door_wood_knock clapping mouse_click keyboard_typing footsteps can_opening glass_breaking coughing sneezing laughing crying_baby dog clock_tick door_wood_creaks water_drops car_horn rooster crow'.split())
o = {'train': ([], []), 'test': ([], [])}
for p in sorted(glob.glob(root + '/audio/*.wav')):
    fn = os.path.basename(p); r = R[fn]; te = r['fold'] == '5'
    if not te and '-'.join(fn.split('-')[:3]) not in cc0: continue
    x, sr = sf.read(p, dtype='float32'); x = resample_poly(x, 160, 147).astype('float32'); am, cl = o['test' if te else 'train']
    if x.std() < 1e-3: continue
    if r['category'] in A: am.append(x / np.abs(x).max())
    if r['category'] in S:
        H = 240; e = np.sqrt((x[:len(x) // H * H].reshape(-1, H) ** 2).mean(1)); k = 4; n = 0
        while k < len(e) - 30 and n < 8:
            if e[k] > 3.5 * (e[max(0, k - 12):k].mean() + 1e-4) and e[k] > .04 * e.max(): c = x[max(0, k * H - 480):k * H + 9000]; cl.append(c / (np.abs(c).max() + 1e-6)); n += 1; k += 40
            else: k += 1
def box(l): a = np.empty(len(l), object); a[:] = [np.asarray(v, np.float32) for v in l]; return a
for k, (am, cl) in o.items(): np.savez(f'/tmp/w/noise_{k}.npz', amb=box([a[:len(a)] for a in am]), clips=box(cl)); print(k, 'beds', len(am), 'sudden', len(cl))
