/* Pre-alpha: 0.MINOR or 0.MINOR.PATCH. Bump APP_VERSION on every push.
   New feature or lesson changes: raise MINOR (0.5 -> 0.6). Tiny fix: add or raise PATCH (0.5 -> 0.5.1 -> 0.5.2).
   It is shown in the app and names the offline cache, so installed copies update.
   APP_FILES is the list of files to keep offline and to re-fetch on "Check for updates". Add any new file here. */
self.APP_VERSION='v0.15';
self.APP_FILES=[
 "./",
 "index.html",
 "style.css",
 "version.js",
 "panel.js",
 "edpanel.js",
 "keys.js",
 "sfx.js",
 "app.js",
 "u1.js",
 "u2.js",
 "u3.js",
 "u4.js",
 "u5.js",
 "u2b.js",
 "u6.js",
 "u7.js",
 "manifest.webmanifest",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/apple-touch-icon.png",
 "fonts/bricolage-grotesque-latin-500-normal.woff2",
 "fonts/bricolage-grotesque-latin-700-normal.woff2",
 "fonts/dm-mono-latin-400-normal.woff2",
 "fonts/dm-mono-latin-500-normal.woff2",
 "fonts/figtree-latin-400-normal.woff2",
 "fonts/figtree-latin-500-normal.woff2",
 "fonts/figtree-latin-600-normal.woff2"
];
