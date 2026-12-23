(window.UNITS=window.UNITS||[]).push({
id:'u3', title:'Record', blurb:'Loops, editing, step entry', color:'o',
lessons:[
{id:'l8', title:'Record a loop', icon:'●', xp:90, steps:[
 {k:'learn', title:'The motion sequencer', hl:['seq'], screen:{h:'SEQ 1', sub:'LANE 1 · 1 BAR · STOPPED', labels:['POINT','VALUE','TIME','TEMPO']},
  text:['The sequencer records what you play and loops it. It is a **motion sequencer**: it records knob movements too, so a filter sweep you perform once repeats on every loop.',
        'Recordings live in **lanes**. A sequence has up to **eight lanes**, all looping together like tracks in a song. Each lane has its own length and a type: NOTES (one note at a time), POLY (chords) or BASS (the 303 voice).']},
 {k:'do', text:'Load an INIT slot (101\u2013128). Press {{SEQ}}. The screen shows SEQ 1, LANE 1, 1 BAR, STOPPED.', hl:['seq'],
  expect:'The big grid is lane 1. Lanes 2\u20138 are the thin rows underneath.'},
 {k:'tap', q:'Tap the button that starts recording.', ans:['rec'], why:'REC. PLAY starts and stops the loop.'},
 {k:'do', text:'Press {{PLAY}}, then {{REC}}. Recording starts at the next bar. Play a simple four-note riff.', hl:['play','rec','keys'],
  expect:'When the bar loops, you hear your riff played back by itself.'},
 {k:'quiz', q:'The sequencer is stopped and you press REC. What happens first?', opts:['It records immediately','A four-click count-in (IN 4 to IN 1), then recording','Nothing until you press PLAY','It clears the lane'], a:1, why:'From a stop you get a four-click count-in. While playing, recording starts at the next bar.'},
 {k:'do', text:'Press {{HOME}} so the knobs are CUTOFF, RES, A POS and B POS. Press {{REC}} while the riff loops and slowly turn {{KNOB 1}} (CUTOFF) from low to high. Press {{REC}} again to stop.', hl:['home','k1','rec'],
  expect:'The sweep repeats by itself every loop. That is the motion part of a motion sequencer.'},
 {k:'order', q:'Put the steps for recording a loop in order.', items:['Load an INIT slot','Press SEQ','Press PLAY','Press REC','Play your riff'], why:'REC while playing starts at the next bar, so the loop is already running when you begin.'},
 {k:'learn', title:'Lane length', hl:['algorithm','select'],
  text:['{{SELECT}} on the SEQ page picks the lane you are looking at and recording into. {{ALGORITHM}} halves or doubles its length (1 to 128 bars). Hold {{SEQ}} while turning {{ALGORITHM}} to change it one 1/16 step at a time.']}
],
recap:['SEQ, PLAY, REC; count-in from stop, next bar while playing','Knob moves are recorded too','SELECT = lane, ALGORITHM = lane length']},

{id:'l9', title:'Fix and clear', icon:'✎', xp:80, steps:[
 {k:'learn', title:'Edit one note, not the whole take', hl:['seq'], screen:{h:'SEQ 1', sub:'LANE 1 · edit view', labels:['POINT','VALUE','TIME','LENGTH']},
  text:['Press {{SEQ}} again on a lane that has notes and you see its recorded points. **K1 POINT** steps through them. **K2 VALUE** changes the selected note. **K3 TIME** moves it. **K4 LENGTH** changes how long it holds.',
        'This is how you fix one wrong note without re-recording.']},
 {k:'tap', q:'Which knob moves the selected note in time?', ans:['k3'], why:'K3 TIME. K1 selects the point, K2 changes its value, K4 changes its length.'},
 {k:'do', text:'On the lane you recorded, press {{SEQ}} again. Turn {{KNOB 1}} to step through the points and {{KNOB 2}} to change one note.', hl:['seq','k1','k2'],
  expect:'You hear the changed note on the next loop.'},
 {k:'learn', title:'Deleting', hl:['seq','octm','octp'],
  text:['Hold {{SEQ}} and press:','**OCT\u2212** to delete the point on screen. **OCT+** to clear the whole lane. **Both** to clear every lane. The screen then asks CLEAR ALL? KEEP HOLDING, so let go if you change your mind.']},
 {k:'quiz', q:'You want to wipe lane 3 only and keep everything else. What do you do?', opts:['Hold SEQ + OCT\u2212','Hold SEQ + OCT+','Hold SEQ + OCT\u2212 + OCT+','Press REC twice'], a:1, why:'SEQ + OCT+ clears the lane you are on. Both buttons clear every lane.'},
 {k:'do', text:'Hold {{SEQ}} and press {{OCT+}} to clear your lane. Record again.', hl:['seq','octp'],
  expect:'The lane is empty again and ready for a new take. Repeat until starting and stopping a recording feels easy.'},
 {k:'learn', title:'Recording chords', hl:['seq','env'],
  text:['Chord mode itself is not recorded, but every note of the chord is. A **NOTES** lane plays one note at a time (the last note at a step wins), so chords need a **POLY** lane. In a POLY lane each note keeps its own length and velocity, and up to eight can sound together.',
        'Select a lane and hold {{SEQ}} + {{ENV}} to switch it between NOTES and POLY. Then record as usual: play the keys, use chord mode or send MIDI.']},
 {k:'quiz', q:'You want to record chords. Which lane type do you set first?', opts:['POLY','NOTES','BASS','They are all the same'], a:0, why:'A POLY lane holds whole chords. A NOTES lane plays one note at a time.'}
],
recap:['SEQ again = edit view: K1 point, K2 value, K3 time, K4 length','Hold SEQ + OCT\u2212 / OCT+ / both = delete point / clear lane / clear all','SEQ + ENV toggles NOTES and POLY']},

{id:'l10', title:'Step entry', icon:'▤', xp:90, steps:[
 {k:'learn', title:'Place notes one at a time', hl:['seq','rec'], screen:{h:'STEP', sub:'step entry', labels:['CURSOR','STEP','GATE','TEMPO']},
  text:['Step entry places notes on the grid with the sequencer **stopped**, so there is no pressure to play in time. It is the easiest way to write precise basslines and rhythms.',
        'A step is one slot on the grid. At 1/16, sixteen steps make one bar.']},
 {k:'do', text:'Set the lane to 1 bar. Stop the sequencer. Hold {{SEQ}} and press {{REC}}.', hl:['seq','rec'],
  expect:'REC blinks and the screen shows STEP.'},
 {k:'do', text:'Press a key to place a note. Turn {{KNOB 1}} (CURSOR) to skip a step or two, then place another.', hl:['keys','k1'],
  expect:'The cursor moves to the next step when you let go. Moving forward leaves a rest, which is silence. Rests are where the groove comes from.'},
 {k:'quiz', q:'How do you leave a gap (a rest) in step entry?', opts:['Press REC','Move the cursor forward with K1 CURSOR','Press OCT\u2212','Turn K2'], a:1, why:'CURSOR moves without placing a note. Moving back lets you redo a step.'},
 {k:'learn', title:'Step size and gate', hl:['k2','k3','k4'],
  text:['**K2 STEP** is the size of each step, from 1/32 up to a whole bar. **K3 GATE** is how long each note holds, 10\u2013100%: short is plucky and bouncy, long is smooth and joined up. **K4 TEMPO** is song speed.',
        'Press REC, PLAY or leave the page to finish.']},
 {k:'do', text:'Place a few notes with GATE low, then a few with GATE high. Press {{PLAY}}.', hl:['k3','play'],
  expect:'Short notes bounce, long notes slide into each other.'},
 {k:'learn', title:'Swing, transpose, mute', hl:['seq','k1','sel','fx'],
  text:['Hold {{SEQ}} + {{KNOB 1}}: **SWING**, 50\u201375%. At 50% the timing is straight; higher pushes every other step later for a shuffle.',
        'Hold {{SEQ}} and press {{SEL}} to **transpose**. The screen says TRANSPOSE SEQ and the keys stop playing notes: each key moves the sequence up or down by its distance from the middle F, and the middle F puts it back. It takes hold at each lane\u2019s next note, so you can play a chord progression under a running pattern with one finger. Turn {{ALGORITHM}} to commit the change into the notes.',
        'Hold {{SEQ}} + {{FX}} to **mute** a lane. Nothing is deleted.']},
 {k:'quiz', q:'Which combination mutes the selected lane without deleting it?', opts:['SEQ + OCT\u2212','SEQ + FX','SEQ + ARP','SEQ + GLO'], a:1, why:'SEQ + FX mutes or unmutes. Muting is how you build up and break down a track.'},
 {k:'learn', title:'Slides between notes', hl:['glo'],
  text:['For bassline slides press {{GLO}} until the screen says VOICING. Turn **MONO** on, **LEGATO** on, raise **GLIDE** and switch **ALWAYS** on. Overlapping notes now slide into each other. Set GLIDE to zero to switch it off.']}
],
recap:['Hold SEQ + REC (stopped) = step entry','K1 CURSOR, K2 STEP, K3 GATE, K4 TEMPO','SEQ + K1 swing, SEQ + FX mute, SEQ + SEL transpose (ALGORITHM commits)']}
]});
