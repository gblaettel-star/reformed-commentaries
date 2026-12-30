// linkcheck.js: runs the app's own linker over every note, English and German, and lists links to verses that do not exist.
// A bare “18:18” opens the note's own book, so another book must be named. Usage, from the repository root: node notes/tools/linkcheck.js out.json
// Links are also compared with the last commit; “lost” in the output lists notes that now have fewer links.
const {chromium}=require('playwright');const fs=require('fs'),{execSync}=require('child_process');
(async()=>{const br=await chromium.launch();const out={};
for(const side of['old','new']){const pg=await br.newPage();await pg.setContent('<body></body>');
 const get=f=>side=='new'?fs.readFileSync(f,'utf8'):execSync('git show HEAD:'+f,{maxBuffer:1e8}).toString();
 await pg.addScriptTag({content:get('scripture-links.js')});out[side]={};
 for(const de of['','de/'])for(const f of fs.readdirSync('data/'+de).filter(x=>x.endsWith('.json'))){let j;try{j=JSON.parse(get('data/'+de+f))}catch(e){continue}
  if(!j['1']||!j['1'].verseByVerse)continue;const id=f.slice(0,-5);
  const items=[];for(const c in j)(j[c].verseByVerse||[]).forEach((v,i)=>v.commentary&&items.push([c,i,v.commentary]));
  out[side][de+id]=await pg.evaluate(([items,id,de])=>items.map(([c,i,h])=>{const d=document.createElement('div');d.innerHTML=h;const canon=ESV_BOOKS[id];(de?linkifyScriptureDe:linkifyScripture)(d,canon,c);return[c,i,[...d.querySelectorAll('a.scripture-link')].map(a=>a.textContent+'→'+a.getAttribute('href').slice(20))]}),[items,id,de]);}}
let n=0,ch=0;const bad=[],lost=[];
const BT={};for(const f of fs.readdirSync('data').filter(x=>x.endsWith('.json'))){try{const j=JSON.parse(fs.readFileSync('data/'+f));if(j['1']&&j['1'].text){const t=BT[f.slice(0,-5)]={};for(const c in j)if(+c)t[c]=Math.max(0,...[...JSON.stringify(j[c].text).matchAll(/<sup[^>]*>\s*(\d+)(?:[–-](\d+))?/g)].map(m=>+(m[2]||m[1])))}}catch(e){}}
for(const b in out.new)out.new[b].forEach(([c,i,l],k)=>{const o=(out.old[b][k]||[0,0,[]])[2];n+=l.length;if(l.join()!=o.join())ch++;
 const ol=o.length,nl=l.length;if(nl<ol)lost.push(b+' '+c+' '+i+' '+o.filter(x=>!l.includes(x)).join(' ; ')+' => '+l.filter(x=>!o.includes(x)).join(' ; '));
 l.forEach(x=>{const m=/→(.+)\+(\d+)(?::(\d+))?/.exec(x);if(!m)return;const id=m[1].toLowerCase().replace(/\+/g,'').replace('songofsolomon','songofsongs').replace(/^psalm$/,'psalms');const t=BT[id];if(!t||(m[3]&&(!t[m[2]]||+m[3]>t[m[2]])))bad.push(b+' '+c+' '+i+' '+x)})});
console.log(n,'links; notes changed',ch,'; links to verses that do not exist',bad.length,'; fewer links',lost.length);
fs.writeFileSync(process.argv[2],JSON.stringify({bad,lost},null,1));bad.forEach(x=>console.log(x));await br.close()})()
