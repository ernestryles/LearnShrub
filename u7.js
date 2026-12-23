(window.UNITS=window.UNITS||[]).push({
id:'u7', title:'The web editor', blurb:'Your FM-1 on a computer screen. Optional: you\u2019ll need a computer.', color:'b', later:true,
lessons:[

{id:'l24', title:'Meet the editor', icon:'\u25A4', xp:70, steps:[
 {k:'learn', title:'Everything on one screen', ed:{v:'osc'}, hl:[],
  text:['The **SHRUB editor** is a free web page that lays out what your FM-1 keeps behind buttons and pages, so you can see it all at once and change it with a mouse.',
        'It makes sound by itself, so you can do this lesson without your FM-1 plugged in. Keep these lessons open on your phone and use the editor on a computer.']},
 {k:'do', text:'On your computer, open **Chrome** or **Edge** and go to **shrub.audio/editor**. Then click a key on the piano at the bottom.', ed:{v:'osc'}, hl:['piano'], expect:'A note from your computer\u2019s speakers.',
  tip:{q:'No sound?', l:[
   'Look near the top right for the button that says Browser sound. If it says off, click it.',
   'Next to that button is a slider marked MON, the editor\u2019s own volume. Drag it to the right.',
   'Turn up the computer itself, and check it isn\u2019t playing to headphones or another speaker.']}},
 {k:'do', text:'Now play from the computer\u2019s keyboard. {{A}} {{S}} {{D}} {{F}} {{G}} are white keys, {{W}} {{E}} {{T}} are black keys. {{Z}} and {{X}} move you down and up an octave.', ed:{v:'osc'}, hl:['piano'], expect:'The letter keys play like a small piano.'},
 {k:'do', text:'At the top, click the {{\u25B6\uFE0E}} next to the sound\u2019s name a few times, playing a note after each click. Then click the name itself.', ed:{v:'osc'}, hl:['name','next','prev'], expect:'The arrows step through the sounds, and the name opens the full list. They\u2019re the same factory sounds your FM-1 came with.'},
 {k:'learn', title:'The seven tabs', ed:{v:'osc'}, hl:['tabs'],
  text:['**OSC** is the sound itself. **FX** is the effects. **MATRIX** lists what moves what. **GLOBAL** has volume, tempo, the arpeggiator and scales.',
        '**SEQ** is your sequences, **DRUMS** is the drum machine, and **LIBRARY** is all 128 sound slots. A green dot marks the tab you\u2019re on.']},
 {k:'tap', q:'You want to add reverb. Which tab?', ed:{v:'osc',z:[6,4,620,330]}, ans:['tab-fx'], why:'FX holds the effects, just like the FX button on the FM-1.'},
 {k:'do', text:'Click the {{OSC}} tab. Find the **WT POS** knob in the OSC A box. Hold the mouse button on it and drag up, then down, while you play a note.', ed:{v:'osc'}, hl:['osca-pos'], expect:'The tone changes, and the bright line moves through the picture above the knob.',
  tip:'Double-click a knob to type a number. Hold {{Alt}} ({{Option}} on a Mac) and double-click to put it back to normal.'},
 {k:'learn', title:'Two buttons worth knowing', ed:{v:'osc'}, hl:['undo','panic'],
  text:['**Undo** takes back your last change, so you can try anything.',
        'The **\u26A0\uFE0E** button stops every note at once. Click it if a note gets stuck.']},
 {k:'tap', q:'A note is stuck and won\u2019t stop. What do you click?', ed:{v:'osc',z:[578,4,418,256]}, ans:['panic'], why:'\u26A0\uFE0E turns every note off.'}
],
recap:['shrub.audio/editor in Chrome or Edge','Play with A S D F, octave with Z and X','Drag knobs up and down; double-click to type a value','Undo takes back a change; \u26A0\uFE0E stops stuck notes']},

{id:'l25', title:'Connect your FM-1', icon:'\u21C4', xp:80, steps:[
 {k:'learn', title:'One sound, two places', ed:{v:'connect'}, hl:['laptop','cable','fm1'],
  text:['When your FM-1 is connected, both show the same sound. Change something on either one and the other follows.',
        'You need a USB cable that carries data (some only charge), and **Chrome** or **Edge** on a computer. Safari and Firefox can\u2019t talk to the FM-1.']},
 {k:'do', tag:'ON YOUR DESK', text:'Connect the FM-1 to your computer with the USB cable and turn it on. Close any other music program, and any other tab that has the editor open.', ed:{v:'connect'}, hl:['cable','fm1'], expect:'The FM-1 starts up as usual.',
  tip:'Connecting brings the FM-1\u2019s current sound into the editor. If you made something in the editor you want to keep, click {{File \u25BE}}, then {{Save Patch to Disk}} first.'},
 {k:'do', text:'In the editor, click {{Connect FM-1/SMK}} at the top right. When the browser asks about MIDI devices, click {{Allow}}.', ed:{v:'osc'}, hl:['connect'], expect:'The editor shows the sound your FM-1 is on. The computer goes quiet, because you now hear the FM-1 itself.',
  tip:{q:'It won\u2019t connect', intro:'Try these one at a time, clicking Connect again after each:', l:[
   'Check that the browser is Chrome or Edge.',
   'Close other music programs and other editor tabs. On Windows, only one program at a time can use the FM-1.',
   'Try another USB cable, then another USB port.',
   'If you clicked Block when the browser asked about MIDI, click the icon to the left of the web address, allow MIDI devices, and reload the page.',
   'If the editor says the versions don\u2019t match, update the FM-1: click File, then Update FM-1 Firmware.']}},
 {k:'do', tag:'TRY IT ON YOUR FM-1', text:'On the FM-1, turn {{PRESETS}} one click and watch the editor.', hl:['presets'], screen:{h:'HOME',sub:'CATEGORY \u00b7 PRESET',labels:['CUTOFF','RES','A POS','B POS']}, expect:'The editor changes to the same sound.'},
 {k:'do', text:'Now go the other way. Hold a note on the FM-1 and drag **WT POS** in the OSC A box.', ed:{v:'osc',linked:true}, hl:['osca-pos'], expect:'The sound coming from the FM-1 changes as you drag.'},
 {k:'learn', title:'Hearing it isn\u2019t saving it', ed:{v:'osc',menu:true,linked:true}, hl:['file','m-fm1'],
  text:['The FM-1 plays your changes straight away, but they aren\u2019t stored in a slot yet.',
        'To keep a sound, save it on the FM-1 with {{SAVE}} as usual, or click {{File \u25BE}} in the editor and choose **Save to FM-1 User Presets**.']},
 {k:'tap', q:'Your FM-1 is plugged in and turned on. What do you click to link it?', ed:{v:'osc',z:[578,4,418,256]}, ans:['connect'], why:'Plugging it in isn\u2019t enough. The Connect button links the two.'},
 {k:'quiz', q:'You change a sound in the connected editor. When is it stored in a slot on your FM-1?', opts:['Straight away','When you save it','When you close the browser','When you unplug the cable'], a:1, why:'Changes play right away, but only saving puts them in a slot.'}
],
recap:['USB cable, Chrome or Edge, then Connect FM-1/SMK and Allow','Changes go both ways','Save with SAVE on the FM-1, or File > Save to FM-1 User Presets']},

{id:'l26', title:'Build a sound by dragging', icon:'\u223F', xp:100, steps:[
 {k:'do', text:'Click {{File \u25BE}} at the top, then **Init Preset**. Play a note.', ed:{v:'osc',menu:true,name:'INIT'}, hl:['file','m-init'], expect:'The name changes to INIT and you hear a plain buzz: one oscillator and nothing else.',
  tip:'This lesson works with or without your FM-1 connected. If it is connected, its saved sounds stay as they are until you save over one.'},
 {k:'learn', title:'How to read the screen', ed:{v:'osc',name:'INIT'}, hl:['osca','oscb','filter','master'],
  text:['The **top half** is the path the sound takes, left to right: oscillators, then the filter, then the volume.',
        'The **bottom half** holds the things that move those knobs for you: envelopes (ENV) and LFOs.']},
 {k:'do', text:'In the FILTER box, click the letter {{A}} under the graph.', ed:{v:'osc',name:'INIT'}, hl:['filt-a'], expect:'The graph turns blue. Oscillator A now goes through the filter.',
  tip:'The four letters choose what gets filtered: oscillator **A**, oscillator **B**, **N**oise and **S**ub. With none lit, the filter does nothing.'},
 {k:'do', text:'Click {{LATCH}} next to the piano, then click a piano key so the note keeps playing. Drag **CUTOFF** down until it reads about 400 Hz.', ed:{v:'osc',name:'INIT *',filt:true}, hl:['latch','cutoff'], expect:'The buzz gets darker and softer as you drag.'},
 {k:'do', text:'Below, find the **LFO 1** tab. Drag it up onto the **CUTOFF** knob and let go.', ed:{v:'osc',name:'INIT *',filt:true,cut:true,drag:true}, hl:['lfo1','cutoff'], expect:'A blue ring appears around CUTOFF, and the sound opens and closes in time.',
  tip:'Anything with a \u2725 can be dropped on a knob to move it: envelopes, LFOs and macros too.'},
 {k:'do', text:'A CUTOFF row has appeared under the LFO\u2019s graph. Drag its slider, then drag the **RATE** knob beside the graph.', ed:{v:'osc',name:'INIT *',filt:true,cut:true,lfo:true}, hl:['depth','rate'], expect:'The slider sets how far the sound moves. RATE sets how fast.'},
 {k:'do', text:'Click the {{FX}} tab. In the RACK on the left, click the round light next to **DELAY**.', ed:{v:'fx',name:'INIT *',on:['DELAY']}, hl:['fxl-delay','tab-fx'], expect:'The light turns purple and the sound starts to echo. Click {{LATCH}} again when you want the note to stop.'},
 {k:'tap', q:'Which tab did you drag to make CUTOFF move by itself?', ed:{v:'osc',name:'INIT *',filt:true,cut:true,lfo:true,z:[348,80,512,366]}, ans:['lfo1'], why:'Drag LFO 1 onto a knob and the LFO turns that knob for you.'},
 {k:'quiz', q:'You start from Init Preset and drag CUTOFF, but nothing changes. What\u2019s the likely reason?', opts:['No letter is lit under the filter graph','The delay is off','The sound isn\u2019t saved','LATCH is off'], a:0, why:'On a new sound in the editor, nothing goes through the filter until you click A, B, N or S.'}
],
recap:['File > Init Preset = an empty sound','A B N S under the graph: what goes through the filter','Drag any \u2725 tab onto a knob to make it move','FX tab: click the round light to switch an effect on']},

{id:'l27', title:'Beats on a grid', icon:'\u25A6', xp:90, steps:[
 {k:'learn', title:'All twelve drums at once', ed:{v:'drums'}, hl:['drumrow'],
  text:['Click the {{DRUMS}} tab. Each **row** is a drum. Each **column** is one of the 16 steps in a bar, the same 16 you know from the FM-1.',
        'D1 to D8 at the top are your eight drum patterns.']},
 {k:'do', text:'Click the first box in the **KICK 1** row, at the very bottom. Then press {{4}} on your keyboard.', ed:{v:'drums',pat:{kick1:[1]}}, hl:['row-kick1','kick11'], expect:'The kick copies itself to every 4th step: a steady four to the bar.',
  tip:'This works with any number from 1 to 9, right after you click a step.'},
 {k:'do', text:'Press the {{space bar}} to play. While it loops, click boxes 5 and 13 in the **SNARE 1** row.', ed:{v:'drums',pat:{kick1:[1,5,9,13]}}, hl:['row-snare1','snare15','snare113'], expect:'The snare joins on beats 2 and 4. The space bar starts and stops playback on every tab.'},
 {k:'do', text:'Click the first box in the **CL HAT** row and press {{2}}. Then hold {{Shift}} and click a few of the new hats.', ed:{v:'drums',pat:{kick1:[1,5,9,13],snare1:[5,13],clhat:[1,3,5,7,9,11,13,15]},acc:['clhat3','clhat7','clhat11','clhat15']}, hl:['row-clhat','clhat1','clhat3','clhat7','clhat11','clhat15'], expect:'The Shift-clicked hats play louder, which gives the beat a bounce.'},
 {k:'learn', title:'More for a single step', ed:{v:'drums',pat:{kick1:[1,5,9,13],snare1:[5,13],clhat:[1,3,5,7,9,11,13,15]}}, hl:['row-clhat','clhat3'],
  text:['Click a lit box to remove it. **Right-click** one to set its volume, how often it plays (chance), or a different sound for just that step.',
        'The letter **M** beside a drum\u2019s name mutes that drum.']},
 {k:'do', text:'Click {{D2}} so your own beat stays safe in D1. Then click {{BEATS \u25BE}} and choose any style.', ed:{v:'drums',sel:2}, hl:['d2','beats'], expect:'A ready-made beat fills the grid. Play it, then change a few boxes to make it yours.'},
 {k:'quiz', q:'You click step 1 of a drum and press 4. What do you get?', opts:['Four hits in a row','A hit on every 4th step','A hit on step 4 only','Drum pattern 4'], a:1, why:'The number is the spacing, so 4 gives steps 1, 5, 9 and 13.'}
],
recap:['Click a box = add or remove a hit; Shift-click = louder','Click a step, then 1\u20139 = repeat it every 1\u20139 steps','Space bar = play and stop','BEATS = ready-made patterns']},

{id:'l28', title:'Draw notes and movement', icon:'\u266B', xp:100, steps:[
 {k:'learn', title:'Lanes you can see', ed:{v:'seq'}, hl:['lanes','clips'],
  text:['Click the {{SEQ}} tab. The strip marked **CLIPS** shows your sequences. Down the left are the **eight lanes** of the one you\u2019re on, the same lanes you recorded into on the FM-1.',
        'Here you can draw into a lane instead of playing it in.']},
 {k:'do', text:'Double-click lane **1**.', ed:{v:'seq'}, hl:['lane1'], expect:'The lane now says NOTES, and a grid opens with a piano up its left side.'},
 {k:'do', text:'Double-click in the grid to add a note. Add three or four more, moving to the right. Press the {{space bar}}.', ed:{v:'seq',lanes:['NOTES'],notes:[[0,0],[4,3],[8,7],[12,5]]}, hl:['roll'], expect:'Your notes loop. Left to right is time, and higher up is a higher note.',
  tip:'Drag a note to move it, or drag its right end to make it longer. Double-click a note to remove it.'},
 {k:'do', text:'For chords, click {{POLY}} above the grid. Then double-click two boxes directly above your first note.', ed:{v:'seq',lanes:['POLY'],notes:[[0,0],[0,4],[0,7],[4,3],[8,7],[12,5]]}, hl:['poly','roll'], expect:'The stacked notes play together as a chord.',
  tip:'If you still hear one note at a time, the sound itself may be set to MONO. Click the {{OSC}} tab and look at the VOICING box on the right. If MONO is lit, click it.'},
 {k:'do', text:'Now draw a knob movement. Click lane **2**, click {{EMPTY \u25BE}} above the grid, point to FILTER and choose CUTOFF.', ed:{v:'seq',cur:2,lanes:['POLY','EMPTY']}, hl:['lane2','lanemenu'], expect:'Lane 2 says CUTOFF, and a flat line runs across the grid.'},
 {k:'do', text:'Click on the line to add a few points, then drag them up and down. Press the {{space bar}}.', ed:{v:'seq',cur:2,lanes:['POLY','CUTOFF']}, hl:['roll'], expect:'The filter follows your line every time the loop comes round.',
  tip:'If you see the line move but hear no change, the filter may be off for this sound. Click the {{OSC}} tab and make sure the letter {{A}} is lit under the filter graph.'},
 {k:'quiz', q:'Why click POLY on a notes lane?', opts:['To make it louder','To let notes stack into chords','To add a second lane','To double its length'], a:1, why:'A POLY lane can hold several notes at the same moment.'}
],
recap:['Double-click an empty lane = notes','Double-click the grid = add or remove a note','POLY = chords in one lane','Lane menu > FILTER > CUTOFF, then click to add points']},

{id:'l29', title:'Save, share and back up', icon:'\u2913', xp:80, steps:[
 {k:'learn', title:'Three places to keep a sound', ed:{v:'osc',menu:true}, hl:['m-fm1','m-disk','m-share'],
  text:['Everything is under {{File \u25BE}}. **Save to FM-1 User Presets** puts the sound in a slot on your FM-1 (it\u2019s grey until you connect).',
        '**Save Patch to Disk** makes a file on your computer. **Share This Preset** makes a web link you can send to someone.']},
 {k:'do', text:'Click {{File \u25BE}}, then **Save Patch to Disk**.', ed:{v:'osc',menu:true}, hl:['file','m-disk'], expect:'Your computer saves a small file ending in .shrub. To load it again, use File, then Open Patch.'},
 {k:'learn', title:'The LIBRARY tab', ed:{v:'library'}, hl:['bank-grid'],
  text:['This grid is all 128 slots, colored by category. Drag a slot to move it, or drag a sound in from the list on the left.',
        'You\u2019re arranging a copy. Nothing on the FM-1 changes until you click **Send to FM-1**.']},
 {k:'do', text:'Make a backup. With your FM-1 connected, click the {{LIBRARY}} tab, then {{Get from FM-1}}, and wait for it to finish.', ed:{v:'library',linked:true}, hl:['tab-library','get'], expect:'The grid fills with the sounds from your FM-1, including your own.'},
 {k:'do', text:'Click {{Bank \u25BE}}, then **Save Bank As**.', ed:{v:'library',linked:true,bankmenu:true}, hl:['bank','savebank'], expect:'One file, ending in .shrubbank, with all 128 slots in it. Keep it somewhere safe.'},
 {k:'learn', title:'Updating SHRUB', ed:{v:'osc',menu:true,linked:true}, hl:['file','m-update'],
  text:['New versions install from here too: {{File \u25BE}}, then **Update FM-1 Firmware**. Follow the steps on screen and leave the cable alone until it finishes, about two minutes.',
        'Your own sounds are kept, but a fresh backup first is still a good habit.']},
 {k:'tap', q:'You\u2019ve rearranged your sounds in the LIBRARY. What do you click to put the new order on your FM-1?', ed:{v:'library',linked:true,z:[6,4,570,340]}, ans:['send'], why:'Send to FM-1 writes your changes to the synth.'},
 {k:'quiz', q:'What\u2019s the easiest way to back up every sound on your FM-1?', opts:['Save each one with Save Patch to Disk','Get from FM-1, then Bank > Save Bank As','Share This Preset','Restore Factory'], a:1, why:'A bank file holds all 128 slots at once.'}
],
recap:['File > Save Patch to Disk = one sound (.shrub)','LIBRARY > Get from FM-1, then Bank > Save Bank As = backup of all 128','Send to FM-1 writes changes back','File > Update FM-1 Firmware = new SHRUB versions']}
]});
