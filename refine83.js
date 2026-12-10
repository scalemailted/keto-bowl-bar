// Signature recipe portions per person; all downstream component calculations use these.
const changes83={
'3':{q:{Tomato:[2,'tbsp'],Cucumber:[3,'tbsp'],Romaine:[30,'tbsp']}},
'5':{add:['Spinach'],q:{'Cauliflower rice':[5,'tbsp'],Spinach:[28,'tbsp'],'Bell pepper':[2,'tbsp'],Onion:[.5,'tbsp'],Celery:[6,'tbsp'],Okra:[4,'tbsp']}},
'6':{q:{'Zucchini noodles':[12,'tbsp'],Spinach:[24,'tbsp'],Mushrooms:[6,'tbsp']}},
'8':{add:['Romaine'],q:{'Cauliflower rice':[12,'tbsp'],Romaine:[16,'tbsp']}},
'9':{q:{'Cauliflower rice':[16,'tbsp'],Spinach:[16,'tbsp']}},
'10':{add:['Romaine'],q:{Cabbage:[16,'tbsp'],Romaine:[12,'tbsp']}},
'11':{add:['Romaine'],q:{Cabbage:[8,'tbsp'],Romaine:[24,'tbsp'],'Bell pepper':[1.5,'tbsp']}},
'14':{add:['Romaine'],q:{Cabbage:[12,'tbsp'],Romaine:[16,'tbsp'],'Pickled turnips':[2,'tbsp']}},
'15':{add:['Bok choy'],q:{'Cauliflower rice':[1,'tbsp'],'Bok choy':[36,'tbsp'],Cabbage:[2,'tbsp'],'Bell pepper':[1,'tbsp'],Zucchini:[4,'tbsp']}},
'20':{add:['Spinach'],q:{'Cauliflower rice':[8,'tbsp'],Spinach:[24,'tbsp'],'Bell pepper':[2,'tbsp']}}
};
for(const r of recipes){const c=changes83[r.id];if(!c)continue;r.quantities83=c.q;r.toppings.push(...(c.add||[]));}
prep['Bok choy']=['Wash thoroughly, chop stems and leaves separately; sauté stems first, then leaves.','4–6 min'];
finishParts['3']=[['Oregano',1,'tsp'],['Lemon zest',1,'tsp']];catalog8['Lemon zest']=reference82(167749,{tbsp:6});
sauceParts['BBQ sauce']=[['Tomato paste',1,'tbsp'],['Cider vinegar',1.5,'tbsp'],['Mustard',1,'tsp'],['Smoked paprika',.5,'tsp'],['Garlic powder',.25,'tsp']];
sauces['BBQ sauce']='Simmer 1 tbsp no-sugar-added tomato paste, 1½ tbsp cider vinegar, 1 tsp mustard, ½ tsp smoked paprika, ¼ tsp garlic powder and 2 tbsp water for 5 minutes. Season to taste.';
// Canned coconut milk has missing fiber. Use a conservative zero-fiber assumption, explicitly labeled, not a USDA measurement.
const coconut83=catalog8['Coconut milk'];if(coconut83.fiber==null&&coconut83.carbs!=null)catalog8['Coconut milk']={...coconut83,fiber:0,source:coconut83.source+'; fiber assumed zero for conservative net-carb estimate'};
// Repair rounding excess by searching adjacent gram steps; never approve a violated goal.
const solve83old=solve7;
solve7=function(rows,targets,locks){let out=solve83old(rows,targets,locks);if(out.ok)return out;let goals=structuredClone(targets);if(goals[2]?.mode==='max')goals[2].value=Math.max(0,goals[2].value-margin81);function evalF(f){let m=macros8(scaled7(rows,f)),bad=m.unknown.length||Object.keys(goals).some(k=>m.missing.includes(+k));let loss=Object.entries(goals).reduce((s,[k,t])=>{let d=m.v[k]-t.value,e=t.mode==='max'?Math.max(0,d):t.mode==='min'?Math.max(0,-d):Math.max(0,Math.abs(d)-Math.max(t.value,1)*.01);return s+e/Math.max(1,t.value)},0);return {m,loss,ok:!bad&&loss<1e-10}}let cur=evalF(out.f);for(let pass=0;pass<100&&!cur.ok;pass++){let best=null;for(let g of Object.keys(out.f)){if(locks.includes(g))continue;let x=rows.find(r=>r.g===g),w=x.q*grams8(x.n,x.u);if(!(w>0))continue;for(let d of [-1,1]){let f={...out.f,[g]:Math.max(x.min,Math.min(x.max,out.f[g]+d/w))},e=evalF(f);if(e.loss<cur.loss-1e-12&&(!best||e.loss<best.e.loss))best={f,e}}}if(!best)break;out.f=best.f;cur=best.e}out.v=cur.m.v;out.ok=cur.ok;return out};
// Invalid saved configurations must not silently be used.
const applied83=applied7;applied7=function(r,i){let s=applied83(r,i);return s?.invalid?null:s};
