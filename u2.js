(window.UNITS=window.UNITS||[]).push({
id:'u2', title:'Play smarter', blurb:'Scales, one-finger chords, the arpeggiator', color:'b',
lessons:[
{id:'l5', title:'Stay in key', icon:'♯', xp:60, steps:[
 {k:'learn', title:'Make wrong notes hard to play', hl:['sel'], screen:{h:'SCALE', sub:'SEL page 1', labels:['KEY','SCALE','CHORD','']},
  text:['Tell SHRUB your **KEY** (the root note) and **SCALE** (51 to choose from) and it can keep you inside them. That helps when you are writing parts rather than performing.',
        'The button is printed **SEL** on the panel, short for scale. It is not the same as the {{SELECT}} knob.']},
 {k:'tap', q:'Tap the button that opens the scale settings.', ans:['sel'], why:'SEL, the second button on the top row.'},
 {k:'do', text:'Press {{SEL}}. Turn {{KNOB 1}} to A and {{KNOB 2}} to a minor scale. Leave CHORD off for now.', hl:['sel','k1','k2'],
  expect:'KEY and SCALE show on the first page. With KEY set to \u2013\u2013 every note is allowed.'},
 {k:'learn', title:'What happens to a wrong note?', screen:{h:'SCALE', sub:'SEL page 2', labels:['OUT OF KEY','KEYS LIT','ARP+SCALE','']}, hl:['select'],
  text:['Turn {{SELECT}} to page 2. **OUT OF KEY** decides what happens when you press a note outside the scale:',
        '**CORRECT** moves it to a note in the scale. **MUTE** silences it. **THRU** plays it anyway. **KEYS LIT** lights the keys that belong to your scale: ALWAYS keeps them softly lit on every page, SCALE PAGE only on this one.'],
  tip:'Some keys make no sound? This page is why. Turn {{KNOB 1}} until OUT OF KEY says CORRECT or THRU, and every key plays again.'},
 {k:'do', text:'On page 2 set OUT OF KEY to CORRECT and KEYS LIT to ALWAYS. Then play random keys, including unlit ones.', hl:['select','keys'],
  expect:'Everything you play sounds like it belongs to A minor.'},
 {k:'quiz', q:'OUT OF KEY is set to MUTE. You press a key outside the scale. What happens?', opts:['It moves to the nearest scale note','It stays silent','It plays anyway','It turns the scale off'], a:1, why:'MUTE silences notes outside the scale. CORRECT would move them, THRU plays them.'},
 {k:'quiz', q:'Which setting lights up the keys that are in your scale?', opts:['KEYS LIT','OUT OF KEY','ARP+SCALE','CHORD'], a:0, why:'KEYS LIT, on SEL page 2.'}
],
recap:['SEL page 1: KEY, SCALE, CHORD','SEL page 2: OUT OF KEY (CORRECT, MUTE, THRU), KEYS LIT, ARP+SCALE']},

{id:'l6', title:'Chords with one finger', icon:'♬', xp:80, steps:[
 {k:'learn', title:'Chord mode', hl:['sel','keys'], screen:{h:'SCALE', sub:'SEL page 1', labels:['KEY','SCALE','CHORD','']},
  text:['Turn CHORD on and the keys change job. The **white keys become the steps of your scale**, and each one plays the chord built on that step. The **black keys pick the chord type**.',
        'The key labelled **C** is always step 1, the root chord of your KEY. With KEY set to A minor, the C key plays **Am**, not C.']},
 {k:'do', text:'Press {{SEL}}. Set KEY to A, SCALE to a minor scale and {{KNOB 3}} (CHORD) to TRIAD.', hl:['sel','k1','k2','k3'],
  expect:'CHORD now shows TRIAD instead of OFF.'},
 {k:'quiz', q:'KEY is A minor with CHORD on. Which white key plays the root chord, Am?', opts:['The A key','The C key','The F key','Any white key'], a:1, why:'The C key is always step 1, the root chord of whatever KEY you chose.'},
 {k:'tap', q:'Tap a C key. It plays the root chord.', ans:['n:C'], why:'C is step 1. Moving right along the white keys gives steps 2, 3, 4 and so on.'},
 {k:'do', text:'Play the **C**, **A**, **E** and **B** keys in turn.', hl:['n:C','n:A','n:E','n:B'],
  expect:'That is Am, F, C, G, a progression you will use in your first track. Each key plays a full chord.',
  tip:{q:'I only hear one note, not a chord', intro:'Check these in order.', l:[
   'Press {{SEL}} and find CHORD, the third label along the bottom of the screen. It should say TRIAD. If it says OFF or ROOT, turn {{KNOB 3}} to TRIAD.',
   'Press {{GLO}} until the screen says VOICING, and find MONO, the first label along the bottom. It should say POLY underneath. If it doesn\u2019t, this sound only plays one note at a time. Turn {{KNOB 1}} until it says POLY.',
   'Still one note? This sound is too heavy to play several at once. Turn {{PRESETS}} to another one. A new sound can bring its own scale and chord settings, so press {{SEL}} and set KEY, SCALE and CHORD again.']}},
 {k:'learn', title:'Black keys pick the type', hl:['keys-black'],
  text:['Counting from the lowest F#, the black keys choose: **ROOT, 3RD, TRIAD, 7TH, 9TH, SUS2, SUS4, 6TH, POWER, OPEN, OCTAVE**.',
        'Pick one and every white key plays that type. With KEY off (\u2013\u2013), chords are built in C.']},
 {k:'do', text:'Press the **fourth black key from the left** (7TH). Then replay C, A, E, B.', hl:['b4','n:C','n:A','n:E','n:B'],
  expect:'Same progression, jazzier, four notes per chord. Try the fifth black key (9TH) and the sixth (SUS2) as well.'},
 {k:'quiz', q:'What does the chord type control?', opts:['Which scale you are in','How many notes each chord has and how it is voiced','The tempo','Which sound loads'], a:1, why:'ROOT is one note, TRIAD three, 7TH four, and so on.'}
],
recap:['White keys = scale steps, C = step 1','Black keys = chord type','A minor: C, A, E, B = Am, F, C, G']},

{id:'l7', title:'The arpeggiator', icon:'↗', xp:80, steps:[
 {k:'learn', title:'One note after another', hl:['arp'], screen:{h:'ARP', sub:'ARP OFF', labels:['RATE','GATE','OCTAVES','CHANCE']},
  text:['The arpeggiator (arp) takes the notes you hold and plays them one after another in a repeating pattern, locked to the tempo. Hold a chord and it becomes a moving melody.']},
 {k:'do', text:'Press {{ARP}} once. The page opens and reads ARP OFF. Press {{ARP}} again.', hl:['arp'],
  expect:'The arp switches on. ARP once opens the page, ARP twice toggles it.'},
 {k:'quiz', q:'The arp page is open and reads ARP OFF. What turns it on?', opts:['Press ARP again','Turn ALGORITHM','Hold PLAY','Press SAVE'], a:0, why:'Once opens the page, twice toggles the arp.'},
 {k:'do', text:'Hold a three-note chord. Turn {{SELECT}} to page 2 and turn {{KNOB 4}} (LATCH) on. Let go of the keys.', hl:['select','k4','keys'], screen:{h:'ARP', sub:'page 2', labels:['OFFSET','REPEATS','RETRIG','LATCH']},
  expect:'The notes play one at a time in a loop and keep going after you let go.'},
 {k:'do', text:'Turn {{ALGORITHM}} through a few patterns while it plays.', hl:['algorithm'],
  expect:'The same chord becomes different melodies: up, down and more. There are 19 patterns.'},
 {k:'learn', title:'Four knobs on page 1', hl:['k1','k2','k3','k4'], screen:{h:'ARP', sub:'page 1', labels:['RATE','GATE','OCTAVES','CHANCE']},
  text:['**RATE** is how fast the notes step (1/8, 1/16, and so on). **GATE** is how long each note holds: low is short and choppy, high is smooth. **OCTAVES** is how many octaves the pattern climbs before repeating. **CHANCE** is the probability each note plays.',
        'Page 2 adds OFFSET, REPEATS, RETRIG and LATCH. Page 3 is **SWING** (50\u201375%), which also swings your sequences and drums.']},
 {k:'quiz', q:'You want the arp notes short and percussive. Which setting?', opts:['Lower GATE','Raise OCTAVES','Lower RATE','Raise CHANCE'], a:0, why:'GATE sets how long each note holds. Low is short and choppy.'},
 {k:'quiz', q:'You want a looser line where some notes drop out at random. Which setting?', opts:['GATE','OCTAVES','CHANCE','RATE'], a:2, why:'CHANCE lowers the probability each note plays.'},
 {k:'learn', title:'Keep the arp while you browse', hl:['sel'],
  text:['Press {{SEL}}, turn {{SELECT}} to page 2 and find **ARP+SCALE**, set with {{KNOB 3}}. It has two settings. **PRESET**: each preset brings its own arp, key, scale and chord. **GLOBAL**: your settings stay when you change presets.',
        'GLOBAL is what you want while building a track in one key. Browse presets with the arp still running to audition sounds for a part.']}
],
recap:['ARP once opens, twice toggles','Page 1: RATE, GATE, OCTAVES, CHANCE. Page 2 has LATCH. Page 3 is SWING','ALGORITHM = 19 patterns']}
]});
