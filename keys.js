/* Every shortcut, for the cheat sheet. The same ones appear in the lessons as sc:[{k,d}] boxes; keep both in step. */
window.KEYS=[
{t:'Anywhere',l:[
 {k:'Press a section button again',d:'Next part of that section'},
 {k:'Hold {{EDIT}}, {{ENV}}, {{LFO}} or {{FX}} + turn {{SELECT}}',d:'Step through its parts forwards or backwards'},
 {k:'Turn a knob one click, then press {{SEL}} right away',d:'Shows the full list, for any setting with lots of choices: wavetables, filter types, arp patterns, scales, chords, matrix SOURCE and DEST. Press {{SEL}} again to pick, or any other button to cancel'},
 {k:'Turn a knob slowly, or flick it',d:'Small exact changes, or big jumps'},
 {k:'Press {{OCT\u2212}} and {{OCT+}} together',d:'Latch: notes keep playing. Press both again to stop, or tap one latched key to stop just that note'},
 {k:'Hold {{HOME}} + press {{SEL}}',d:'List of presets. {{SEL}} again loads one, any other button cancels'},
 {k:'With a key held, hold {{OCT+}}',d:'Pitch bend'},
 {k:'With a key held, hold {{OCT\u2212}}',d:'Mod wheel'},
 {k:'With no key held, press {{OCT\u2212}} or {{OCT+}}',d:'Octave down or up'},
 {k:'Hold {{HOME}} for 1 second',d:'Make the preset a favorite, or remove it'},
 {k:'Hold {{GLO}} for 1 second',d:'Shrub tree: {{SELECT}} left for a random sound, right for a mix of six presets'},
 {k:'Hold {{GLO}} + press {{FX}}',d:'Performance Mode'},
 {k:'Hold {{SEQ}} + press {{HOME}}',d:'DRUMS page. Again to switch between X0X and LIVE PADS'},
 {k:'Hold {{SEQ}} + press {{EDIT}}',d:'Bass knobs: CUT, RES, ENV, DCY'}
]},
{t:'HOME and SAVE',l:[
 {k:'On HOME, turn {{ALGORITHM}}',d:'Jump between categories and FAVORITES'},
 {k:'On HOME, press {{HOME}} again',d:'Switch the knobs to MACRO 1\u20134, or back'},
 {k:'Press {{SAVE}} twice',d:'Save. Any other section button leaves without saving'}
]},
{t:'Chords',l:[
 {k:'On the SEL page, turn {{KNOB 3}}',d:'CHORD: OFF, a chord type for one-finger chords, or SHIFT'},
 {k:'With a chord type on, press a black key',d:'ROOT, 3RD, TRIAD, 7TH, 9TH, SUS2, SUS4, 6TH, POWER, OPEN, OCTAVE'},
 {k:'On SHIFT, hold black key 1, 2 or 3',d:'Diminished, minor or major'},
 {k:'On SHIFT, hold two of those',d:'1 and 2: SUS2. 2 and 3: SUS4. 1 and 3: augmented'},
 {k:'On SHIFT, hold white key 1, 2, 3 or 4',d:'Add a 6, 7, major 7 or 9'},
 {k:'On the SEL page, turn {{KNOB 4}}',d:'RETRIG: held chords stay (OFF), change smoothly (FOLLOW) or play again (RETRIG)'}
]},
{t:'ARP',l:[
 {k:'On the ARP page, turn {{ALGORITHM}}',d:'Pick the pattern (MODE)'},
 {k:'While MODE is showing, press {{SEL}}',d:'Show all the arp patterns as a list'},
 {k:'On the ARP page, press {{ARP}} again',d:'Arp on or off'},
 {k:'With an arp latched, press {{PLAY}}',d:'Pause it, or carry on'},
 {k:'With an arp latched, press {{REC}}',d:'Record one clean pass of it into an empty lane'}
]},
{t:'SEQ page',l:[
 {k:'Keep holding {{SEQ}}',d:'Shows a list of the SEQ shortcuts on screen'},
 {k:'Turn {{KNOB 1}} one click past the last point',d:'POINT says ALL: change every note at once'},
 {k:'Hold {{SEQ}} + turn {{SELECT}}',d:'Switch {{KNOB 2}} and {{KNOB 3}} between NOTE and TIME, and VELO and CHANCE'},
 {k:'Turn {{SELECT}}',d:'Pick a lane'},
 {k:'Turn {{ALGORITHM}}',d:'Halve or double the lane\u2019s length. Hold {{SEQ}} as well to go by 1/16 steps'},
 {k:'Hold {{SEQ}} + press {{REC}} while stopped',d:'Step entry'},
 {k:'Hold {{SEQ}} + press {{REC}} while playing',d:'Record exactly one loop. If you\u2019re already recording, stop at the end of this one'},
 {k:'Hold {{SEQ}} + press {{ENV}}',d:'Switch the lane between NOTES and POLY'},
 {k:'Hold {{SEQ}} + press {{GLO}}',d:'Switch the lane between NOTES and BASS'},
 {k:'Hold {{SEQ}} + press {{FX}}',d:'Mute or unmute the lane'},
 {k:'Hold {{SEQ}} + press {{SEL}}',d:'Transpose with the keys. {{ALGORITHM}} makes it permanent'},
 {k:'Hold {{SEQ}} + press {{ARP}}',d:'Open or close SONG'},
 {k:'Hold {{SEQ}} + turn {{KNOB 1}}',d:'Swing'},
 {k:'Hold {{SEQ}} + turn {{KNOB 2}}',d:'Lane type: NOTES, POLY, BASS'},
 {k:'Hold {{SEQ}} + turn {{KNOB 3}}',d:'PARAMS: STAY or RETURN'},
 {k:'Hold {{SEQ}} + turn {{KNOB 4}}',d:'SWITCH: BAR, BEAT or 1/16'},
 {k:'Hold {{SEQ}} + press {{OCT\u2212}}',d:'Delete the note or point on screen'},
 {k:'Hold {{SEQ}} + press {{OCT+}}',d:'Clear the lane'},
 {k:'Hold {{SEQ}} + hold {{OCT\u2212}} and {{OCT+}}',d:'Clear every lane'}
]},
{t:'Picking sequences and drum patterns',l:[
 {k:'Hold {{SEQ}} + press one of the lower 19 keys',d:'Sequence 1\u201319'},
 {k:'Hold {{SEQ}} + press one of the top 8 keys',d:'Drum pattern 1\u20138'},
 {k:'Hold {{SEQ}} + tap the key that\u2019s already playing',d:'Mute or unmute it'},
 {k:'Hold {{SEQ}}, hold the current key, press an empty key',d:'Copy it there'},
 {k:'On the SEQ page, press {{SEQ}} twice quickly',d:'SEQ KEYS: pick without holding {{SEQ}}'}
]},
{t:'DRUMS page',l:[
 {k:'Tap the selected drum\u2019s black key again',d:'Hear it without changing the pattern'},
 {k:'In STEP EDIT, turn {{KNOB 1}} one click past the last step',d:'STEP says ALL: VELO and CHANCE change the drum\u2019s whole row'},
 {k:'Press {{SEL}}',d:'Switch the knobs between SOUND and STEP EDIT'},
 {k:'In STEP EDIT, turn {{KNOB 4}}',d:'NUDGE: play that hit slightly early or late'},
 {k:'Hold {{SEL}} + tap a white key',d:'Accent that step'},
 {k:'Hold {{SEL}} + tap a black key',d:'Mute or unmute that drum'},
 {k:'Hold {{SEL}} + press {{OCT\u2212}} or {{OCT+}}',d:'Move the drum\u2019s steps one earlier or later'},
 {k:'Hold {{SEL}} + press {{OCT\u2212}} and {{OCT+}} together',d:'Unmute every drum'},
 {k:'Hold {{SEL}} + turn {{PRESETS}}',d:'Change the kit'},
 {k:'Hold {{SEL}} + turn {{ALGORITHM}}',d:'Random beat'},
 {k:'Hold {{SEL}} + turn {{SELECT}}',d:'Right: random sound for this drum. Left: for the whole kit'},
 {k:'Hold {{SEL}} + turn {{KNOB 1}} or {{KNOB 2}}',d:'Level of this drum, or of all the drums'},
 {k:'Hold a white step key + turn {{KNOB 1}}\u2013{{KNOB 4}}',d:'P-lock that step'},
 {k:'Hold a white step key + turn {{SELECT}}',d:'Chance for that step'},
 {k:'Hold a white step key + press {{OCT\u2212}}',d:'Clear its locks'},
 {k:'Hold {{SEQ}} + press {{FX}}',d:'Mute the selected drum'},
 {k:'Hold {{SEQ}} + turn {{KNOB 1}} or {{KNOB 2}}',d:'PATCHAIN mode, or CHAIN N'},
 {k:'Hold {{SEQ}} + press {{OCT+}}',d:'Clear the selected drum'},
 {k:'Hold {{SEQ}} + press {{OCT\u2212}} and {{OCT+}}',d:'Clear the pattern'},
 {k:'Pattern longer than 16: press {{OCT\u2212}} and {{OCT+}} together',d:'BAR FOLLOW'}
]},
{t:'BASS lane',l:[
 {k:'Hold {{SEQ}} + press {{EDIT}}, then turn {{ALGORITHM}}',d:'SAW or SQUARE'},
 {k:'Hold {{SEL}} + turn {{ALGORITHM}} right',d:'Random bassline'},
 {k:'Hold {{SEL}} + turn {{KNOB 1}}',d:'Density'},
 {k:'Hold {{SEL}} + turn {{KNOB 2}}',d:'Style'}
]},
{t:'SONG page',l:[
 {k:'Turn {{SELECT}} past the last row',d:'Add a part'},
 {k:'Press {{OCT+}}',d:'Duplicate the row'},
 {k:'Press {{OCT\u2212}}',d:'Delete the row'},
 {k:'Tap one of the eight lowest white keys',d:'Mute that lane in this part'}
]},
{t:'LFO',l:[
 {k:'Hold {{LFO}} + press {{OCT+}}',d:'Add a point to the drawn shape'},
 {k:'Hold {{LFO}} + press {{OCT\u2212}}',d:'Delete the point'}
]},
{t:'GLOBAL',l:[
 {k:'With TEMPO marked, tap the highest white key',d:'Tap tempo. Three taps or more'},
 {k:'On the INIT page, turn a knob right twice',d:'INIT PRESET, BASS, DRUMS or ALL: start that part again from empty'},
 {k:'Hold {{GLO}} + press {{EDIT}} twice',d:'INIT ALL: empties the sound, bass, drums, sequences and song you\u2019re working on'}
]},
{t:'Shrub tree',l:[
 {k:'Turn {{SELECT}}',d:'Left: random sound. Right: mix of six presets'},
 {k:'Then turn {{KNOB 1}}\u2013{{KNOB 4}}',d:'Roll or reshuffle. Turn back to undo'},
 {k:'Turn {{PRESETS}}',d:'Keys play SYNTH, BASS or DRUMS'},
 {k:'Turn {{ALGORITHM}}',d:'Loop length'},
 {k:'Hold {{SEQ}} + press a key',d:'Pick a sequence or drum pattern'}
]},
{t:'Performance Mode',l:[
 {k:'Hold {{GLO}} + press {{FX}}',d:'Open it from any page. {{GLO}} leaves'},
 {k:'Hold white keys 1\u20134, 5\u20138 or 9\u201312',d:'Repeat the synth, the drums or the bass: 1/4, 1/8, 1/16, 1/32'},
 {k:'Hold white keys 13\u201316',d:'\u22122, \u22121, +1 or +2 octaves, except the drums'},
 {k:'Hold black keys 1 and 2',d:'Bend the pitch down or up an octave'},
 {k:'Hold black key 3',d:'Riser over 8 bars'},
 {k:'Hold black keys 4\u201311',d:'Repeat the whole track: 1 bar, 1/2, 1/4, 1/8, 1/16, 1/32, 1/64, 1/128'},
 {k:'Hold {{OCT+}} + press black keys 6\u20138 or 9\u201311',d:'Jump back, or forward, by up to a bar'},
 {k:'Hold {{FX}} + press one of the 8 lowest keys',d:'Mute or unmute lane 1\u20138'},
 {k:'Hold {{FX}} + press one of the 12 highest keys',d:'Mute or unmute a drum'},
 {k:'Tap {{FX}}',d:'Leave the keys on mutes, or go back'},
 {k:'Press {{SEQ}} and {{FX}} together',d:'Repeat single lanes: each four white keys are lanes 1\u20134, black keys are lanes 5\u20137. {{SEQ}} or {{FX}} goes back'},
 {k:'Hold {{HOME}}',d:'Pitch dives an octave on every beat'},
 {k:'Hold {{SAVE}}',d:'Pitch sinks two octaves over 8 bars'},
 {k:'Hold {{ARP}}',d:'Tape stop on beat 4'},
 {k:'Hold {{SEL}}',d:'Gets quieter through each beat'},
 {k:'Hold {{ENV}} or {{LFO}}',d:'Repeat the whole track every three steps, or three times per beat. With a repeat key held, changes that repeat'},
 {k:'Hold {{EDIT}}',d:'Three steps per beat instead of four'},
 {k:'Hold {{OCT\u2212}}',d:'1/8 stutter'},
 {k:'Tap {{OCT+}} by itself',d:'Cancel every effect'},
 {k:'Press {{OCT\u2212}} and {{OCT+}} together',d:'Latch the effects'},
 {k:'Turn {{KNOB 1}}\u2013{{KNOB 4}}',d:'MACRO 1\u20134'},
 {k:'Turn {{PRESETS}}',d:'Change the sound without leaving'},
 {k:'Hold {{SEQ}} + press a key',d:'Pick a sequence or drum pattern'},
 {k:'Press {{REC}}',d:'Record your effects into the PERF lane. {{ALGORITHM}} sets its length'},
 {k:'Hold {{SEQ}} + press {{OCT\u2212}} or {{OCT+}}',d:'Clear the PERF lane'}
]},
{t:'While turning the FM-1 on',l:[
 {k:'Hold {{HOME}}',d:'Child lock on or off'},
 {k:'Hold {{OCT\u2212}} and {{OCT+}}',d:'USB recovery'}
]},
{t:'Web editor',l:[
 {k:'{{space bar}}',d:'Play and stop'},
 {k:'{{Ctrl}} + {{Z}} ({{\u2318}} + {{Z}} on a Mac)',d:'Undo. Add {{Shift}} to redo'},
 {k:'Click {{REC}} while stopped',d:'Counts in one bar, then records. During the count, {{PLAY}} starts right away and {{REC}} cancels'},
 {k:'Double-click a knob',d:'Type a value'},
 {k:'{{Alt}} + double-click a knob',d:'Reset it'},
 {k:'{{Alt}} + drag a knob with a ring',d:'Change how far it\u2019s moved'},
 {k:'Drag on the filter graph',d:'CUTOFF left and right, RES up and down. {{Shift}} for small moves, double-click to reset'},
 {k:'Click the wave picture',d:'Flat or 3D. Drag to turn it, double-click to reset'},
 {k:'Right-click a drum step',d:'Volume, chance, NUDGE, or a different sound for that step'},
 {k:'Click a drum step, then {{1}}\u2013{{9}}',d:'Repeat it every 1\u20139 steps'},
 {k:'{{Shift}} + click or drag drum steps',d:'Accents'},
 {k:'Click a drum\u2019s name, then {{\u2190}} or {{\u2192}}',d:'Move its steps. Add {{Shift}} for all twelve drums'},
 {k:'{{Shift}} + {{N}} on a notes lane',d:'Switch between NOTES and POLY'},
 {k:'Click {{KEYS}}',d:'Show or hide the piano'},
 {k:'Click a note, then {{\u2191}} or {{\u2193}}',d:'Move it. Add {{Shift}} for an octave'},
 {k:'{{Alt}} + drag a LIBRARY slot',d:'Copy the sound'}
]}
];
