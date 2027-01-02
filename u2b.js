(window.UNITS=window.UNITS||[]).push({
id:'u2b', title:'Make your own sound', blurb:'Oscillators, filter, LFO, effects, envelopes, random sounds', color:'r',
lessons:[
{id:'l17', title:'Build a sound from scratch', icon:'✦', xp:120, steps:[
 {k:'learn', title:'The whole chain in ten minutes', hl:['edit','lfo','fx'],
  text:['A synth sound is built in a chain: **oscillators** make the raw tone, the **filter** shapes brightness, **envelopes** shape how it changes over a note, **LFOs** add movement, and the **FX rack** adds space and texture.',
        'Do this walkthrough once without worrying why each knob does what it does. The next lesson explains envelopes and the filter, and the deep dive later covers each link in turn.']},
 {k:'do', text:'Turn {{PRESETS}} to any sound called INIT (they start at 101). Hold a note and latch it ({{OCT\u2212}} + {{OCT+}}).', hl:['presets','octm','octp'], expect:'A plain tone sustains while your hands are free.'},
 {k:'do', text:'Press {{EDIT}} (OSC A). Turn {{ALGORITHM}} to audition wavetables, then {{KNOB 1}} (WT POS) to move through the one you picked. {{KNOB 2}} picks a warp mode and {{KNOB 3}} sets how much it bends the tone.', hl:['edit','algorithm','k1','k2','k3'], screen:{h:'OSC A', sub:'EDIT, part 1', labels:['WT POS','WARP','AMOUNT','LEVEL']}, expect:'The tone changes character as you move through the table.',
  sc:[{k:'Turn {{ALGORITHM}} one click, then press {{SEL}}',d:'Shows all the wavetables as a list'}]},
 {k:'do', text:'Press {{EDIT}} again for OSC B. Turn its LEVEL ({{KNOB 4}}) up and choose a different wavetable for B.', hl:['edit','k4'], expect:'Two oscillators blend into something new.'},
 {k:'do', text:'Press {{EDIT}} until the header reads FILTER. Turn {{ALGORITHM}} to a low-pass type, then turn {{KNOB 1}} (CUTOFF) down.', hl:['edit','algorithm','k1'], expect:'The sound goes dark and muffled. This is the starting point for most basses and pads.'},
 {k:'do', text:'Press {{LFO}} until the screen says LFO 1. {{KNOB 1}} is RATE, {{KNOB 3}} is DEST (what it moves), {{KNOB 4}} is AMOUNT. Turn {{KNOB 3}} until DEST says CUTOFF and raise AMOUNT. Then press {{HOME}}.', hl:['lfo','k1','k3','k4','home'], screen:{h:'LFO 1', sub:'page 1', labels:['RATE','SKEW','DEST','AMOUNT']}, expect:'The cutoff rises and falls by itself. On HOME a blue line and dot show the LFO moving it.',
  sc:[{k:'Turn {{KNOB 3}} one click, then press {{SEL}}',d:'Shows everything DEST can move as a list'}]},
 {k:'do', text:'Press {{FX}} until the screen says FX RACK. DISTORTION is already loaded in slot 1, but it\u2019s OFF. With SLOT on 1, turn {{KNOB 4}} right until OFF changes to TUBE.', hl:['fx','k1','k4'], screen:{h:'FX RACK', sub:'seven slots', labels:['SLOT','EFFECT','MOVE','MODE']}, expect:'The tone picks up some grit. INIT comes with five effects loaded and switched off, ready to use.'},
 {k:'do', text:'Press {{LFO}} until the screen says LFO 2. Turn {{KNOB 3}} until DEST says DIST DRIVE, then raise AMOUNT with {{KNOB 4}}.', hl:['lfo','k3','k4'], screen:{h:'LFO 2', sub:'page 1', labels:['RATE','SKEW','DEST','AMOUNT']}, expect:'The grit pulses at its own speed, different from the filter movement.'},
 {k:'do', text:'Press {{SAVE}} and save it to slot 102.', hl:['save'], expect:'SAVED.'},
 {k:'quiz', q:'Which part of the chain decides how bright or dark the sound is?', opts:['The oscillator\u2019s WT POS only','The filter\u2019s CUTOFF','The FX rack','The envelope\u2019s RELEASE'], a:1, why:'CUTOFF on the filter. Low-pass removes the highs above it.'}
],
recap:['EDIT: OSC A, OSC B, filter','LFO: KNOB 1 rate, KNOB 3 destination, KNOB 4 amount','FX rack, then SAVE']},

{id:'l18', title:'Envelopes and filter', icon:'⌒', xp:110, steps:[
 {k:'learn', title:'Shape over time', hl:['env'], screen:{h:'ENV 1', sub:'page 1', labels:['ATTACK','DECAY','SUSTAIN','RELEASE']},
  text:['An **envelope** is a shape that plays out every time you press a key. **ATTACK**: how long it takes to rise. **DECAY**: how long it takes to fall to the **SUSTAIN** level, which holds while the key is down. **RELEASE**: how long it fades after you let go. **HOLD** keeps it at the top for a moment before decaying.',
        '**ENV 1** shapes each note\u2019s volume. **ENV 2** can open and close the filter. **ENV 3** is a spare for later.']},
 {k:'do', text:'Turn {{PRESETS}} to any sound called INIT (they start at 101). Press {{ENV}} until the screen says ENV 1. Turn {{KNOB 1}} (ATTACK) and {{KNOB 4}} (RELEASE) right to about 1 second each. Hold a key for a few seconds, then let go.', hl:['env','k1','k4'], screen:{h:'ENV 1', sub:'page 1', labels:['ATTACK','DECAY','SUSTAIN','RELEASE']},
  expect:'The note swells in slowly and lingers after you let go: a pad.'},
 {k:'do', text:'Now the opposite. Turn {{KNOB 1}} (ATTACK), {{KNOB 3}} (SUSTAIN) and {{KNOB 4}} (RELEASE) all the way left. Play a few notes while you turn {{KNOB 2}} (DECAY) left until they sound short.', hl:['k1','k2','k3','k4'], screen:{h:'ENV 1', sub:'page 1', labels:['ATTACK','DECAY','SUSTAIN','RELEASE']},
  expect:'A pluck that dies away by itself, even if you keep holding the key.'},
 {k:'quiz', q:'Which envelope stage is the level that holds while you keep the key down?', opts:['Attack','Decay','Sustain','Release'], a:2, why:'SUSTAIN is a level, not a time.'},
 {k:'learn', title:'The filter', hl:['edit','algorithm','select'], screen:{h:'FILTER', sub:'page 1', labels:['CUTOFF','RES','DRIVE','MIX']},
  text:['A filter removes part of the sound. **Low-pass**, the most common type, removes the highs above the cutoff. There are **76 types**, chosen with {{ALGORITHM}}. All your notes share one filter, so a chord is filtered together.',
        'Page 1 has CUTOFF and RES, which you know from HOME, plus DRIVE for grit. Page 2 has **ENV 2**: how far that envelope opens the filter on each note. Page 3 picks which sources go through it: A, B, N (noise) and S (sub).']},
 {k:'do', text:'Keep your pluck. Press {{EDIT}} until the screen says FILTER and turn {{KNOB 1}} (CUTOFF) down until it\u2019s dull. Turn {{SELECT}} to page 2 and turn {{KNOB 3}} (ENV 2) right to about 50%.', hl:['edit','k1','select','k3'], screen:{h:'FILTER', sub:'page 2', labels:['FAT','KEY TRK','ENV 2','STEREO']},
  expect:'Every note now starts brighter, because ENV 2 opens the filter when you press a key.'},
 {k:'do', text:'Press {{ENV}} until the screen says ENV 2. Turn {{KNOB 3}} (SUSTAIN) all the way left, then play while you turn {{KNOB 2}} (DECAY) left.', hl:['env','k3','k2'], screen:{h:'ENV 2', sub:'page 1', labels:['ATTACK','DECAY','SUSTAIN','RELEASE']},
  expect:'Each note starts bright and quickly turns dark. That\u2019s the snap in many plucks and basses.'},
 {k:'do', text:'Try other filters. Turn {{PRESETS}} to another INIT sound (if a red bar appears, stop, then turn again). Latch a note and press {{EDIT}} until FILTER. Turn {{ALGORITHM}} one click at a time, and after each click sweep {{KNOB 1}} (CUTOFF).', hl:['presets','edit','algorithm','k1'], screen:{h:'FILTER', sub:'page 1', labels:['CUTOFF','RES','DRIVE','MIX']},
  expect:'Some types barely change the sound, some transform it. Turn {{KNOB 3}} (DRIVE) up on one you like to add grit.',
  sc:[{k:'Turn {{ALGORITHM}} one click, then press {{SEL}}',d:'Shows all the filter types as a list'}]},
 {k:'quiz', q:'Where do you choose which oscillators go through the filter?', opts:['Page 1, CUTOFF','Page 2, FAT','Page 3, A / B / N / S','ENV 3'], a:2, why:'A, B, N and S stand for oscillator A, B, noise and sub.'}
],
recap:['ADSR; ENV 1 volume, ENV 2 filter','Filter: 76 types, CUTOFF/RES/DRIVE/MIX','One filter shared by all voices']},

{id:'l34', title:'Let the FM-1 make sounds', icon:'\u2660\uFE0E', xp:70, steps:[
 {k:'learn', title:'The shrub tree', hl:['glo','select'],
  text:['You\u2019ve built a sound by hand. SHRUB can also invent them for you, which is great when you\u2019re stuck or just want to play.',
        'It does this from a hidden page with a little tree on it. Every new sound grows a new tree.']},
 {k:'do', text:'Hold {{GLO}} for about a second and let go when the tree appears. Turn {{SELECT}} one click to the **left** and play a few keys. Do that five or six times.', hl:['glo','select','keys'], expect:'The screen says RANDOM and you get a brand new sound every time. They always play in tune.',
  sc:[{k:'After a random sound, turn {{KNOB 1}}, 2, 3 or 4',d:'Rolls another one. Turn back to return to the last.'}]},
 {k:'do', text:'Now turn {{SELECT}} one click to the **right** and play. Then turn {{KNOB 1}} to {{KNOB 4}}, one at a time, playing after each.', hl:['select','k1','k2','k3','k4'], expect:'The screen says HYBRID: one sound mixed from six presets. Each knob swaps some of its parts: the oscillators, the filter, the envelope and LFOs, or the effects.',
  tip:'These are parts you already know from building a sound, so listen for which one changed. If you liked the last mix better, turn that knob back.'},
 {k:'do', text:'When you find one you like, press {{SAVE}}, pick an empty slot from 101 up, and press {{SAVE}} again.', hl:['save'], expect:'The sound is yours to keep. It comes with a made-up name, which you can change before the second press.'},
 {k:'tap', q:'Tap the button you hold for a second to open the shrub tree.', ans:['glo'], why:'GLO. A quick press opens its normal screens, and a long press opens the tree.'},
 {k:'quiz', q:'The tree is on the screen. Which way do you turn SELECT for a mix of existing presets?', opts:['Right','Left','Either way','You press it'], a:0, why:'Right gives a hybrid of six presets. Left gives a completely random sound.'}
],
recap:['Hold GLO 1 s = shrub tree','SELECT left = random sound, right = mix of six presets','KNOB 1\u20134 swap parts; turn back to undo','SAVE keeps it']}
]});
