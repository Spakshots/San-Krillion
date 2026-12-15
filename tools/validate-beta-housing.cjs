/* Run from the repository root. The optional argument receives a full JSON export. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const ctx=vm.createContext({console});
const html=fs.readFileSync('index.html','utf8');
const files=[...html.matchAll(/src="\.\/(js\/[^"?]+)/g)].map(m=>m[1])
 .filter(f=>!(/world|sound|host-config|core\/game/.test(f)));
for(const f of files)vm.runInContext(fs.readFileSync(f,'utf8'),ctx,{filename:f});
const inspect=src=>vm.runInContext(src,ctx);
const totals=JSON.parse(inspect(`JSON.stringify((()=>{
 let dated=0,practice=0,observed=0;
 const bank=new Map(WEEK_BANK.map(q=>[q.id,q]));
 const check=(before,after)=>{
  if(before===after)return;
  observed++;
  if(after.a.length!==before.a.length || after.a.some((r,i)=>r.names!==before.a[i].names))throw Error('Answer membership changed');
  if(after.a.filter(a=>a.points===100).length!==1)throw Error('Expected one top answer: '+after.id);
  for(const r of after.a){
   if(![10,15,30,60,85,100].includes(r.points))throw Error('Bad tier on '+after.id);
   if(Mesa.norm(r.names[0]).replace(/hall$/,'')==='texcoco'&&r.points!==60)throw Error('Texcoco is not Rare');
  }
 };
 for(let pack=0;pack<PRACTICE_PACKS.length;pack++){
  const old=livePracticeRoute(pack,false),next=livePracticeRoute(pack,true);
  if(old.ids.join()!==next.ids.join())throw Error('Round membership changed');
  if(next.edition===old.edition)continue; practice++;
  for(const id of next.ids){
   const q=bank.get(id), before=scoredQuestion(q,{mode:'practice',pack,edition:old.edition});
   const after=scoredQuestion(q,{mode:'practice',pack,edition:next.edition});check(before,after);
   if(next.date){
    const dayVer=betaHousingDailyEdition(next.date,SAN_SPRINT_DAY_EDITION,true);
    if(dayVer!==SAN_BETA_DAILY_EDITION||after!==scoredQuestion(q,{mode:'daily',day:next.date,rarityEdition:dayVer}))throw Error('Paired scoring mismatch');
   }
  }
 }
 for(const day of Object.keys(SAN_SPRINT.days))if(betaHousingDailyEdition(day,SAN_SPRINT_DAY_EDITION,true)!==SAN_SPRINT_DAY_EDITION)dated++;
 const qa=SAN_BETA_HOUSING.score(balancedSprint(bank.get('sprint-halls')));
 const pick=n=>qa.a.find(a=>Mesa.norm(a.names[0])===Mesa.norm(n)).points;
 if(!(pick('Mixquic')>pick('Toltec')&&pick('Toltec')>pick('Granada')&&pick('Granada')>pick('Chapultepec')&&pick('Texcoco')===60))throw Error('Capacity curve failed');
 return {dated,practice,observed};
})())`));
assert.ok(totals.dated>0&&totals.practice>0);
console.log(JSON.stringify(totals));
