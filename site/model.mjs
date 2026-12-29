export const initial=Object.freeze({width:240,min:96,gap:12,count:1,mode:'auto-fill'});
export function normalize(input,cap=720){
 if(!Number.isInteger(cap)||cap<240||cap>720)throw new RangeError('cap');
 for(const k of ['width','min','gap','count'])if(!Number.isFinite(input[k]))throw new RangeError(k);
 if(!['auto-fill','auto-fit'].includes(input.mode))throw new RangeError('mode');
 const bound=(n,a,b)=>Math.max(a,Math.min(b,Math.round(n)));
 return {width:bound(input.width,240,cap),min:bound(input.min,80,144),gap:bound(input.gap,8,24),count:bound(input.count,1,8),mode:input.mode};
}
export function layout(input,cap=720){
 const x=normalize(input,cap),repeated=Math.max(1,Math.floor((x.width+x.gap)/(x.min+x.gap))),active=x.mode==='auto-fit'?Math.min(repeated,x.count):repeated;
 const track=(x.width-(active-1)*x.gap)/active;
 return {...x,repeated,active,collapsed:repeated-active,track,rows:Math.ceil(x.count/repeated),cells:Array.from({length:x.count},(_,i)=>({index:i+1,row:Math.floor(i/repeated),col:i%repeated,left:(i%repeated)*(track+x.gap),width:track}))};
}
export function snapshot(x){return Object.freeze({...x});}
export function commit(state,next){return {applied:snapshot(next),history:[...state.history,state.applied].slice(-32)};}
export function undo(state){return state.history.length?{applied:state.history.at(-1),history:state.history.slice(0,-1)}:state;}
