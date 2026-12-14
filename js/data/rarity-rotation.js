/* Editorial rarity rotates by board, not by player, attempt, or device clock. */
const SAN_RARITY_START='2026-12-15';
const SAN_RARITY_PRACTICE=5;
const SAN_SPRINT_EDITION=6;
const rarityOrders=new WeakMap(),rarityVariants=new WeakMap();
const rarityDays=new Map(),rarityDayCounts=new Map();
let rarityLastDay='2026-12-14';
function rarityHash(value){
 let n=2166136261;
 for(let i=0;i<value.length;i++)n=Math.imul(n^value.charCodeAt(i),16777619);
 return n>>>0
}
function livePracticeRoute(index){
 const date=SAN_SPRINT_PRACTICE_DATES[index-SAN_SPRINT_FIRST_PRACTICE];
 if(date)return {edition:SAN_SPRINT_EDITION,ids:SAN_SPRINT.days[date].ids.slice(),date};
 const original=practiceRouteConfig(index);
 return original?{edition:SAN_RARITY_PRACTICE,ids:original.ids}:null
}
function rarityBoard(r){
 if(r.mode==='practice')return r.edition===SAN_RARITY_PRACTICE&&Number.isInteger(r.pack)?'p:'+r.pack:null;
 return r.rarityEdition===2&&r.day>=SAN_RARITY_START?'d:'+r.day:null
}
function rarityOccurrence(id,board){
 const data=board.slice(2);
 if(board[0]==='p'){
  let n=0;for(let i=0;i<Number(data);i++)if(practiceRouteConfig(i)?.ids.includes(id))n++;
  return n
 }
 while(rarityLastDay<data){
  rarityLastDay=Mesa.shift(rarityLastDay,1);
  const dayCount=new Map();
  for(const questionId of dailyQuestionIds(rarityLastDay,WEEK_BANK,false)){
   const n=rarityDayCounts.get(questionId)||0;
   dayCount.set(questionId,n);rarityDayCounts.set(questionId,n+1)
  }
  rarityDays.set(rarityLastDay,dayCount)
 }
 return rarityDays.get(data)?.get(id)??rarityHash(data+':'+id)
}
const ordinarySports=new Set(['lacrosse','club lacrosse','men’s lacrosse','women’s lacrosse','menslacrosse','womenslacrosse','lax','baseball','basketball','football','soccer','volleyball','softball','swimming','tennis','trackandfield','cheerleading','ultimatefrisbee','flagfootball'].map(Mesa.norm));
const familiarPlaces=new Set(['hepnerhall','lovelibrary','starbucks','pandaexpress','aztecstudentunion','viejasarena','snapdragonstadium','sdsutransitcenter']);
function ordinary(a){
 return a.names.some(n=>ordinarySports.has(Mesa.norm(n))||familiarPlaces.has(Mesa.norm(n)))
}
function rankedOptions(q){
 const stored=rarityOrders.get(q);if(stored)return stored;
 const rare=q.a.map((a,i)=>({a,i,key:rarityHash(q.id+':candidate:'+Mesa.norm(a.names[0]))})).filter(({a})=>!ordinary(a))
  .sort((x,y)=>y.a.points-x.a.points||x.key-y.key);
 const candidates=rare.filter(x=>x.a.points>=80).slice(0,5);
 for(const entry of rare)if(candidates.length<Math.min(3,rare.length)&&entry.a.points>=65&&!candidates.includes(entry))candidates.push(entry);
 if(!candidates.length&&rare.length)candidates.push(rare[0]);
 if(!candidates.length&&q.a.length)candidates.push({i:0});
 rarityOrders.set(q,candidates);
 return candidates
}
function scoredQuestion(q,r){
 if(!q||q.sprint)return q;
 const board=rarityBoard(r);if(!board)return q;
 let cache=rarityVariants.get(q);
 if(!cache){cache=new Map();rarityVariants.set(q,cache)}
 if(cache.has(board))return cache.get(board);
 const choices=rankedOptions(q);
 if(!choices.length)return q;
 const seed=rarityHash(q.id+':'+board[0]),shift=rarityOccurrence(q.id,board);
 const gold=choices[(seed+shift)%choices.length].i;
 const a=q.a.map((answer,i)=>{
  const raw=answer.points;
  if(i===gold)return {...answer,points:100};
  let points=raw;
  if(ordinary(answer)&&raw>=80)points=52;
  else if(raw>=100)points=85;
  else if(!ordinary(answer)&&((raw>=43&&raw<=47)||(raw>=63&&raw<=67)||(raw>=78&&raw<=82))){
   // Nudge a small, fixed subset of borderline answers one adjacent tier.
   const tweak=rarityHash(q.id+':'+Mesa.norm(answer.names[0])+':'+board)%10;
   if(tweak===0)points=raw+4;
   if(tweak===1)points=raw-4;
  }
  return points===raw?answer:{...answer,points}
 });
 const scored={...q,a};cache.set(board,scored);return scored
}
