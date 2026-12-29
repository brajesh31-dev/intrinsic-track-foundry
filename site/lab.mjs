import {initial,normalize,layout,commit,undo} from './model.mjs';
const by=id=>document.getElementById(id), stage=by('stage'),grid=by('grid'),keys=['width','min','gap','count','mode'];
const names=['Flange','Fret','Rivet','Lug','Socket','Gusset','Saddle','Key'], art=['flange','fret','rivet'];
let state={applied:initial,history:[]},draft=initial;
function cap(){return Math.max(240,Math.min(720,stage.clientWidth));}
function receipt(x){return x.width+' / '+x.min+' / '+x.gap+' / '+x.count+' / '+x.mode;}
function inspect(){
 const x=layout(draft,cap()),rect=grid.getBoundingClientRect(),raw=getComputedStyle(grid).gridTemplateColumns.trim().split(/\s+/).map(Number.parseFloat);
 const positive=raw.filter(v=>v>0), actual=Array.from(grid.children,c=>{const r=c.getBoundingClientRect();return {left:r.x-rect.x,width:r.width,top:r.y-rect.y};});
 const same=raw.length===x.repeated&&positive.length===x.active&&actual.length===x.count&&actual.every((r,i)=>Math.abs(r.width-x.cells[i].width)<0.2&&Math.abs(r.left-x.cells[i].left)<0.2);
 by('computed').textContent=raw.map(v=>Number(v.toFixed(2))).join(' / ')+' px';
 by('observed').textContent=positive.length+' active / '+(raw.length-positive.length)+' collapsed';
 by('predicted').textContent=x.active+' active / '+x.collapsed+' collapsed';
 by('agreement').textContent=same?'Matches model':'Inspect difference';
 by('track').textContent=x.track.toFixed(2)+' px';by('rows').textContent=String(x.rows);by('applied').textContent=receipt(state.applied);by('history').textContent=String(state.history.length);by('undo').disabled=!state.history.length;
}
function render(input){
 draft=normalize(input,cap());
 for(const k of keys)by(k).value=String(draft[k]);by('width').max=String(cap());by('cap').textContent=String(cap());
 grid.style.width=draft.width+'px';grid.style.gap=draft.gap+'px';grid.style.gridTemplateColumns='repeat('+draft.mode+', minmax('+draft.min+'px, 1fr))';
 const frag=document.createDocumentFragment();for(let i=0;i<draft.count;i++){let c=document.createElement('article'),img=document.createElement('img'),p=document.createElement('p');c.className='casting';img.src='./art/'+art[i%3]+'.svg';img.alt='';img.width=80;img.height=64;p.textContent=String(i+1).padStart(2,'0')+' / '+names[i];c.append(img,p);frag.append(c);}grid.replaceChildren(frag);inspect();
}
function input(){return Object.fromEntries(keys.map(k=>[k,k==='mode'?by(k).value:by(k).valueAsNumber]));}
function action(message){by('status').textContent=message;}
for(const k of keys)by(k).addEventListener('input',()=>{try{render(input());action('Draft revised; applied record unchanged.');}catch{action('Use a finite value within the indicated range.');}});
by('apply').addEventListener('click',()=>{state=commit(state,draft);inspect();action('Applied current measured grid.');});
by('restore').addEventListener('click',()=>{render(state.applied);action('Restored applied grid within current width limit.');});
by('undo').addEventListener('click',()=>{state=undo(state);render(state.applied);action('Previous applied grid restored.');});
by('reset').addEventListener('click',()=>{state={applied:initial,history:[]};render(initial);action('Original proof restored.');});
new ResizeObserver(()=>{if(draft.width>cap())render(draft);else{by('width').max=String(cap());by('cap').textContent=String(cap());inspect();}}).observe(stage);
render(initial);
