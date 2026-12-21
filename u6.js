(window.UNITS=window.UNITS||[]).push({
id:'u6', title:'Sound design', blurb:'Build your own sounds. Take this when you are ready.', color:'r', later:true,
lessons:[
{id:'l17', title:'Build a sound from scratch', icon:'✦', xp:120, steps:[
 {k:'learn', title:'The whole chain in ten minutes', hl:['edit','lfo','fx'],
  text:['A synth sound is built in a chain: **oscillators** make the raw tone, the **filter** shapes brightness, **envelopes** shape how it changes over a note, **LFOs** add movement, and the **FX rack** adds space and texture.',
        'Do this walkthrough once without worrying why each knob does what it does. The next lessons explain each link.']},
 {k:'do', text:'Load INIT slot 101 and latch a note ({{OCT\u2212}} + {{OCT+}}).', hl:['octm','octp'], expect:'A plain tone sustains while your hands are free.'},
 {k:'do', text:'Press {{EDIT}} (OSC A). Turn {{ALGORITHM}} to audition wavetables, then {{KNOB 1}} (WT POS) to move through the one you picked. {{KNOB 2}} picks a warp mode and {{KNOB 3}} sets how much it bends the tone.', hl:['edit','algorithm','k1','k2','k3'], screen:{h:'OSC A', sub:'EDIT, part 1', labels:['WT POS','WARP','AMOUNT','LEVEL']}, expect:'The tone changes character as you move through the table.'},
 {k:'do', text:'Press {{EDIT}} again for OSC B. Turn its LEVEL ({{KNOB 4}}) up and choose a different wavetable for B.', hl:['edit','k4'], expect:'Two oscillators blend into something new.'},
 {k:'do', text:'Press {{EDIT}} until the header reads FILTER. Turn {{ALGORITHM}} to a low-pass type, then turn {{KNOB 1}} (CUTOFF) down.', hl:['edit','algorithm','k1'], expect:'The sound goes dark and muffled. This is the starting point for most basses and pads.'},
 {k:'do', text:'Press {{LFO}}. {{KNOB 1}} is RATE, {{KNOB 3}} is DEST (what it moves), {{KNOB 4}} is AMOUNT. Set DEST to the filter cutoff and raise AMOUNT. Then press {{HOME}}.', hl:['lfo','k1','k3','k4','home'], screen:{h:'LFO 1', sub:'page 1', labels:['RATE','SKEW','DEST','AMOUNT']}, expect:'The cutoff rises and falls by itself. On HOME a blue line and dot show the LFO moving it.'},
 {k:'do', text:'Press {{FX}} and add DISTORTION in slot 1. Then press {{LFO}} again to reach LFO 2 and send it to the distortion level.', hl:['fx','lfo'], expect:'The grit pulses at its own speed, different from the filter movement.'},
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
 {k:'do', text:'Latch a note and step through filter types with {{ALGORITHM}}, sweeping CUTOFF on each. Add DRIVE and FAT.', hl:['algorithm','k1','k3'], expect:'Some types barely change, some transform the sound. DRIVE adds grit, FAT adds weight.'},
 {k:'quiz', q:'Where do you choose which oscillators go through the filter?', opts:['Page 1, CUTOFF','Page 2, FAT','Page 3, A / B / N / S','ENV 3'], a:2, why:'A, B, N and S stand for oscillator A, B, noise and sub.'}
],
recap:['ADSR; ENV 1 volume, ENV 2 filter','Filter: 76 types, CUTOFF/RES/DRIVE/MIX','One filter shared by all voices']},

{id:'l19', title:'Oscillators', icon:'∿', xp:100, steps:[
 {k:'learn', title:'Wavetables', hl:['edit'], screen:{h:'OSC A', sub:'page 1', labels:['WT POS','WARP','AMOUNT','LEVEL']},
  text:['Oscillators make the raw tone. SHRUB\u2019s are **wavetable** oscillators: each plays one of **72 wavetables** (or ADDITIVE), a set of related waveforms in a row. **WT POS** moves through them. **Warp modes** bend the waveform further.',
        'Page 2: VOICES (copies stacked together), DETUNE (spreads them out of tune for a wide sound), BLEND, WIDTH. Page 3: OCT, SEMI, FINE, RANGE. Page 4: PAN, PHASE, RAND.']},
 {k:'do', text:'On OSC A audition wavetables with {{ALGORITHM}} and sweep {{KNOB 1}} (WT POS).', hl:['edit','algorithm','k1'], expect:'The character changes as you move.'},
 {k:'do', text:'Press {{SELECT}} to page 2. Raise VOICES and DETUNE.', hl:['select','k1','k2'], expect:'One thin tone becomes a wide, shimmering one.'},
 {k:'do', text:'Press {{EDIT}} for OSC B. Bring it in an octave lower (page 3, OCT).', hl:['edit','select'], expect:'More body, like a second oscillator doubling underneath.'},
 {k:'do', text:'Press {{EDIT}} until SUB/NOISE. Add some SUB and a touch of NOISE.', hl:['edit'], expect:'SUB adds weight underneath. NOISE adds hiss in seven colors, useful for breath and texture.'},
 {k:'quiz', q:'You want one oscillator to sound wide and thick. What do you raise?', opts:['LEVEL','VOICES and DETUNE','RES','GATE'], a:1, why:'VOICES stacks copies; DETUNE spreads them out of tune.'}
],
recap:['72 wavetables; WT POS, WARP, AMOUNT, LEVEL','VOICES + DETUNE = wide','SUB for weight, NOISE for texture']},

{id:'l20', title:'Modulation', icon:'≈', xp:110, steps:[
 {k:'learn', title:'One thing moves another', hl:['lfo'], screen:{h:'LFO 1', sub:'page 1', labels:['RATE','SKEW','DEST','AMOUNT']},
  text:['**Modulation** means one thing automatically moving another. An **LFO** is a slow repeating wave that can move any setting, for example making the filter wobble. **CHAOS** is a slow, never-repeating wander. The **MATRIX** is a list of 16 connections, each saying this source moves that setting by this much.',
        'Press {{LFO}} for LFO 1 and again for LFO 2, 3 and 4. Page 1: RATE, SKEW, DEST, AMOUNT. Page 2: BPM (sync to tempo), MODE, PHASE, BIPOLAR. Page 5 is DRAW, your own shape: hold {{LFO}} + {{OCT+}} to add a point, {{LFO}} + {{OCT\u2212}} to delete one.']},
 {k:'do', text:'Send LFO 1 to cutoff and sync it to 1/4 on page 2.', hl:['lfo','select','k1','k3'], expect:'The sound wobbles four times a bar.'},
 {k:'do', text:'Switch MODE to ENVELOPE.', hl:['lfo','select'], expect:'It moves once per note instead. FREE runs continuously, RETRIG restarts on each note.'},
 {k:'do', text:'In the matrix route CHAOS 1 to WT POS at a small amount.', hl:['lfo'], expect:'Slow, organic drift.'},
 {k:'quiz', q:'An LFO MODE that restarts the wave at every new note is...', opts:['FREE','RETRIG','ENVELOPE','BIPOLAR'], a:1, why:'RETRIG restarts on each note; FREE runs continuously; ENVELOPE plays once per note.'}
],
recap:['LFO: RATE, SKEW, DEST, AMOUNT; modes FREE, RETRIG, ENVELOPE','CHAOS = never-repeating wander','MATRIX = 16 connections']},

{id:'l21', title:'Effects and voicing', icon:'❖', xp:100, steps:[
 {k:'learn', title:'The FX rack', hl:['fx'], screen:{h:'FX RACK', sub:'page 1', labels:['SLOT','MODULE','MOVE','ON']},
  text:['Effects process the sound after the synth. There are **seven slots**, and the sound passes through them in order, so swapping two slots changes the result.',
        'Modules: HYPER/DIM, DISTORTION, FLANGER, PHASER, CHORUS, DELAY, COMPRESSOR, REVERB, EQ, FX FILTER, PUMP (rhythmic ducking), AUX INPUT, BUS MERGE.']},
 {k:'do', text:'Press {{FX}}. Add CHORUS, then DELAY, then REVERB. Then swap DELAY and REVERB with MOVE ({{KNOB 3}}).', hl:['fx','k1','k2','k3'], expect:'Echoes of a reverb sound washier than reverb on echoes.'},
 {k:'quiz', q:'DISTORTION is in slot 1, followed by DELAY. What gets distorted?', opts:['Only the dry sound; the echoes stay clean','Everything, echoes included','Only the delay','Nothing'], a:0, why:'Effects pass in order. Distortion first distorts only the dry sound.'},
 {k:'learn', title:'Voicing', hl:['glo'], screen:{h:'VOICING', sub:'GLO tab 2, page 1', labels:['MONO','LEGATO','GLIDE','ALWAYS']},
  text:['Press {{GLO}} and open the **VOICING** tab. **MONO** plays one note at a time. **LEGATO** doesn\u2019t restart the envelope when notes overlap. **GLIDE** slides pitch from one note to the next. Page 2 gives every new note a small random offset to CUTOFF, TUNING, PAN or VOLUME, so repeated notes sound less mechanical.']},
 {k:'do', text:'On a lead set MONO, LEGATO and GLIDE and play overlapping notes.', hl:['glo','k1','k2','k3'], expect:'The pitch slides like a voice.'},
 {k:'quiz', q:'You want chords to sound looser and more analogue. What do you add?', opts:['A little random TUNE offset','More RES','Faster RATE','A longer GATE'], a:0, why:'Per-note random TUNE makes repeated notes slightly different.'}
],
recap:['Seven FX slots, order matters','VOICING: MONO, LEGATO, GLIDE, ALWAYS']},

{id:'l22', title:'Advanced: MIDI, busses, shrub tree', icon:'⇄', xp:90, steps:[
 {k:'learn', title:'Syncing with other gear', hl:['glo'],
  text:['SHRUB follows an external **MIDI clock and transport**, from a Digitakt for example. Its TEMPO follows that clock; press {{PLAY}} to take the lead back. CC 14 and CC 15 pick the sequence and the drum pattern. Bluetooth MIDI is under GLO \u2192 GLOBAL \u2192 PORTS.',
        'If presets change by themselves, turn PROGRAM off under GLOBAL \u2192 MIDI IN.']},
 {k:'learn', title:'Bussing', hl:[],
  text:['Bussing decides which parts go through which effects. Each stem (SYN, SUB, DRUM, BASS) blends between the FX A chain, dry and an AUX chain. Each drum can be routed on its own (TRK OUT). BUS MERGE adds a shared master glue bus. Example: reverb on the drums but not the bass. The official guide has three routing recipes.']},
 {k:'do', text:'Hold {{GLO}} for about a second.', hl:['glo'], expect:'The shrub tree. {{SELECT}} left gives a random sound, right gives a hybrid made from six presets.'},
 {k:'do', text:'Turn {{SELECT}} right a few times, then use {{KNOB 1}}\u2013{{KNOB 4}} to reshuffle: oscillators, filter and ENV 2, ENV 1 and LFOs, FX rack.', hl:['select','k1','k2','k3','k4'], expect:'A quick source of new sounds. Save the best one.'},
 {k:'quiz', q:'What does holding GLO for a second open?', opts:['The shrub tree: random sounds and hybrids','The MIDI page','Child lock','The FX rack'], a:0, why:'Hold GLO about a second for the shrub tree.'}
],
recap:['MIDI clock and transport sync','Hold GLO 1 s = shrub tree']}
]});
