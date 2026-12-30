/* Schreibt die Prüfsummen aller Dateien in sw.js. Nach jeder Änderung ausführen: node build.js */
const fs=require('fs'),c=require('crypto'),L=['index.html','style.css','manifest.webmanifest','icon-192.png','apple-touch-icon.png','content.js','engine.js','figur.js','match.js','drills.js','season.js','duell.js','app.js','pwa.js','lib/three.min.js','schrift/schrift.css',...fs.readdirSync('schrift').filter(f=>f.endsWith('.woff2')).sort().map(f=>'schrift/'+f)];
const o=Object.fromEntries(L.map(f=>[f,c.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0,8)]));
fs.writeFileSync('sw.js',fs.readFileSync('sw.js','utf8').replace(/const DATEI=.*;/,()=>'const DATEI='+JSON.stringify(o)+';'));console.log(L.length+' Dateien in sw.js eingetragen');
