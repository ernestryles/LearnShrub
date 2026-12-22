(window.UNITS=window.UNITS||[]).push({
id:'u6', title:'Sound design deep dive', blurb:'Oscillators, modulation, effects, voicing and more. Take this when you are ready.', color:'r', later:true,
lessons:[
{id:'l19', title:'Oscillators', icon:'∿', xp:100, steps:[
 {k:'learn', title:'Wavetables', hl:['edit'], screen:{h:'OSC A', sub:'page 1', labels:['WT POS','WARP','AMOUNT','LEVEL']},
  text:['Oscillators make the raw tone. SHRUB\u2019s are **wavetable** oscillators: each plays one of **72 wavetables** (or ADDITIVE), a set of related waveforms in a row. **WT POS** moves through them. **Warp modes** bend the waveform further.',
        'Page 2: VOICES (copies stacked together), DETUNE (spreads them out of tune for a wide sound), BLEND, WIDTH. Page 3: OCT, SEMI, FINE, RANGE. Page 4: PAN, PHASE, RAND.']},
 {k:'do', text:'On OSC A audition wavetables with {{ALGORITHM}} and sweep {{KNOB 1}} (WT POS).', hl:['edit','algorithm','k1'], expect:'The character changes as you move.'},
 {k:'do', text:'Press {{SELECT}} to page 2. Raise VOICES and DETUNE.', hl:['select','k1','k2'], expect:'One thin tone becomes a wide, shimmering one.',
  tip:'Every unison voice uses one of 16 shared voices. At 8 VOICES on both oscillators only a few notes fit, so big chords may drop notes. Check the notes readout on the VOICING page (POLY, 7 NOTES).'},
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
 {k:'learn', title:'Voicing', hl:['glo'], screen:{h:'VOICING', sub:'GLO page 1', labels:['MONO','LEGATO','GLIDE','ALWAYS']},
  text:['Press {{GLO}} to open **VOICING** (press it again for GLOBAL). **MONO** plays one note at a time, so a mono preset plays only one note of a chord. The page also shows how many notes fit, such as POLY, 7 NOTES: a thick unison patch uses up the 16 shared voices, and one note always plays. **LEGATO** doesn\u2019t restart the envelope when notes overlap. **GLIDE** slides pitch from one note to the next. Page 2 gives every new note a small random offset to CUTOFF, TUNING, PAN or VOLUME, so repeated notes sound less mechanical.']},
 {k:'do', text:'Press {{GLO}} so the screen says VOICING. On a lead, set MONO, LEGATO and GLIDE with {{KNOB 1}} to {{KNOB 3}} and play overlapping notes.', hl:['glo','k1','k2','k3'], screen:{h:'VOICING', sub:'GLO page 1', labels:['MONO','LEGATO','GLIDE','ALWAYS']}, expect:'The pitch slides like a voice.',
  tip:'Chords only playing one note? MONO is one possible cause. It is {{KNOB 1}} on the VOICING page you are on now. Turn it off and press {{SAVE}} to keep it. Also check the chord type on the SEL page, and if the readout says POLY, 1 NOTE, lower unison VOICES or try QUALITY = DRAFT on GLOBAL.'},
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
