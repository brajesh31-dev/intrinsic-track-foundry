const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'../site'),prefix='/intrinsic-track-foundry/';
const files=new Set(fs.readdirSync(root,{recursive:true}).filter(x=>fs.statSync(path.join(root,x)).isFile()));
const mime={'.html':'text/html','.mjs':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.txt':'text/plain','.xml':'application/xml'};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost');
  let name=u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):'';
  if(u.pathname===prefix)name='index.html';
  const ok=files.has(name);if(!ok)name='404.html';
  res.writeHead(ok?200:404,{'Content-Type':mime[path.extname(name)]||'text/plain'});
  res.end(fs.readFileSync(path.join(root,name)));
});
async function text(page,id,value){assert.equal(await page.locator('#'+id).textContent(),String(value),id);}
async function check(page,width,min,gap,count,mode){
 const a=await page.locator('#grid').evaluate(el=>{let r=el.getBoundingClientRect(),s=getComputedStyle(el);return {w:r.width,tracks:s.gridTemplateColumns.trim().split(/\s+/).map(parseFloat),gap:parseFloat(s.columnGap),display:s.display,cells:Array.from(el.children,c=>{let b=c.getBoundingClientRect();return {x:b.x-r.x,y:b.y-r.y,w:b.width,h:b.height};})}});
 assert.equal(a.display,'grid');assert.equal(a.w,width);assert.equal(a.gap,gap);assert.equal(a.cells.length,count);
 let repeated=1;while((repeated+1)*min+repeated*gap<=width)repeated++;
 let active=mode==='auto-fit'?Math.min(count,repeated):repeated,track=(width-(active-1)*gap)/active;
 assert.equal(a.tracks.length,repeated);assert.equal(a.tracks.filter(t=>t>0).length,active);assert.equal(a.tracks.filter(t=>t===0).length,repeated-active);
 for(let i=0;i<count;i++){let c=a.cells[i];assert.ok(Math.abs(c.w-track)<.2);assert.ok(Math.abs(c.x-(i%repeated)*(track+gap))<.2);assert.ok(Math.abs(c.y-Math.floor(i/repeated)*(96+gap))<.2);assert.equal(c.h,96);}
 await text(page,'predicted',active+' active / '+(repeated-active)+' collapsed');await text(page,'observed',active+' active / '+(repeated-active)+' collapsed');await text(page,'agreement','Matches model');await text(page,'rows',Math.ceil(count/repeated));await text(page,'track',track.toFixed(2)+' px');
 for(const [k,v] of Object.entries({width,min,gap,count,mode}))assert.equal(await page.locator('#'+k).inputValue(),String(v));
 return a;
}
async function journey(browser,url,width,motion){
 const ctx=await browser.newContext({viewport:{width,height:900},hasTouch:width<=390,reducedMotion:motion}),page=await ctx.newPage(),errors=[],outside=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(url))outside.push(r.url());});
 for(const p of ['', 'archive.html','method.html','privacy.html']){assert.equal((await page.goto(url+p)).status(),200);assert.equal(await page.locator('h1').count(),1);assert.equal(await page.locator('img').evaluateAll(a=>a.every(e=>e.complete&&e.naturalWidth>0)),true);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);}
 assert.equal((await page.goto(url+'lab.html')).status(),200);await page.locator('#grid article').waitFor();
 await check(page,240,96,12,1,'auto-fill');await text(page,'applied','240 / 96 / 12 / 1 / auto-fill');
 await page.locator('#mode').focus();await page.keyboard.press('ArrowDown');await check(page,240,96,12,1,'auto-fit');
 await text(page,'applied','240 / 96 / 12 / 1 / auto-fill');
 await page.locator('#count').focus();await page.keyboard.press('ArrowUp');await check(page,240,96,12,2,'auto-fit');
 if(width<=390)await page.locator('#apply').tap();else{await page.locator('#apply').focus();await page.keyboard.press('Enter');}
 await text(page,'applied','240 / 96 / 12 / 2 / auto-fit');
 await page.locator('#width').focus();await page.keyboard.press('ArrowRight');await check(page,241,96,12,2,'auto-fit');
 await page.locator('#count').fill('5');await check(page,241,96,12,5,'auto-fit');
 await page.locator('#min').fill('80');await page.locator('#gap').fill('8');await check(page,241,80,8,5,'auto-fit');
 await page.locator('#apply').click();await text(page,'applied','241 / 80 / 8 / 5 / auto-fit');
 await page.locator('#mode').selectOption('auto-fill');await check(page,241,80,8,5,'auto-fill');
 await page.locator('#restore').click();await check(page,241,80,8,5,'auto-fit');
 await page.locator('#undo').click();await check(page,240,96,12,2,'auto-fit');await text(page,'history',1);
 let cap=Number(await page.locator('#width').getAttribute('max'));await page.locator('#width').focus();await page.keyboard.press('End');await check(page,cap,96,12,2,'auto-fit');
 await page.locator('#reset').click();await check(page,240,96,12,1,'auto-fill');await text(page,'history',0);assert.ok(await page.locator('#undo').isDisabled());
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.ok(await page.locator('#grid img').evaluateAll(a=>a.every(e=>e.complete&&e.naturalWidth>0)));
 assert.equal((await page.goto(url+'missing')).status(),404);assert.equal(await page.locator('h1').textContent(),'Missing plate.');
 assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);await ctx.close();console.log('Passed native grid',width,motion);
}
(async()=>{await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const url='http://127.0.0.1:'+server.address().port+prefix;let browser;try{browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});for(const width of [320,390,768,1440])for(const motion of ['reduce','no-preference'])await journey(browser,url,width,motion);}finally{if(browser)await browser.close();server.close();}})().catch(e=>{console.error(e);process.exitCode=1});
