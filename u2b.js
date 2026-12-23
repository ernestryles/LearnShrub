(window.UNITS=window.UNITS||[]).push({
id:'u2b', title:'Make your own sound', blurb:'Oscillators, filter, LFO, effects, envelopes', color:'r',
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
 {k:'do', text:'Press {{LFO}}. {{KNOB 1}} is RATE, {{KNOB 3}} is DEST (what it moves), {{KNOB 4}} is AMOUNT. Set DEST to the filter cutoff and raise AMOUNT. Then press {{HOME}}.', hl:['lfo','k1','k3','k4','home'], screen:{h:'LFO 1', sub:'page 1', labels:['RATE','SKEW','DEST','AMOUNT']}, expect:'The cutoff rises and falls by itself. On HOME a blue line and dot show the LFO moving it.',
  sc:[{k:'Turn {{KNOB 3}} one click, then press {{SEL}}',d:'Shows everything DEST can move as a list'}]},
 {k:'do', text:'Press {{FX}} until the screen says FX RACK. DISTORTION is already loaded in slot 1, but it\u2019s OFF. With SLOT on 1, turn {{KNOB 4}} right until OFF changes to TUBE.', hl:['fx','k1','k4'], screen:{h:'FX RACK', sub:'seven slots', labels:['SLOT','EFFECT','MOVE','MODE']}, expect:'The tone picks up some grit. INIT comes with five effects loaded and switched off, ready to use.'},
 {k:'do', text:'Press {{LFO}} until the screen says LFO 2. Turn {{KNOB 3}} until DEST says DIST DRIVE, then raise AMOUNT with {{KNOB 4}}.', hl:['lfo','k3','k4'], screen:{h:'LFO 2', sub:'page 1', labels:['RATE','SKEW','DEST','AMOUNT']}, expect:'The grit pulses at its own speed, different from the filter movement.'},
 {k:'do', text:'Press {{SAVE}} and save it to slot 102.', hl:['save'], expect:'SAVED.'},
 {k:'quiz', q:'Which part of the chain decides how bright or dark the sound is?', opts:['The oscillator\u2019s WT POS only','The filter\u2019s CUTOFF','The FX rack','The envelope\u2019s RELEASE'], a:1, why:'CUTOFF on the filter. Low-pass removes the highs above it.'}
],
recap:['EDIT: OSC A, OSC B, filter','LFO: K1 rate, K3 destination, K4 amount','FX rack, then SAVE']},

{id:'l18', title:'Envelopes and filter', icon:'⌒', xp:110, steps:[
 {k:'learn', title:'Shape over time', hl:['env'], screen:{h:'ENV 1', sub:'page 1', labels:['ATTACK','DECAY','SUSTAIN','RELEASE']},
  text:['An **envelope** is a shape that plays out every time you press a key. **ATTACK**: how long it takes to rise. **DECAY**: how long it takes to fall to the **SUSTAIN** level, which holds while the key is down. **RELEASE**: how long it fades after you let go. **HOLD** keeps it at the top for a moment before decaying.',
        '**ENV 1** shapes each note\u2019s volume. **ENV 2** can open and close the filter. **ENV 3** is spare, for routing in the matrix.']},
 {k:'do', text:'Press {{ENV}}. Set ENV 1 to zero attack, short decay and zero sustain.', hl:['env','k1','k2','k3'], expect:'A pluck that dies away quickly.'},
 {k:'do', text:'Now a slow attack and a long release.', hl:['k1','k4'], expect:'A pad that swells in and lingers.'},
 {k:'quiz', q:'Which envelope stage is the level that holds while you keep the key down?', opts:['Attack','Decay','Sustain','Release'], a:2, why:'SUSTAIN is a level, not a time.'},
 {k:'learn', title:'The filter', hl:['edit'], screen:{h:'FILTER', sub:'page 1', labels:['CUTOFF','RES','DRIVE','MIX']},
  text:['A filter removes part of the sound. **Low-pass**, the most common type, removes the highs above the cutoff. There are **76 types**, chosen with {{ALGORITHM}}.',
        'Page 1: CUTOFF, RES, DRIVE (grit), MIX (filtered against dry). Page 2: FAT, KEY TRK (higher notes open the filter more), ENV 2 (how much ENV 2 moves the cutoff), STEREO. Page 3: A, B, N, S choose which sources go through it. There is one filter for every voice, so a chord is filtered together.']},
 {k:'do', text:'Pluck again: lower CUTOFF, raise ENV 2 on filter page 2 and give ENV 2 a short decay.', hl:['edit','select','env'], expect:'Each note starts bright and quickly turns dark, the snap in many plucks and basses.'},
 {k:'do', text:'Latch a note and step through filter types with {{ALGORITHM}}, sweeping CUTOFF on each. Add DRIVE and FAT.', hl:['algorithm','k1','k3'], expect:'Some types barely change, some transform the sound. DRIVE adds grit, FAT adds weight.',
  sc:[{k:'Turn {{ALGORITHM}} one click, then press {{SEL}}',d:'Shows all the filter types as a list'}]},
 {k:'quiz', q:'Where do you choose which oscillators go through the filter?', opts:['Page 1, CUTOFF','Page 2, FAT','Page 3, A / B / N / S','ENV 3'], a:2, why:'A, B, N and S stand for oscillator A, B, noise and sub.'}
],
recap:['ADSR; ENV 1 volume, ENV 2 filter','Filter: 76 types, CUTOFF/RES/DRIVE/MIX','One filter shared by all voices']}
]});
