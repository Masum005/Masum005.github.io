 'use strict';
window.BlogFormat=(()=>{
 const photoPath=/^assets\/blog\/[a-f0-9]{64}\.jpg$/;
 const node=(tag,cls,t)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(t!==undefined)n.textContent=t;return n};
 const tags=v=>[...new Map((Array.isArray(v)?v:String(v||'').split(',')).map(x=>String(x).trim().replace(/^#+/, '').trim().slice(0,50)).filter(Boolean).map(x=>[x.toLowerCase(),x])).values()].slice(0,12);
 function inline(n,s){let last=0;for(const m of s.matchAll(/\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g)){n.append(document.createTextNode(s.slice(last,m.index)));n.append(node(m[1]?'strong':'em','',m[1]||m[2]));last=m.index+m[0].length;}n.append(document.createTextNode(s.slice(last)));}
 function render(body,p,photo){const used=new Set();if(p.format!=='formatted-v1'){if(p.body)body.append(node('p','journal-text',p.body));return used;}for(const line of String(p.body||'').split(/\r?\n/)){const m=line.trim().match(/^\[photo:(\d+)\]$/);if(m){const i=Number(m[1])-1;const image=photo(i);if(image){body.append(image);used.add(i)}continue;}if(!line.trim())continue;const h=line.match(/^(#{1,3})\s+(.+)$/);const n=node(h?(h[1].length===1?'h3':h[1].length===2?'h4':'h5'):'p','journal-text');inline(n,h?h[2]:line);body.append(n);}return used;}
 return {photoPath,node,tags,render};
})();
