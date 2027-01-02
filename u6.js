(window.UNITS=window.UNITS||[]).push({
id:'u6', title:'Sound design deep dive', blurb:'Oscillators, modulation, effects, voicing and more. Take this when you are ready.', color:'r', later:true,
lessons:[
{id:'l19', title:'Oscillators', icon:'∿', xp:100, steps:[
 {k:'learn', title:'Wavetables', hl:['edit'], screen:{h:'OSC A', sub:'page 1', labels:['WT POS','WARP','AMOUNT','LEVEL']},
  text:['Oscillators make the raw tone. SHRUB\u2019s are **wavetable** oscillators: each plays one of **72 wavetables** (or ADDITIVE), a set of related waveforms in a row. **WT POS** moves through them. **Warp modes** bend the waveform further.',
        'Page 2: VOICES (copies stacked together), DETUNE (spreads them out of tune for a wide sound), BLEND, WIDTH. Page 3: OCT, SEMI, FINE, RANGE. Page 4: PAN, PHASE, RAND, SNAP.']},
 {k:'do', text:'Turn {{PRESETS}} to any sound called INIT (they start at 101) and press {{EDIT}} until the screen says OSC A. Turn {{ALGORITHM}} to try different wavetables, sweeping {{KNOB 1}} (WT POS) on each.', hl:['edit','algorithm','k1'], expect:'The character changes as you move.',
  sc:[{k:'Turn {{ALGORITHM}} one click, then press {{SEL}}',d:'Shows all the wavetables as a list'}]},
 {k:'do', text:'Turn {{SELECT}} to page 2. Raise VOICES with {{KNOB 1}} and DETUNE with {{KNOB 2}}.', hl:['select','k1','k2'], expect:'One thin tone becomes a wide, shimmering one.',
  tip:'The FM-1 can only make 16 voices at once, and every copy you stack uses one. Turn VOICES up high and big chords start dropping notes. To see how many notes still fit, press {{GLO}} until the screen says VOICING. It shows something like POLY, 7 NOTES.'},
 {k:'do', text:'Turn {{SELECT}} to page 4 and switch **SNAP** on with {{KNOB 4}}. Turn {{SELECT}} back to page 1 and sweep {{KNOB 1}} (WT POS) again.', hl:['select','k4','k1'], screen:{h:'OSC A', sub:'page 4', labels:['PAN','PHASE','RAND','SNAP']}, expect:'WT POS now steps from one wave to the next instead of blending between them, which sounds clearer. Switch it off for smooth sweeps.'},
 {k:'do', text:'Press {{EDIT}} again for OSC B. Turn {{KNOB 4}} (LEVEL) up to about halfway. Turn {{SELECT}} to page 3 and turn {{KNOB 1}} (OCT) one click left.', hl:['edit','k4','select','k1'], screen:{h:'OSC B', sub:'page 3', labels:['OCT','SEMI','FINE','RANGE']}, expect:'More body, like a second instrument doubling the note an octave lower.'},
 {k:'do', text:'Press {{EDIT}} until the screen says SUB/NOISE. Turn {{KNOB 4}} (SUB) up to about a third. Turn {{SELECT}} to page 2 and turn {{KNOB 4}} (NOISE) up just a touch.', hl:['edit','k4','select'], screen:{h:'SUB/NOISE', sub:'page 1', labels:['SHAPE','OCT','SUB BUS','SUB']}, expect:'SUB adds weight underneath. NOISE adds hiss, useful for breath and texture. {{KNOB 1}} on that page picks one of seven colors.'},
 {k:'quiz', q:'You want one oscillator to sound wide and thick. What do you raise?', opts:['LEVEL','VOICES and DETUNE','RES','GATE'], a:1, why:'VOICES stacks copies; DETUNE spreads them out of tune.'}
],
recap:['72 wavetables; WT POS, WARP, AMOUNT, LEVEL','VOICES + DETUNE = wide','SUB for weight, NOISE for texture']},

{id:'l20', title:'Modulation', icon:'≈', xp:110, steps:[
 {k:'learn', title:'One thing moves another', hl:['lfo'], screen:{h:'LFO 1', sub:'page 1', labels:['RATE','SKEW','DEST','AMOUNT']},
  text:['**Modulation** means one thing automatically moving another. An **LFO** is a slow repeating wave that can move any setting, for example making the filter wobble. **CHAOS** is a slow, never-repeating wander. The **MATRIX** is a list of 16 connections, each saying this source moves that setting by this much.',
        'Press {{LFO}} for LFO 1 and again for LFO 2, 3 and 4. {{SELECT}} changes page, and the fifth is **DRAW**, where you make your own shape.'],
  sc:[{k:'Hold {{LFO}} + press {{OCT+}}',d:'Add a point to the shape (opens DRAW)'},{k:'Hold {{LFO}} + press {{OCT\u2212}}',d:'Delete the point'}]},
 {k:'do', text:'Turn {{PRESETS}} to any sound called INIT (they start at 101) and latch a note. Press {{LFO}} until the screen says LFO 1. Turn {{KNOB 3}} until DEST says CUTOFF, then {{KNOB 4}} (AMOUNT) right to about 40%.', hl:['presets','lfo','k3','k4'], screen:{h:'LFO 1', sub:'page 1', labels:['RATE','SKEW','DEST','AMOUNT']}, expect:'The brightness rises and falls by itself.'},
 {k:'do', text:'Lock it to the tempo. Turn {{SELECT}} to page 2 and turn {{KNOB 1}} (BPM) on. Turn {{SELECT}} back to page 1 and turn {{KNOB 1}} (RATE) until it says 1/4.', hl:['select','k1'], screen:{h:'LFO 1', sub:'page 2', labels:['BPM','MODE','PHASE','BIPOLAR']}, expect:'It now wobbles once per beat, four times a bar.'},
 {k:'do', text:'Press both OCT buttons to stop the latched note. Turn {{SELECT}} to page 2, turn {{KNOB 2}} (MODE) to ENVELOPE, and play separate notes.', hl:['octm','octp','select','k2'], screen:{h:'LFO 1', sub:'page 2', labels:['BPM','MODE','PHASE','BIPOLAR']}, expect:'It moves once per note and stops. FREE runs all the time, and RETRIG starts again on every note.'},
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
 {k:'learn', title:'Voicing', hl:['glo'], screen:{h:'VOICING', sub:'page 1', labels:['MONO','LEGATO','GLIDE','ALWAYS']},
  text:['The VOICING screen decides how notes behave together. Press {{GLO}} until you see it.',
        '**MONO** plays one note at a time, or POLY plays several. **LEGATO** doesn\u2019t restart the envelope when notes overlap. **GLIDE** slides the pitch from one note to the next.',
        'The screen also shows how many notes fit, such as POLY, 7 NOTES. Stacking VOICES on an oscillator uses them up.']},
 {k:'do', text:'Load a sound from LEAD and press {{GLO}} until the screen says VOICING. Turn {{KNOB 1}} to MONO, turn {{KNOB 2}} (LEGATO) on and raise {{KNOB 3}} (GLIDE) a little. Press each new key before you let go of the last.', hl:['glo','k1','k2','k3'], screen:{h:'VOICING', sub:'one of the GLO parts', labels:['MONO','LEGATO','GLIDE','ALWAYS']}, expect:'The pitch slides like a voice.',
  tip:{q:'Now chords only play one note', intro:'That is MONO doing its job. To get chords back:', l:[
   'Turn {{KNOB 1}} on this screen until it says POLY.',
   'If the screen then says POLY, 1 NOTE, the sound uses too many voices. Press {{EDIT}} for OSC A, turn {{SELECT}} to page 2 and lower VOICES with {{KNOB 1}}. Press {{EDIT}} again and do the same for OSC B.',
   'To keep the change, press {{SAVE}}, check the slot, and press {{SAVE}} again.']}},
 {k:'learn', title:'Less perfect, more alive', hl:['glo','select'], screen:{h:'VOICING', sub:'page 2', labels:['RAND CUT','RAND TUN','RAND PAN','RAND VOL']},
  text:['Real instruments never play the same note twice in exactly the same way. Page 2 of VOICING adds that: every new note gets a small random offset to its CUTOFF, TUNING, PAN or VOLUME.',
        'A little goes a long way. TUNING is the one behind the loose sound of old analogue synths.']},
 {k:'quiz', q:'You want chords to sound looser and more analogue. What do you add?', opts:['A little random TUNE offset','More RES','Faster RATE','A longer GATE'], a:0, why:'Per-note random TUNE makes repeated notes slightly different.'}
],
recap:['FX RACK: KNOB 1 slot, KNOB 2 effect, KNOB 3 move, KNOB 4 on/off. Order matters','VOICING: MONO, LEGATO, GLIDE, ALWAYS']},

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

{id:'l22', title:'Other gear, busses and start-up tricks', icon:'⇄', xp:90, steps:[
 {k:'learn', title:'Syncing with other gear', hl:['glo'],
  text:['SHRUB follows an external **MIDI clock and transport**, so a drum machine or a computer can start it, stop it and set its tempo. Press {{PLAY}} to take the lead back. MIDI messages CC 14 and CC 15 pick the sequence and the drum pattern.',
        'The settings are on the GLOBAL screen. Press {{GLO}} until you see it and turn {{SELECT}} to change page. Bluetooth is on PORTS. If presets change by themselves, turn PROGRAM off on MIDI IN.']},
 {k:'learn', title:'Two more MIDI settings', hl:['glo','select','algorithm','k1'],
  text:['Both are on the GLOBAL screen. Press {{GLO}} until it says GLOBAL, turn {{SELECT}} to change page, {{ALGORITHM}} to move down the list, and {{KNOB 1}} to change the marked setting.',
        '**JACK > USB**, the last row on the MIDI OUT page, passes gear plugged into the MIDI IN jack through to a computer. Notes and knobs go through; the clock doesn\u2019t.',
        '**SYNC DELAY**, on the PORTS page, is for when the FM-1 follows another clock but sounds slightly early. Turn it up a little at a time until the two line up. With a computer that\u2019s often +10 to +25 ms.']},
 {k:'quiz', q:'Your FM-1 is connected to other gear and keeps changing presets by itself. What do you turn off?', opts:['PROGRAM, on the MIDI IN page','SYNC DELAY, on the PORTS page','CLICK, on the PLAY page','The arp'], a:0, why:'Other gear can send messages that change presets. With PROGRAM off, the FM-1 ignores them.'},
 {k:'learn', title:'Choose what gets the effects', hl:['seq','sel','k3','k4'],
  text:['Reverb can suit the synth but blur a kick, so each part of a track has its own **BUS** knob.',
        'Left, **FX A**, sends the part through the effects. The middle, **DRY**, skips them. Right, **AUX**, only goes through the effects after the slot holding AUX INPUT.'],
  sc:[{k:'On DRUMS, hold {{SEQ}} + turn {{KNOB 4}}',d:'DRUM BUS: all the drums'},{k:'On DRUMS, hold {{SEL}} + turn {{KNOB 3}}',d:'TRK OUT: only the selected drum'},{k:'Hold {{SEQ}} + press {{EDIT}}, {{SELECT}} to page 4, turn {{KNOB 3}}',d:'BASS BUS: the bass'}]},
 {k:'do', text:'Keep a kick clean. Load a track you saved and open DRUMS. Tap the first black key for KICK 1, hold {{SEL}} and turn {{KNOB 3}} until TRK OUT says **DRY**.', hl:['seq','home','b1','sel','k3'], screen:{h:'DRUMS', sub:'SEL held', labels:['TRK LVL','DRUM LVL','TRK OUT','PATCHAIN']}, expect:'The kick now skips every effect, which keeps the low end clear. The other drums don\u2019t change.'},
 {k:'learn', title:'Two for when you switch it on', hl:['home','octm','octp'],
  text:['**Child lock** leaves only the keys, the OCT buttons, {{PRESETS}} and the volume working, and it stays on until you unlock it. Set the volume first: wherever it is becomes the loudest it can go. Save any sound you\u2019ve edited first, too.',
        '**USB recovery** is for an FM-1 that won\u2019t start properly. Connect it to a computer, start recovery, then run the SHRUB installer again.'],
  sc:[{k:'Hold {{HOME}} while turning the FM-1 on',d:'Child lock on. Do the same again to unlock.'},{k:'Hold {{OCT\u2212}} and {{OCT+}} while turning the FM-1 on',d:'USB recovery. Keep holding until the screen says USB RECOVERY.'}]},
 {k:'quiz', q:'You\u2019re handing the FM-1 to a child and want only the keys and a few controls to work. What do you do?', opts:['Hold HOME while turning it on','Hold GLO for a second','Press SAVE twice','Hold both OCT buttons while turning it on'], a:0, why:'That\u2019s child lock. Do the same again to unlock it. Both OCT buttons start USB recovery instead.'}
],
recap:['MIDI clock and transport sync','Presets changing by themselves = PROGRAM off, under GLOBAL > MIDI IN','Hold HOME while turning on = child lock']}
]});
