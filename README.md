# Learn Shrub

Duolingo-style lessons for the M-VAVE FM-1 running SHRUB firmware V2.62. A static web app: no build step.

Open it in Safari on an iPhone, tap Share, then Add to Home Screen. It then runs full-screen and works offline. Progress is stored on the device.

Lesson content is in `u1.js` to `u6.js` (plus `u2b.js`). Versioning is pre-alpha style: `0.MINOR`, with a third number for tiny fixes (`0.5.1`). When you change any file, bump `APP_VERSION` in `version.js` so installed copies update (it also shows in the bottom-right corner of the lesson list).
