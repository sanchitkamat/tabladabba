// watch: hand demo. try: free tapping until `n` good hits. play: along with a moving pattern.
export const LESSONS = [
  { id: 'hello', menu: 'Starters', heat: 1, title: 'Meet your dabbas', line: 'Which hand, which drum, and how to sit.', mins: 2, steps: [
    { t: 'watch', demo: 'na', h: 'Small one on the right', p: ['The small dabba is your <b>dayan</b>. Your right hand plays it.', 'It makes the high, bright sounds.', 'Sit cross-legged with both dabbas in front of you, close enough that your elbows stay loose.'] },
    { t: 'try', bol: 'na', n: 4, any: 'd', h: 'Tap the small dabba', p: ['Anywhere on it is fine for now.'] },
    { t: 'watch', demo: 'ghe', h: 'Big one on the left', p: ['The big dabba is your <b>bayan</b>. Your left hand plays it.', 'It makes the bass.'] },
    { t: 'try', bol: 'ghe', n: 4, any: 'b', h: 'Tap the big dabba', p: ['Let your fingers bounce off, like the balloon is hot.'] },
    { t: 'play', h: 'Left, right', p: ['Follow the lids. Hit each one as it reaches the ring.'], pat: 'ghe na ghe na ghe na ghe na', loops: 2, bpm: 60, loose: true }] },
  { id: 'na', menu: 'Starters', heat: 1, title: 'Na', line: 'The sharp one. Index finger, right on the rim.', mins: 3, steps: [
    { t: 'watch', demo: 'na', h: 'Na lives on the rim', p: ['Rest your ring finger lightly near the edge of the black circle. It stays there.', 'Snap your <b>index finger</b> onto the rim.', 'Lift it at once. If the finger stays, the sound dies.'] },
    { t: 'try', bol: 'na', n: 6, h: 'Six clean Nas', p: ['Tap the outer rim of the small dabba.'] },
    { t: 'play', h: 'Na on the beat', p: ['Say “na” out loud every time you hit. Tabla players learn with their mouth first.'], pat: 'na na na na na - na -', loops: 2, bpm: 66 }] },
  { id: 'ghe-ka', menu: 'Starters', heat: 1, title: 'Ghe and Ka', line: 'One rings, one stops. Both on the big dabba.', mins: 4, steps: [
    { t: 'watch', demo: 'ghe', h: 'Ghe rings', p: ['Rest your wrist on the near side of the balloon.', 'Arch your hand. Strike past the black circle with the <b>tips of your middle and ring fingers</b>, then bounce off.', 'Press with the wrist after the hit and the note climbs. That bend is the sound people know tabla for.'] },
    { t: 'try', bol: 'ghe', n: 5, h: 'Five bouncy Ghes', p: ['Tap the balloon outside the black circle.'] },
    { t: 'watch', demo: 'ka', h: 'Ka stops', p: ['Drop the whole hand flat on the balloon and <b>leave it there</b>.', 'You want a dry slap with no ring at all.'] },
    { t: 'try', bol: 'ka', n: 5, h: 'Five flat Kas', p: ['Tap the black circle on the big dabba.'] },
    { t: 'play', h: 'Ring, ring, stop', p: ['Two open, one closed, one rest.'], pat: 'ghe ghe ka - ghe ghe ka -', loops: 2, bpm: 66 }] },
  { id: 'dha', menu: 'Starters', heat: 2, title: 'Dha', line: 'Both hands at once. The biggest sound on the tabla.', mins: 3, steps: [
    { t: 'watch', demo: 'dha', h: 'Na plus Ghe makes Dha', p: ['Play Na with the right and Ghe with the left <b>at the same moment</b>.', 'If you hear “gh-na” one hand is late. Slow down until it is one sound.'] },
    { t: 'try', bol: 'dha', n: 6, h: 'Six Dhas', p: ['Hit both together. On a phone use two thumbs.', 'With a mouse, use the Dha button under the dabbas.'] },
    { t: 'play', h: 'Dha, then Na', p: ['The left hand rests on every Na.'], pat: 'dha na dha na dha dha na -', loops: 2, bpm: 66 }] },
  { id: 'tin-te', menu: 'Starters', heat: 2, title: 'Tin, Dhin and Te', line: 'A soft ring, a deep ring and a dead stop.', mins: 5, steps: [
    { t: 'watch', demo: 'tin', h: 'Tin is a quieter Na', p: ['Same finger, but move in from the rim to the clear part of the lid.', 'Touch it <b>gently</b>. Tin should hum.'] },
    { t: 'try', bol: 'tin', n: 5, h: 'Five soft Tins', p: ['Tap between the rim and the black circle.'] },
    { t: 'watch', demo: 'dhin', h: 'Add Ghe and it is Dhin', p: ['Right hand plays Tin, left hand plays Ghe.'] },
    { t: 'watch', demo: 'te', h: 'Te does not ring', p: ['Middle, ring and little fingers land flat on the black circle and <b>stay</b>.', 'A dry tick is what you want.'] },
    { t: 'try', bol: 'te', n: 5, h: 'Five dry Tes', p: ['Tap the black circle on the small dabba.'] },
    { t: 'play', h: 'All three', p: ['Take it slowly. You can drop the speed after this run.'], pat: 'dhin dhin te - tin tin te -', loops: 2, bpm: 60 }] },
  { id: 'taal', menu: 'Mains', heat: 1, title: 'Keep time with your hands', line: 'Clap, wave and count before you play.', mins: 3, steps: [
    { t: 'read', h: 'A taal is a loop', p: ['Every rhythm in this music is a circle of beats. Beat one is called <b>sam</b>, and everyone lands on it together.', 'You <b>clap</b> on the strong beats. That is taali.', 'On the light beat you <b>wave</b>, palm up, without a sound. That is khaali.'], wheel: 'keherwa' },
    { t: 'play', clap: true, h: 'Clap on one, wave on five', p: ['Put the dabbas aside. Press Clap (or space) on beat one of eight. On five, wave and press nothing.'], pat: 'x - - - - - - -', loops: 4, bpm: 96, taal: 'keherwa' }] },
  { id: 'dadra', menu: 'Mains', heat: 2, title: 'Dadra', line: 'Six beats. Your first real taal.', mins: 5, taal: 'dadra', steps: [
    { t: 'watch', pat: 'dha dhin na', h: 'First half: Dha Dhin Na', p: ['Left hand plays on Dha and Dhin, rests on Na.', 'Say it: <b>dha dhin na</b>, dha dhin na.'], bpm: 72 },
    { t: 'play', h: 'Loop the first half', p: ['Three beats, four times round.'], pat: 'dha dhin na', loops: 4, bpm: 60 },
    { t: 'watch', pat: 'dha tin na', h: 'Second half: Dha Tin Na', p: ['Now the middle beat loses its bass. Dhin becomes <b>Tin</b>.', 'That gap in the bass is the khaali.'], bpm: 72 },
    { t: 'play', h: 'The whole of Dadra', p: ['Six beats round and round. Lean on the first Dha.'], pat: 'dha dhin na dha tin na', loops: 3, bpm: 66 }] },
  { id: 'keherwa', menu: 'Mains', heat: 2, title: 'Keherwa', line: 'Eight beats. The film song groove.', mins: 6, taal: 'keherwa', steps: [
    { t: 'watch', pat: 'dha ge na ti', h: 'First half: Dha Ge Na Ti', p: ['<b>Ge</b> is Ghe on its own. <b>Ti</b> is a single dry Te.', 'Players shorten the names so they can say them fast.'], bpm: 80 },
    { t: 'play', h: 'Loop the first half', p: ['Four beats, three times round.'], pat: 'dha ge na ti', loops: 3, bpm: 66 },
    { t: 'watch', pat: 'na ka dhin na', h: 'Second half: Na Ka Dhin Na', p: ['The left hand slaps flat on <b>Ka</b>, then comes back open on Dhin.'], bpm: 80 },
    { t: 'play', h: 'Loop the second half', p: ['Mind the Ka. Hand stays down.'], pat: 'na ka dhin na', loops: 3, bpm: 66 },
    { t: 'play', h: 'The whole of Keherwa', p: ['Now hum any film song over it.'], pat: 'dha ge na ti na ka dhin na', loops: 3, bpm: 76 }] },
  { id: 'teental', menu: 'Chef’s special', heat: 3, title: 'Teental', line: 'Sixteen beats in four rows of four.', mins: 7, taal: 'teental', steps: [
    { t: 'read', h: 'Four rows, one odd one out', p: ['Rows one, two and four are nearly the same: Dha Dhin Dhin Dha.', 'Row three drops the bass: <b>Dha Tin Tin Ta</b>. That is where you wave.', 'The bass comes back on beat 14 and carries you home to sam.'], wheel: 'teental' },
    { t: 'play', h: 'Row one', p: ['Dha Dhin Dhin Dha.'], pat: 'dha dhin dhin dha', loops: 3, bpm: 72 },
    { t: 'play', h: 'Rows three and four', p: ['Listen for the bass leaving, then coming back.'], pat: 'dha tin tin ta ta dhin dhin dha', loops: 2, bpm: 66 },
    { t: 'play', h: 'All sixteen', p: ['Two full rounds. Land on sam.'], pat: 'dha dhin dhin dha dha dhin dhin dha dha tin tin ta ta dhin dhin dha', loops: 2, bpm: 76 }] },
  { id: 'kaida', menu: 'Chef’s special', heat: 3, title: 'Your first kaida', line: 'The theme most students are taught first.', mins: 7, taal: 'teental', steps: [
    { t: 'watch', pat: 'dha dha te te dha dha tun na', h: 'Dha Dha Te Te', p: ['A kaida is a theme you practise, then vary. This one comes from Delhi.', 'For the two Tes, use the last three fingers first, then the index finger.', '<b>Tun</b> is an open tap in the middle of the black circle.'], bpm: 88 },
    { t: 'play', h: 'The open line', p: ['Keep every beat the same length.'], pat: 'dha dha te te dha dha tun na', loops: 2, bpm: 70 },
    { t: 'watch', pat: 'ta ta te te dha dha dhin na', h: 'Now without the bass', p: ['The line repeats, but starts with <b>Ta Ta</b>, so the left hand stays quiet.'], bpm: 88 },
    { t: 'play', h: 'Both lines', p: ['Sixteen beats. This is real tabla repertoire, on leftovers.'], pat: 'dha dha te te dha dha tun na ta ta te te dha dha dhin na', loops: 2, bpm: 76 }] },
];
