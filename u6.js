(window.UNITS=window.UNITS||[]).push({
id:'u6', title:'Sound design deep dive', blurb:'Oscillators, modulation, effects, voicing and more. Take this when you are ready.', color:'r', later:true,
lessons:[
{id:'l19', title:'Oscillators', icon:'∿', xp:100, steps:[
 {k:'learn', title:'Wavetables', hl:['edit'], screen:{h:'OSC A', sub:'page 1', labels:['WT POS','WARP','AMOUNT','LEVEL']},
  text:['Oscillators make the raw tone. SHRUB\u2019s are **wavetable** oscillators: each plays one of **72 wavetables** (or ADDITIVE), a set of related waveforms in a row. **WT POS** moves through them. **Warp modes** bend the waveform further.',
        'Page 2: VOICES (copies stacked together), DETUNE (spreads them out of tune for a wide sound), BLEND, WIDTH. Page 3: OCT, SEMI, FINE, RANGE. Page 4: PAN, PHASE, RAND, SNAP.']},
 {k:'do', text:'On OSC A audition wavetables with {{ALGORITHM}} and sweep {{KNOB 1}} (WT POS).', hl:['edit','algorithm','k1'], expect:'The character changes as you move.',
  sc:[{k:'Turn {{ALGORITHM}} one click, then press {{SEL}}',d:'Shows all the wavetables as a list'}]},
 {k:'do', text:'Turn {{SELECT}} to page 2. Raise VOICES with {{KNOB 1}} and DETUNE with {{KNOB 2}}.', hl:['select','k1','k2'], expect:'One thin tone becomes a wide, shimmering one.',
  tip:'The FM-1 can only make 16 voices at once, and every copy you stack uses one. Turn VOICES up high and big chords start dropping notes. To see how many notes still fit, press {{GLO}} until the screen says VOICING. It shows something like POLY, 7 NOTES.'},
 {k:'do', text:'Turn {{SELECT}} to page 4 and switch **SNAP** on with {{KNOB 4}}. Turn {{SELECT}} back to page 1 and sweep {{KNOB 1}} (WT POS) again.', hl:['select','k4','k1'], screen:{h:'OSC A', sub:'page 4', labels:['PAN','PHASE','RAND','SNAP']}, expect:'WT POS now steps from one wave to the next instead of blending between them, which sounds clearer. Switch it off for smooth sweeps.'},
 {k:'do', text:'Press {{EDIT}} for OSC B. Bring it in an octave lower (page 3, OCT).', hl:['edit','select'], expect:'More body, like a second oscillator doubling underneath.'},
 {k:'do', text:'Press {{EDIT}} until SUB/NOISE. Add some SUB and a touch of NOISE.', hl:['edit'], expect:'SUB adds weight underneath. NOISE adds hiss in seven colors, useful for breath and texture.'},
 {k:'quiz', q:'You want one oscillator to sound wide and thick. What do you raise?', opts:['LEVEL','VOICES and DETUNE','RES','GATE'], a:1, why:'VOICES stacks copies; DETUNE spreads them out of tune.'}
],
recap:['72 wavetables; WT POS, WARP, AMOUNT, LEVEL','VOICES + DETUNE = wide','SUB for weight, NOISE for texture']},

{id:'l20', title:'Modulation', icon:'≈', xp:110, steps:[
 {k:'learn', title:'One thing moves another', hl:['lfo'], screen:{h:'LFO 1', sub:'page 1', labels:['RATE','SKEW','DEST','AMOUNT']},
  text:['**Modulation** means one thing automatically moving another. An **LFO** is a slow repeating wave that can move any setting, for example making the filter wobble. **CHAOS** is a slow, never-repeating wander. The **MATRIX** is a list of 16 connections, each saying this source moves that setting by this much.',
        'Press {{LFO}} for LFO 1 and again for LFO 2, 3 and 4. Page 1: RATE, SKEW, DEST, AMOUNT. Page 2: BPM (sync to tempo), MODE, PHASE, BIPOLAR. Page 5 is DRAW, where you make your own shape.'],
  sc:[{k:'Hold {{LFO}} + press {{OCT+}}',d:'Add a point to the shape (opens DRAW)'},{k:'Hold {{LFO}} + press {{OCT\u2212}}',d:'Delete the point'}]},
 {k:'do', text:'Send LFO 1 to cutoff and sync it to 1/4 on page 2.', hl:['lfo','select','k1','k3'], expect:'The sound wobbles four times a bar.'},
 {k:'do', text:'Switch MODE to ENVELOPE.', hl:['lfo','select'], expect:'It moves once per note instead. FREE runs continuously, RETRIG restarts on each note.'},
 {k:'do', text:'Press {{LFO}} until the screen says MATRIX, then turn {{SELECT}} left until the first dot is lit. Turn {{KNOB 1}} to an empty slot, one with no name after the arrow. Set SOURCE to CHAOS 1X with {{KNOB 2}}, DEST to A WT POS with {{KNOB 3}}, and AMOUNT to about +20% with {{KNOB 4}}.', hl:['lfo','select','k1','k2','k3','k4'], screen:{h:'MATRIX', sub:'page 1', labels:['SLOT','SOURCE','DEST','AMOUNT']}, expect:'Slow, organic drift.',
  sc:[{k:'Turn {{KNOB 2}} or {{KNOB 3}} one click, then press {{SEL}}',d:'Shows every SOURCE or DEST as a list'}]},
 {k:'quiz', q:'An LFO MODE that restarts the wave at every new note is...', opts:['FREE','RETRIG','ENVELOPE','BIPOLAR'], a:1, why:'RETRIG restarts on each note; FREE runs continuously; ENVELOPE plays once per note.'}
],
recap:['LFO: RATE, SKEW, DEST, AMOUNT; modes FREE, RETRIG, ENVELOPE','CHAOS = never-repeating wander','MATRIX = 16 connections']},

{id:'l21', title:'Effects and voicing', icon:'❖', xp:100, steps:[
 {k:'learn', title:'The FX rack', hl:['fx'], screen:{h:'FX RACK', sub:'seven slots', labels:['SLOT','EFFECT','MOVE','MODE']},
  text:['Effects process the sound after the synth. There are **seven slots**, and the sound passes through them in order, so swapping two slots changes the result.',
        'On the FX RACK screen, {{KNOB 1}} picks a slot, {{KNOB 2}} picks the effect in it, {{KNOB 3}} moves it up or down, and {{KNOB 4}} switches it on. Many sounds have effects loaded but OFF. An effect you add yourself switches on right away.',
        'The effects: HYPER/DIM, DISTORTION, FLANGER, PHASER, CHORUS, DELAY, COMPRESSOR, REVERB, EQ, FX FILTER, PUMP (rhythmic ducking), AUX INPUT, BUS MERGE.']},
 {k:'do', text:'Turn {{PRESETS}} to any sound called INIT (they start at 101). Press {{FX}} until the screen says FX RACK. Turn {{KNOB 1}} to DELAY in slot 3, then turn {{KNOB 4}} right until it no longer says OFF. Do the same for REVERB in slot 5. Play a few short notes.', hl:['presets','fx','k1','k4'], screen:{h:'FX RACK', sub:'seven slots', labels:['SLOT','EFFECT','MOVE','MODE']}, expect:'Each note repeats, and the repeats fade into a room.'},
 {k:'do', text:'Keep REVERB selected and turn {{KNOB 3}} until it sits above DELAY in the list. Play the same short notes.', hl:['k3','keys'], screen:{h:'FX RACK', sub:'seven slots', labels:['SLOT','EFFECT','MOVE','MODE']}, expect:'Now the delay repeats the reverb too, so everything sounds washier.'},
 {k:'do', text:'Turn {{KNOB 1}} to an EMPTY slot, then turn {{KNOB 2}} until it says PHASER. Hold a note.', hl:['k1','k2','keys'], screen:{h:'FX RACK', sub:'seven slots', labels:['SLOT','EFFECT','MOVE','MODE']}, expect:'The phaser is ON as soon as you pick it, and the sound slowly swirls.'},
 {k:'quiz', q:'DISTORTION is in slot 1, followed by DELAY. What gets distorted?', opts:['Only the dry sound; the echoes stay clean','Everything, echoes included','Only the delay','Nothing'], a:0, why:'Effects pass in order. Distortion first distorts only the dry sound.'},
 {k:'learn', title:'Voicing', hl:['glo'], screen:{h:'VOICING', sub:'one of the GLO parts', labels:['MONO','LEGATO','GLIDE','ALWAYS']},
  text:['{{GLO}} has three parts: MAIN OUT, VOICING and GLOBAL. It opens on the one you used last, so press it until the screen says **VOICING**. **MONO** plays one note at a time, so a mono preset plays only one note of a chord. The page also shows how many notes fit, such as POLY, 7 NOTES: a thick unison patch uses up the 16 shared voices, and one note always plays. **LEGATO** doesn\u2019t restart the envelope when notes overlap. **GLIDE** slides pitch from one note to the next. Page 2 gives every new note a small random offset to CUTOFF, TUNING, PAN or VOLUME, so repeated notes sound less mechanical.']},
 {k:'do', text:'Press {{GLO}} until the screen says VOICING. On a lead, set MONO, LEGATO and GLIDE with {{KNOB 1}} to {{KNOB 3}} and play overlapping notes.', hl:['glo','k1','k2','k3'], screen:{h:'VOICING', sub:'one of the GLO parts', labels:['MONO','LEGATO','GLIDE','ALWAYS']}, expect:'The pitch slides like a voice.',
  tip:{q:'Now chords only play one note', intro:'That is MONO doing its job. To get chords back:', l:[
   'Turn {{KNOB 1}} on this screen until it says POLY.',
   'If the screen then says POLY, 1 NOTE, the sound uses too many voices. Press {{EDIT}} for OSC A, turn {{SELECT}} to page 2 and lower VOICES with {{KNOB 1}}. Press {{EDIT}} again and do the same for OSC B.',
   'To keep the change, press {{SAVE}}, check the slot, and press {{SAVE}} again.']}},
 {k:'quiz', q:'You want chords to sound looser and more analogue. What do you add?', opts:['A little random TUNE offset','More RES','Faster RATE','A longer GATE'], a:0, why:'Per-note random TUNE makes repeated notes slightly different.'}
],
recap:['FX RACK: K1 slot, K2 effect, K3 move, K4 on/off. Order matters','VOICING: MONO, LEGATO, GLIDE, ALWAYS']},

{id:'l23', title:'A melody from one knob', icon:'♪', xp:100, steps:[
 {k:'learn', title:'OSC SCALE LOCK', hl:['glo','k1'], screen:{h:'VOICING', sub:'page 6 \u00b7 OSC SCALE LOCK', labels:['OSC A','OSC B','SUB','BASS']},
  text:['Normally, sliding a sound\u2019s pitch with a knob passes through every wrong note on the way. **OSC SCALE LOCK** (new in V2.71) makes the pitch jump from one note of a scale to the next instead. Hold one key, turn one knob, and you get a melody that stays in key.',
        'OSC A, OSC B, the SUB and the BASS each have their own switch, so you can lock one and leave the rest alone. You\u2019ll set it up from an empty sound in the next few steps.']},
 {k:'do', text:'Turn {{PRESETS}} to any sound called INIT (they start at 101). Play a key.', hl:['presets','keys-white'], screen:{h:'INIT', sub:'101 or higher', labels:['CUTOFF','RES','A POS','B POS']}, expect:'A plain buzzy sound. Only oscillator A is on, so you\u2019ll hear each change clearly.'},
 {k:'do', text:'Press {{GLO}} until the screen says VOICING. Turn {{SELECT}} right to page 6, the sixth dot at the top. Turn {{KNOB 1}} so OSC A says ON.', hl:['glo','select','k1'], screen:{h:'VOICING', sub:'page 6 \u00b7 OSC SCALE LOCK', labels:['OSC A','OSC B','SUB','BASS']}, expect:'The screen says OSC SCALE LOCK, with ON under OSC A.'},
 {k:'do', text:'Turn {{SELECT}} right one more page. Turn {{KNOB 1}} so KEY says C. Leave SCALE on Major.', hl:['select','k1'], screen:{h:'VOICING', sub:'page 7 \u00b7 OSC SCALE LOCK', labels:['KEY','SCALE','KEY TRK','']}, expect:'Oscillator A can now only play notes from C major.',
  tip:'KEY starts on SCL, which means \u201cuse whatever is set on the {{SEL}} page\u201d. Picking a key here sets it for this sound only.'},
 {k:'do', text:'Now connect a knob to the pitch. Press {{ENV}} until the screen says MATRIX, then turn {{SELECT}} left until the first dot is lit. Turn {{KNOB 1}} so SLOT says 1, {{KNOB 2}} until SOURCE says MACRO 1, {{KNOB 3}} until DEST says A SEMI, and {{KNOB 4}} until AMOUNT is about +50%.', hl:['env','select','k1','k2','k3','k4'], screen:{h:'MATRIX', sub:'page 1', labels:['SLOT','SOURCE','DEST','AMOUNT']}, expect:'Slot 1 reads MACRO 1 > A SEMI. A SEMI is oscillator A\u2019s pitch.'},
 {k:'do', text:'Press {{HOME}} until MACROS is lit at the top. Hold any white key and turn {{KNOB 1}} slowly.', hl:['home','k1','keys-white'], screen:{h:'INIT', sub:'MACROS', labels:['MACRO 1','MACRO 2','MACRO 3','MACRO 4']}, expect:'The pitch climbs in clear steps, and every step belongs to C major.',
  tip:{q:'The pitch doesn\u2019t move, or it slides', intro:'Check the three settings in order:', l:[
   'If the first label is in brackets, like (MACRO 1), the knob isn\u2019t connected. Press {{ENV}} until the screen says MATRIX and check that slot 1 reads MACRO 1 > A SEMI.',
   'On that same page, check AMOUNT. At 0% nothing moves, so turn {{KNOB 4}} up.',
   'If the pitch slides through every note, press {{GLO}} until the screen says VOICING, turn {{SELECT}} to page 6, and check that OSC A says ON.']}},
 {k:'do', text:'Press {{GLO}} until the screen says VOICING and turn {{SELECT}} to page 7. Turn {{KNOB 3}} so KEY TRK says OFF. Press {{HOME}}, then play different keys while you turn {{KNOB 1}}.', hl:['glo','select','k3','home'], screen:{h:'VOICING', sub:'page 7 \u00b7 OSC SCALE LOCK', labels:['KEY','SCALE','KEY TRK','']}, expect:'The keys no longer change the pitch, only the knob does. Tap the rhythm on any key and steer the tune with the knob.'},
 {k:'quiz', q:'OSC A is locked to C major and KEY TRK is OFF. What decides which note you hear?', opts:['The key you press','The macro knob','The octave buttons','Nothing, it plays one note forever'], a:1, why:'With KEY TRK off, the keys only start the note. The macro picks the pitch, and the lock keeps it in the scale.'}
],
recap:['VOICING page 6: which parts are locked; page 7: KEY, SCALE, KEY TRK','MATRIX: MACRO 1 > A SEMI puts pitch on a knob','It saves with the preset']},

{id:'l22', title:'Advanced: MIDI, busses, shrub tree', icon:'⇄', xp:90, steps:[
 {k:'learn', title:'Syncing with other gear', hl:['glo'],
  text:['SHRUB follows an external **MIDI clock and transport**, from a Digitakt for example. Its TEMPO follows that clock; press {{PLAY}} to take the lead back. CC 14 and CC 15 pick the sequence and the drum pattern. Bluetooth MIDI is under GLO \u2192 GLOBAL \u2192 PORTS.',
        'If presets change by themselves, turn PROGRAM off under GLOBAL \u2192 MIDI IN.',
        'To pass gear plugged into the MIDI IN jack through to a computer, turn on **JACK > USB**, the last row under GLOBAL \u2192 MIDI OUT. Notes and knobs go through; the clock doesn\u2019t.']},
 {k:'learn', title:'Bussing', hl:[],
  text:['Bussing decides which parts go through which effects. Each stem (SYN, SUB, DRUM, BASS) blends between the FX A chain, dry and an AUX chain. Each drum can be routed on its own (TRK OUT). BUS MERGE adds a shared master glue bus. Example: reverb on the drums but not the bass. The official guide has three routing recipes.']},
 {k:'do', text:'Hold {{GLO}} for about a second.', hl:['glo'], expect:'The shrub tree. {{SELECT}} left gives a random sound, right gives a hybrid made from six presets.'},
 {k:'do', text:'Turn {{SELECT}} right a few times, then use {{KNOB 1}}\u2013{{KNOB 4}} to reshuffle: oscillators, filter and ENV 2, ENV 1 and LFOs, FX rack.', hl:['select','k1','k2','k3','k4'], expect:'A quick source of new sounds. Save the best one.',
  sc:[{k:'After a random sound, turn {{KNOB 1}}, 2, 3 or 4',d:'Rolls another one. Turn back to return to the last.'}]},
 {k:'learn', title:'Jam from the shrub tree', hl:['presets','algorithm','seq','rec'], screen:{h:'DRUMS', sub:'shrub tree', labels:['','','','']},
  text:['With the tree on screen you can play and record the synth, the bass and the drums without changing pages. Press {{REC}} and {{PLAY}} as usual.'],
  sc:[{k:'Turn {{PRESETS}}',d:'Switches the keys between SYNTH, BASS and DRUMS'},{k:'Turn {{ALGORITHM}}',d:'Makes the loop you\u2019re playing into longer or shorter'},{k:'Hold {{SEQ}} + press a key',d:'Picks another sequence or drum pattern'}]},
 {k:'learn', title:'Performance Mode', hl:['glo','fx','keys-white'],
  text:['This turns the keyboard into live effects for whatever is playing. Hold {{GLO}} and press {{FX}}. Press {{FX}} or {{HOME}} to leave.',
        'Hold a white key for as long as you want its effect. From the left: keys 1\u20134 **repeat the synth** (1/4, 1/8, 1/16, 1/32), keys 5\u20138 repeat the **drums**, keys 9\u201312 repeat the **bass**, and keys 13\u201316 shift everything except the drums by \u22122, \u22121, +1 or +2 octaves.'],
  sc:[{k:'Hold {{OCT\u2212}}',d:'A quick 1/8 stutter for as long as you hold it'},{k:'Press {{OCT+}}',d:'Cancel every effect at once'},{k:'Press {{OCT\u2212}} and {{OCT+}} together',d:'Latch, so effects stay on after you let go. Press both again to turn it off.'}]},
 {k:'do', text:'Play a sequence with drums. Hold {{GLO}} and press {{FX}}. Hold white key 7 for the last beat of a bar and let go on the first beat.', hl:['glo','fx','w7'],
  expect:'The drums stutter, then drop back in: an instant fill.'},
 {k:'learn', title:'The black keys and knobs', hl:['keys-black','k1','k2','k3','k4'],
  text:['Performance Mode uses the black keys as well. Counting from the left:'],
  sc:[{k:'Hold black key 1 or 2',d:'Bend the pitch down or up an octave'},{k:'Hold black key 3',d:'A riser: the pitch climbs for 8 bars'},{k:'Hold black key 4 or 5',d:'Repeat the whole track, 1/8 or 1/16'},{k:'Tap black keys 6\u20138, or 9\u201311',d:'Jump back, or forward, by up to a bar'},{k:'Turn {{KNOB 1}}\u2013{{KNOB 4}}',d:'MACRO 1\u20134'}]},
 {k:'learn', title:'Two for when you switch it on', hl:['home','octm','octp'],
  text:['**Child lock** leaves only the keys, the OCT buttons, {{PRESETS}} and the volume working, and it stays on until you unlock it. Set the volume first: wherever it is becomes the loudest it can go. Save any sound you\u2019ve edited first, too.',
        '**USB recovery** is for an FM-1 that won\u2019t start properly. Connect it to a computer, start recovery, then run the SHRUB installer again.'],
  sc:[{k:'Hold {{HOME}} while turning the FM-1 on',d:'Child lock on. Do the same again to unlock.'},{k:'Hold {{OCT\u2212}} and {{OCT+}} while turning the FM-1 on',d:'USB recovery. Keep holding until the screen says USB RECOVERY.'}]},
 {k:'quiz', q:'What does holding GLO for a second open?', opts:['The shrub tree: random sounds and hybrids','The MIDI page','Child lock','The FX rack'], a:0, why:'Hold GLO about a second for the shrub tree.'}
],
recap:['MIDI clock and transport sync','Hold GLO 1 s = shrub tree','Hold GLO + FX = Performance Mode']}
]});
