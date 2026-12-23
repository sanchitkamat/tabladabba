// watch: hand demo. try: free tapping. play: scored, or one at a time. ear: name what you hear. bend: drag after Ghe.
export const LESSONS = [
  { id: 'hello', menu: 'Starters', heat: 1, title: 'Meet your dabbas', line: 'Which hand, which drum, and how to sit.', mins: 2, steps: [
    { t: 'watch', demo: 'na', h: 'Small one on the right', p: ['The small dabba is your <b>dayan</b>. Your right hand plays it.', 'It makes the high, bright sounds.', 'Sit cross-legged with both dabbas in front of you, close enough that your elbows stay loose.'] },
    { t: 'try', bol: 'na', n: 4, any: 'd', h: 'Tap the small dabba', p: ['Anywhere on it is fine for now.'] },
    { t: 'watch', demo: 'ghe', h: 'Big one on the left', p: ['The big dabba is your <b>bayan</b>. Your left hand plays it.', 'It makes the bass.'] },
    { t: 'try', bol: 'ghe', n: 4, any: 'b', h: 'Tap the big dabba', p: ['Let your fingers bounce off, like the tape is hot.'] },
    { t: 'play', h: 'Left, right', p: ['Follow the lids. Hit each one as it reaches the ring.'], pat: 'ghe na ghe na ghe na ghe na', loops: 2, bpm: 60, loose: true }] },
  { id: 'na', menu: 'Starters', heat: 1, title: 'Na', line: 'The sharp one. Index finger, right on the rim.', mins: 3, steps: [
    { t: 'watch', demo: 'na', h: 'Na lives on the rim', p: ['Rest your ring finger lightly near the edge of the black circle. It stays there.', 'Snap your <b>index finger</b> onto the rim.', 'Lift it at once. If the finger stays, the sound dies.'] },
    { t: 'try', bol: 'na', n: 6, h: 'Six clean Nas', p: ['Tap the outer rim of the small dabba.'] },
    { t: 'play', h: 'Na on the beat', p: ['Say “na” out loud every time you hit. Tabla players learn with their mouth first.'], pat: 'na na na na na - na -', loops: 2, bpm: 66 }] },
  { id: 'ghe-ka', menu: 'Starters', heat: 1, title: 'Ghe and Ka', line: 'One rings, one stops. Both on the big dabba.', mins: 4, steps: [
    { t: 'watch', demo: 'ghe', h: 'Ghe rings', p: ['Rest your wrist on the near side of the big dabba.', 'Arch your hand. Strike past the black circle with the <b>tips of your middle and ring fingers</b>, then bounce off.', 'Keep the wrist light. A heavy wrist kills the ring.'] },
    { t: 'try', bol: 'ghe', n: 5, h: 'Five bouncy Ghes', p: ['Tap the big dabba outside the black circle.'] },
    { t: 'watch', demo: 'ka', h: 'Ka stops', p: ['Drop the whole hand flat on the big dabba and <b>leave it there</b>.', 'You want a dry slap with no ring at all.'] },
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
  { id: 'tun', menu: 'Starters', heat: 1, title: 'Tun', line: 'Open and round. The stroke that lets go.', mins: 3, steps: [
    { t: 'watch', demo: 'tun', h: 'Tun is the opposite of Te', p: ['Same place, the middle of the black circle, but use <b>only the index finger</b> and take it straight off.', 'Nothing else touches the dabba. If your ring finger rests on the lid, it can’t ring.'] },
    { t: 'try', bol: 'tun', n: 5, h: 'Five open Tuns', p: ['Tap the middle of the small dabba, or press the Tun button.'] },
    { t: 'ear', set: ['te', 'tun', 'na'], n: 5, h: 'Closed or open?', p: ['Listen, then pick what you heard.'] },
    { t: 'play', h: 'Stop, then let go', p: ['Two dry Tes, then one round Tun.'], pat: 'te te tun - te te tun na', loops: 2, bpm: 66 }] },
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
  { id: 'teental', menu: 'Mains', heat: 3, title: 'Teental', line: 'Sixteen beats in four rows of four.', mins: 7, taal: 'teental', steps: [
    { t: 'read', h: 'Four rows, one odd one out', p: ['Rows one, two and four are nearly the same: Dha Dhin Dhin Dha.', 'Row three drops the bass: <b>Dha Tin Tin Ta</b>. That is where you wave.', 'The bass comes back on beat 14 and carries you home to sam.'], wheel: 'teental' },
    { t: 'play', h: 'Row one', p: ['Dha Dhin Dhin Dha.'], pat: 'dha dhin dhin dha', loops: 3, bpm: 72 },
    { t: 'play', h: 'Rows three and four', p: ['Listen for the bass leaving, then coming back.'], pat: 'dha tin tin ta ta dhin dhin dha', loops: 2, bpm: 66 },
    { t: 'play', h: 'All sixteen', p: ['Two full rounds. Land on sam.'], pat: 'dha dhin dhin dha dha dhin dhin dha dha tin tin ta ta dhin dhin dha', loops: 2, bpm: 76 }] },
  { id: 'terekite', menu: 'Sides', heat: 3, title: 'Te Re Ki Te', line: 'Four strokes in one beat. Tabla’s drum roll.', mins: 6, steps: [
    { t: 'watch', pat: 'te re ki te', h: 'One hand, then the other', p: ['<b>Te</b>: last three fingers, right hand. <b>Re</b>: index finger, same spot. <b>Ki</b>: a flat Ka with the left. <b>Te</b>: last three fingers again.', 'Every stroke is dry. You’ll also see it written tirakita.'], bpm: 84 },
    { t: 'play', h: 'One stroke per beat', p: ['Boring on purpose. Your fingers need to learn the order.'], pat: 'te re ki te', loops: 4, bpm: 76 },
    { t: 'play', h: 'Two per beat', p: ['Same strokes, twice as close.'], pat: 'tere kite tere kite', loops: 3, bpm: 60 },
    { t: 'watch', pat: 'terekite dha terekite dha', h: 'Now all four in one beat', p: ['Say it as one word: <b>terekite</b>. Then land on Dha.'], bpm: 50 },
    { t: 'play', h: 'Roll into Dha', p: ['If it smears, slow down. Clean beats fast.'], pat: 'terekite dha terekite dha', loops: 3, bpm: 44 }] },
  { id: 'dugun', menu: 'Sides', heat: 2, title: 'Double speed', line: 'Same taal, twice in the same time.', mins: 5, taal: 'keherwa', steps: [
    { t: 'read', h: 'Ekgun and dugun', p: ['Playing one bol per beat is <b>ekgun</b>. Two bols per beat is <b>dugun</b>.', 'The beat never moves. Only your hands get busier.'], wheel: 'keherwa' },
    { t: 'play', h: 'Single speed', p: ['Get comfortable. Feel where the click sits.'], pat: 'dha ge na ti na ka dhin na', loops: 2, bpm: 66 },
    { t: 'watch', pat: 'dhage nati naka dhinna', h: 'Double speed', p: ['The whole taal now fits in four clicks.'], bpm: 60 },
    { t: 'play', h: 'Your turn at double', p: ['Keep it light. Tense hands can’t go fast.'], pat: 'dhage nati naka dhinna', loops: 3, bpm: 50 },
    { t: 'play', h: 'Switch gears', p: ['Once slow, then twice fast. The click stays put.'], pat: 'dha ge na ti na ka dhin na dhage nati naka dhinna dhage nati naka dhinna', loops: 1, bpm: 54 }] },
  { id: 'bend', menu: 'Sides', heat: 2, title: 'Bend the bass', line: 'The swoop that makes a bayan talk.', mins: 3, steps: [
    { t: 'watch', demo: 'ghe', bend: true, h: 'Press after you hit', p: ['Play Ghe. While it rings, lean the heel of your hand in and slide it a little towards the black circle.', 'The note climbs. Players call this <b>meend</b>.', 'Tape barely stretches, so your dabba won’t do much of this. Learn the move here and it’s ready when you meet a real bayan.'] },
    { t: 'bend', n: 4, h: 'Four bends', p: ['Hit the big dabba and <b>drag up</b> before you let go. On a keyboard, press G.'] },
    { t: 'play', h: 'Bend inside a groove', p: ['Play straight first. Then bend whichever Ge you like.'], pat: 'dha - ge ge na - ge ge', loops: 2, bpm: 66 }] },
  { id: 'ear', menu: 'Sides', heat: 2, title: 'Train your ears', line: 'Hear a stroke, name it.', mins: 4, steps: [
    { t: 'ear', set: ['na', 'ghe', 'dha'], n: 5, h: 'High, low or both?', p: ['Listen, then pick what you heard.'] },
    { t: 'ear', set: ['na', 'tin', 'tun', 'te'], n: 6, h: 'All on the small one', p: ['Na is sharp, Tin is soft, Tun is round, Te is dry.'] },
    { t: 'ear', set: ['dha', 'dhin', 'ghe', 'ka'], n: 6, h: 'Who’s playing bass?', p: ['Dha has a sharp Na on top. Dhin has a soft Tin.'] },
    { t: 'ear', phrases: ['dha dhin na', 'dha tin na', 'na ka dhin na', 'dha ge na ti'], n: 5, h: 'Name the phrase', p: ['Listen to the whole phrase before you choose.'] }] },
  { id: 'rupak', menu: 'More mains', heat: 2, title: 'Rupak', line: 'Seven beats that start with a wave.', mins: 5, taal: 'rupak', steps: [
    { t: 'read', h: 'Three, two, two', p: ['Most taals open with a clap. Rupak opens with <b>khaali</b>, the wave.', 'So the first three beats have no bass: Tin Tin Na.', 'Count it: <b>one two three</b>, one two, one two.'], wheel: 'rupak' },
    { t: 'play', h: 'The light part', p: ['Right hand only.'], pat: 'tin tin na', loops: 3, bpm: 66 },
    { t: 'play', h: 'The heavy part', p: ['Bass on every Dhin.'], pat: 'dhin na dhin na', loops: 3, bpm: 66 },
    { t: 'play', h: 'All seven', p: ['It will feel like it’s missing a beat. It isn’t.'], pat: 'tin tin na dhin na dhin na', loops: 3, bpm: 72 }] },
  { id: 'jhaptal', menu: 'More mains', heat: 3, title: 'Jhaptal', line: 'Ten beats: two, three, two, three.', mins: 5, taal: 'jhaptal', steps: [
    { t: 'read', h: 'Short, long, short, long', p: ['Dhin Na. Dhin Dhin Na. Tin Na. Dhin Dhin Na.', 'The third group loses its bass, so that’s where you wave.'], wheel: 'jhaptal' },
    { t: 'play', h: 'First five', p: ['Two, then three.'], pat: 'dhin na dhin dhin na', loops: 3, bpm: 66 },
    { t: 'play', h: 'Second five', p: ['Same shape, but it starts with a dry Tin.'], pat: 'tin na dhin dhin na', loops: 3, bpm: 66 },
    { t: 'play', h: 'All ten', p: ['Lean on beats one, three and eight.'], pat: 'dhin na dhin dhin na tin na dhin dhin na', loops: 2, bpm: 72 }] },
  { id: 'ektaal', menu: 'More mains', heat: 3, title: 'Ektaal', line: 'Twelve beats, with your new roll inside.', mins: 6, taal: 'ektaal', steps: [
    { t: 'read', h: 'Six pairs', p: ['Twelve beats in six pairs of two.', 'Beats four and ten are a full <b>terekite</b>. Learn that lesson first if you skipped it.'], wheel: 'ektaal' },
    { t: 'play', h: 'First half', p: ['Start slow. The roll sets your top speed.'], pat: 'dhin dhin dhage terekite tun na', loops: 2, bpm: 42 },
    { t: 'play', h: 'Second half', p: ['Kat is a firm Ka.'], pat: 'kat ta dhage terekite dhin na', loops: 2, bpm: 42 },
    { t: 'play', h: 'All twelve', p: ['Breathe on the pairs.'], pat: 'dhin dhin dhage terekite tun na kat ta dhage terekite dhin na', loops: 2, bpm: 44 }] },
  { id: 'kaida', menu: 'Chef’s special', heat: 3, title: 'Your first kaida', line: 'The theme most students are taught first.', mins: 7, taal: 'teental', steps: [
    { t: 'watch', pat: 'dha dha te te dha dha tun na', h: 'Dha Dha Te Te', p: ['A kaida is a theme you practise, then vary. This one comes from Delhi.', 'For the two Tes, use the last three fingers first, then the index finger.', '<b>Tun</b> is an open tap in the middle of the black circle.'], bpm: 88 },
    { t: 'play', h: 'The open line', p: ['Keep every beat the same length.'], pat: 'dha dha te te dha dha tun na', loops: 2, bpm: 70 },
    { t: 'watch', pat: 'ta ta te te dha dha dhin na', h: 'Now without the bass', p: ['The line repeats, but starts with <b>Ta Ta</b>, so the left hand stays quiet.'], bpm: 88 },
    { t: 'play', h: 'Both lines', p: ['Sixteen beats. This is real tabla repertoire, on leftovers.'], pat: 'dha dha te te dha dha tun na ta ta te te dha dha dhin na', loops: 2, bpm: 76 }] },
  { id: 'palta', menu: 'Chef’s special', heat: 3, title: 'Vary the kaida', line: 'Same words, new sentence.', mins: 6, taal: 'teental', steps: [
    { t: 'watch', pat: 'dha dha te te dha dha te te', h: 'A palta rearranges', p: ['Kaida means rule. You may <b>only use bols from the theme</b>.', 'Here you say Dha Dha Te Te twice before finishing the line.'], bpm: 96 },
    { t: 'play', h: 'The open half', p: ['Two repeats, then the ending you know.'], pat: 'dha dha te te dha dha te te dha dha te te dha dha tun na', loops: 1, bpm: 76 },
    { t: 'play', h: 'The closed half', p: ['Same again without the bass, until it returns for the last eight.'], pat: 'ta ta te te ta ta te te dha dha te te dha dha dhin na', loops: 1, bpm: 76 },
    { t: 'play', h: 'Theme, then palta', p: ['Thirty-two beats. Take your time.'], pat: 'dha dha te te dha dha tun na ta ta te te dha dha dhin na dha dha te te dha dha te te dha dha te te dha dha tun na', loops: 1, bpm: 80 }] },
  { id: 'tihai', menu: 'Chef’s special', heat: 3, title: 'End with a tihai', line: 'Say it three times and land on one.', mins: 6, taal: 'teental', steps: [
    { t: 'watch', pat: 'te te dha te te dha te te dha', h: 'Three times, then stop', p: ['A tihai is one phrase played <b>three times</b>, timed so the last stroke is sam.', 'Ours is Te Te Dha. It’s how players finish, and how you know when to clap.'], bpm: 96 },
    { t: 'play', h: 'Just the tihai', p: ['Nine beats. The third Dha is the full stop.'], pat: 'te te dha te te dha te te dha - - -', loops: 2, bpm: 76 },
    { t: 'play', h: 'Teental into tihai', p: ['Eight beats of theka, then start the tihai on beat nine. The last Dha lands on the next sam.'], pat: 'dha dhin dhin dha dha dhin dhin dha te te dha te te dha te te dha - - -', loops: 1, bpm: 80 }] },
  { id: 'fills', menu: 'Dessert', heat: 2, title: 'Fills', line: 'Small changes that stop it sounding like a machine.', mins: 5, taal: 'keherwa', steps: [
    { t: 'watch', pat: 'dha ge na ti na ka dhin tete', h: 'Change one beat', p: ['Keep Keherwa going and swap the last Na for a quick <b>tete</b>.', 'Two dry taps tell everyone the next round is coming. This fill is ours. Make up your own later.'], bpm: 88 },
    { t: 'play', h: 'Plain, then filled', p: ['One straight round, one with the fill.'], pat: 'dha ge na ti na ka dhin na dha ge na ti na ka dhin tete', loops: 2, bpm: 70 },
    { t: 'play', h: 'A bigger one', p: ['Roll into sam with terekite.'], pat: 'dha ge na ti na ka dhin na dha ge na ti na ka dhin terekite', loops: 1, bpm: 50 }] },
  { id: 'concert', menu: 'Dessert', heat: 3, title: 'Your first solo', line: 'Theka, kaida, tihai. Ninety seconds, start to finish.', mins: 6, taal: 'teental', steps: [
    { t: 'read', h: 'How a solo goes', p: ['Open with the theka so people hear the cycle. Play your theme. Finish with a tihai that lands on sam.', 'You already know every bit of this. Put the phone where someone can watch.'], wheel: 'teental' },
    { t: 'play', h: 'The rehearsal', p: ['Theka and kaida only.'], pat: 'dha dhin dhin dha dha dhin dhin dha dha tin tin ta ta dhin dhin dha dha dha te te dha dha tun na ta ta te te dha dha dhin na', loops: 1, bpm: 80 },
    { t: 'play', h: 'The performance', p: ['Theka, kaida, half a theka, tihai. Then take a bow.'], pat: 'dha dhin dhin dha dha dhin dhin dha dha tin tin ta ta dhin dhin dha dha dha te te dha dha tun na ta ta te te dha dha dhin na dha dhin dhin dha dha dhin dhin dha te te dha te te dha te te dha - - -', loops: 1, bpm: 88 }] },
];
