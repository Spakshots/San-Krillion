/* SDSU published bed capacity, not live occupancy. Activated per release; new score editions keep prior results. */
const SAN_BETA_DAILY_EDITION=5,SAN_BETA_PRACTICE_EDITION=8;
const SAN_BETA_HOUSING=(()=>{
 const lottery='https://housing.sdsu.edu/_resources/documents/2026-building-breakdown-chart.pdf';
 const history='https://pdc.sdsu.edu/_resources/files/Draft_Additional_Analysis_Section.pdf#page=133';
 const board='https://www2.calstate.edu/csu-system/board-of-trustees/past-meetings/2020/Documents/July-21-22-FULL-AGENDA.pdf#page=89';
 const evolve='https://ceqanet.lci.ca.gov/2024080979/3';
 const capacity=new Map();
 for(const [key,beds] of Object.entries({mixquic:52,toltec:120,zapotec:130,zacatepec:194,piedradelsol:226,granada:264,villaalvarado:326}))capacity.set(key,{beds,source:lottery,year:'2026–27 housing inventory'});
 for(const [key,beds] of Object.entries({maya:204,olmeca:204,tepeyac:379,tacuba:379,tenochca:382,universitytowers:542,chapultepec:604,zura:612}))capacity.set(key,{beds,source:history,year:'2018 SDSU capacity inventory'});
 for(const [key,beds] of Object.entries({huaxyacac:785,southcampusplaza:800}))capacity.set(key,{beds,source:board,year:'Fall 2019 CSU operating inventory'});
 capacity.set('azteccorner',{beds:588,range:'588–622',source:lottery,year:'2026–27 SDSU allocated beds'});
 capacity.set('texcoco',{beds:650,range:'about 650',source:evolve,year:'approved project design',fixed:60});
 const explicit=new Set(['campus','halls','apart','living','halls-short','halls-multi','sprint-halls','sprint-campus','sprint-apart','sprint-house-one','sprint-named-location','sprint-living','spring-buildings-assembly','spring-buildings-overnight','topic-named-hall']);
 const isHousing=q=>q && (explicit.has(q.id)||/^spring-three-x-campus-housing-|^six-pm-residential-|^spring-four-x-campus-nahuatl-halls$/.test(q.id));
 const entry=a=>capacity.get(Mesa.norm(a.names[0]).replace(/(?:residence)?hall$/,''));
 const pool=new Map(WEEK_BANK.filter(q=>isHousing(q)&&q.a.some(entry)).map(q=>[q.id,q]));
 const cache=new WeakMap();
 const route=ids=>ids?.some(id=>pool.has(id));
 function score(q){
  if(!pool.has(q?.id))return q;
  if(cache.has(q))return cache.get(q);
  const ranked=q.a.map((a,i)=>({a,i,rec:entry(a)})).filter(x=>x.rec&&!x.rec.fixed)
   .sort((a,b)=>a.rec.beds-b.rec.beds||(a.a.points===100?-1:0)-(b.a.points===100?-1:0)||a.i-b.i);
  const broad=q.id==='campus'||q.id==='sprint-campus'||q.id==='sprint-named-location'||q.id==='spring-buildings-assembly'||q.id==='topic-named-hall';
  const oldGold=q.a.findIndex(a=>a.points>=100&&!entry(a)?.fixed);
  const gold=(!broad?ranked[0]?.i:null)??(oldGold>=0?oldGold:ranked[0]?.i??q.a.findIndex(a=>!entry(a)?.fixed));
  const sources=new Set(q.extraSources||[]);
  const a=q.a.map((answer,i)=>{
   const rec=entry(answer),raw=q.sprint?answer.points:Mesa.rarity(answer.points).points;
   const points=i===gold?100:rec?.fixed??(rec?(rec.beds<=150?85:rec.beds<=250?60:rec.beds<=550?30:10):raw===100?85:raw===20?15:raw);
   const band=SAN_SPRINT.tier(points);
   if(rec){sources.add(rec.source);return {...answer,points,rarity:band.name,note:`Published capacity: ${rec.range||rec.beds} beds (${rec.year}). Not current occupancy.`,source:rec.source}}
   return points===answer.points&&q.sprint?answer:{...answer,points,rarity:band.name};
  });
  const shaped={...q,sprint:true,a,extraSources:[...sources]};cache.set(q,shaped);return shaped;
 }
 return {route,score};
})();
function isSanBeta(){return typeof location!=='undefined'&&location.origin==='https://spakshots.github.io'}
function housingReleaseEnabled(){return isSanBeta()||globalThis.SAN_ENABLE_HOUSING_RELEASE===true}
function betaHousingDailyEdition(day,edition,beta=housingReleaseEnabled()){
 if(!beta||edition!==SAN_SPRINT_DAY_EDITION)return edition;
 return SAN_BETA_HOUSING.route(dailyQuestionIds(day,WEEK_BANK,true,edition))?SAN_BETA_DAILY_EDITION:edition;
}
