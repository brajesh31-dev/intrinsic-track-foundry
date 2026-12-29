import test from 'node:test';
import assert from 'node:assert/strict';
import {initial,normalize,layout,commit,undo} from '../site/model.mjs';
test('independent capacity, collapsed tracks and actual physical widths oracle',()=>{
 let cases=0;
 for(const width of [240,241,251,279,320,359,480,599,720])for(let min=80;min<=144;min+=4)for(let gap=8;gap<=24;gap+=4)for(let count=1;count<=8;count++)for(const mode of ['auto-fit','auto-fill']){
  const x=layout({width,min,gap,count,mode});let possible=1;
  for(let n=1;n<=12;n++)if(Array.from({length:n},()=>min).reduce((a,b)=>a+b,0)+Array.from({length:n-1},()=>gap).reduce((a,b)=>a+b,0)<=width)possible=n;
  const occupied=Array(possible).fill(false);for(let i=0;i<count;i++)occupied[i%possible]=true;
  const visible=mode==='auto-fit'?occupied.filter(Boolean).length:possible;let physical=Array(visible).fill(min),remaining=width-physical.reduce((a,b)=>a+b,0)-(visible-1)*gap;physical=physical.map(v=>v+remaining/visible);
  assert.equal(x.repeated,possible);assert.equal(x.active,visible);assert.equal(x.collapsed,possible-visible);assert.ok(Math.abs(x.track-physical[0])<1e-9);
  let idx=0,row=0,col=0;while(idx<count){let cell=x.cells[idx],left=physical.slice(0,col).reduce((a,b)=>a+b,0)+col*gap;assert.equal(cell.index,idx+1);assert.equal(cell.row,row);assert.equal(cell.col,col);assert.ok(Math.abs(cell.left-left)<1e-9);assert.ok(Math.abs(cell.width-physical[col])<1e-9);idx++;col++;if(col===possible){col=0;row++;}}
  assert.equal(x.rows,row+(col>0?1:0));cases++;
 }
 assert.equal(cases,12240);
});
test('opening, exact fit thresholds, auto-fit stretching and wrapping',()=>{assert.deepEqual(layout(initial).cells,[{index:1,row:0,col:0,left:0,width:114}]);let x=layout({...initial,mode:'auto-fit'});assert.equal(x.track,240);assert.equal(x.collapsed,1);assert.equal(layout({...initial,width:311,min:96,gap:12}).repeated,2);assert.equal(layout({...initial,width:312,min:96,gap:12}).repeated,3);assert.equal(layout({...initial,count:5}).rows,3);});
test('nearest bounded integers and invalid inputs',()=>{for(const cap of [240,288,480,720])for(const w of [-5,239.8,240,282.4,720,1000])for(const k of [1,80,100,144,500]){let v=normalize({width:w,min:k,gap:k,count:k,mode:'auto-fit'},cap);const nearest=(n,a,b)=>Array.from({length:b-a+1},(_,i)=>a+i).reduce((best,v)=>Math.abs(v-n)<=Math.abs(best-n)?v:best,a);assert.equal(v.width,nearest(w,240,cap));assert.equal(v.min,nearest(k,80,144));assert.equal(v.gap,nearest(k,8,24));assert.equal(v.count,nearest(k,1,8));}assert.throws(()=>normalize({...initial,width:NaN}));assert.throws(()=>normalize({...initial,mode:'fake'}));assert.throws(()=>normalize(initial,239));});
test('bounded immutable apply history and exact undo',()=>{let s={applied:initial,history:[]};for(let i=0;i<40;i++)s=commit(s,{...initial,width:240+i});assert.equal(s.history.length,32);for(let i=38;i>=7;i--){s=undo(s);assert.equal(s.applied.width,240+i);}assert.equal(s.history.length,0);assert.equal(undo(s),s);assert.ok(Object.isFrozen(s.applied));});
