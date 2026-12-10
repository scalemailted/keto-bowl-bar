// Generic approximate values per 100 g edible weight; not a verified USDA extract.
// kcal, protein, total carbohydrate, fiber, fat, sodium mg, grams per tbsp
const seed8=`Chicken|165|31|0|0|3.6|74|9
Ground beef|250|26|0|0|17|75|9
Shrimp|99|24|0.2|0|0.3|111|9
Steak|217|27|0|0|12|60|9
Salmon|206|22|0|0|12|61|9
Italian sausage|344|19|1.5|0|29|850|9
Pulled pork|260|26|0|0|17|65|9
Eggs|143|12.6|0.7|0|9.5|142|15
Pasteurized eggs|143|12.6|0.7|0|9.5|142|15
Bacon|541|37|1.4|0|42|1717|8
Avocado|160|2|8.5|6.7|14.7|7|9
Cheddar|403|25|1.3|0|33|621|7
Feta|265|14|3.9|0|21|1139|9
Mozzarella|300|22|2.2|0|22|627|7
Blue cheese|353|21|2.3|0|29|1146|8
Romaine|17|1.2|3.3|2.1|0.3|8|3
Spinach|23|2.9|3.6|2.2|0.4|79|2
Cabbage|25|1.3|5.8|2.5|0.1|18|5.6
Cauliflower rice|25|1.9|5|2|0.3|30|7
Zucchini noodles|17|1.2|3.1|1|0.3|8|7
Zucchini|17|1.2|3.1|1|0.3|8|7
Bell pepper|31|1|6|2.1|0.3|4|9
Mushrooms|22|3.1|3.3|1|0.3|5|4.4
Broccoli|34|2.8|6.6|2.6|0.4|33|5.7
Green onion|32|1.8|7.3|2.6|0.2|16|6
Jalapeño|29|0.9|6.5|2.8|0.4|3|6
Cucumber|15|0.7|3.6|0.5|0.1|2|7
Tomato|18|0.9|3.9|1.2|0.2|5|11
Olives|115|0.8|6.3|3.2|11|735|8
Celery|14|0.7|3|1.6|0.2|80|6
Onion|40|1.1|9.3|1.7|0.1|4|10
Okra|33|1.9|7.5|3.2|0.2|7|6
Pickles|12|0.5|2.4|1|0.3|809|10
Seaweed|35|5.8|5.1|0.3|0.3|48|2
Sesame seeds|573|17.7|23.4|11.8|49.7|11|9
Asparagus|20|2.2|3.9|2.1|0.1|2|8
Parsley|36|3|6.3|3.3|0.8|56|4
Pickled turnips|25|0.8|5|1.8|0.1|700|8
Basil|23|3.2|2.7|1.6|0.6|4|2.5
Sour cream|198|2.4|4.6|0|19|31|12
Lime juice|25|0.4|8.4|0.4|0.1|2|15
Lemon juice|22|0.4|6.9|0.3|0.2|1|15
Greek yogurt|73|10|3.9|0|2|34|15
Garlic|149|6.4|33|2.1|0.5|17|8
Butter|717|0.9|0.1|0|81|643|14
Olive oil|884|0|0|0|100|0|13.5
Sesame oil|884|0|0|0|100|0|13.6
Tamari|60|10.5|5.6|0.8|0.1|5586|18
Rice vinegar|18|0|0.1|0|0|2|15
Ginger|80|1.8|17.8|2|0.8|13|6
Parmesan|431|38|4.1|0|29|1529|5
Pine nuts|673|13.7|13.1|3.7|68|2|8
Mayonnaise|680|1|0.6|0|75|635|14
Mustard|60|3.7|5.8|4|3.3|1100|15
Vinegar|18|0|0.04|0|0|2|15
Hot sauce|12|0.5|2|0.3|0.1|2600|15
Tomato paste|82|4.3|19|4.1|0.5|59|16
Cider vinegar|21|0|0.9|0|0|5|15
Tahini|595|17|21|9.3|54|115|15
Coconut milk|197|2|2.8|0|21|13|15
Thai curry paste|100|3|15|3|3|3000|15
Lemon|29|1.1|9.3|2.8|0.3|2|10
Mint|44|3.3|8.4|6.8|0.7|30|2
Swiss chard|19|1.8|3.7|1.6|0.2|213|2.3
Kale|35|2.9|4.4|4.1|1.5|53|4
Mustard greens|27|2.9|4.7|3.2|0.4|20|3.5
Collard greens|32|3|5.4|4|0.6|17|3.5
Beet greens|22|2.2|4.3|3.7|0.1|226|2.5
Arugula|25|2.6|3.7|1.6|0.7|27|1.3
Butter lettuce|13|1.4|2.2|1.1|0.2|5|3
Mixed greens|20|1.8|3.5|2|0.3|30|3
Napa cabbage|16|1.2|3.2|1.2|0.2|9|5
Bok choy|13|1.5|2.2|1|0.2|65|4.4
Kohlrabi|27|1.7|6.2|3.6|0.1|20|8
Yellow squash|16|1.2|3.4|1.1|0.2|2|7
Yellow squash noodles|16|1.2|3.4|1.1|0.2|2|7
Riced broccoli|34|2.8|6.6|2.6|0.4|33|6
Poblano pepper|20|0.9|4.6|1.7|0.2|3|8
Sweet pepper|31|1|6|2.1|0.3|4|9
Broccolini|35|3|6|3|0.4|30|6
Cauliflower|25|1.9|5|2|0.3|30|7
Green beans|31|1.8|7|2.7|0.2|6|7
Oyster mushrooms|33|3.3|6.1|2.3|0.4|18|5
Shiitake mushrooms|34|2.2|6.8|2.5|0.5|9|5
English cucumber|15|0.7|3.6|0.5|0.1|2|7
Persian cucumber|15|0.7|3.6|0.5|0.1|2|7
Cherry tomatoes|18|0.9|3.9|1.2|0.2|5|10
Turkey breast|135|30|0|0|1|52|9
Ground turkey|203|27|0|0|10|80|9
Trout|168|24|0|0|7|52|9
Goat cheese|364|22|0.1|0|30|515|8
Scallions|32|1.8|7.3|2.6|0.2|16|6
Chives|30|3.3|4.4|2.5|0.7|3|3
Shallot|72|2.5|16.8|3.2|0.1|12|10
Cilantro|23|2.1|3.7|2.8|0.5|46|2
Scallops|111|20|5.4|0|0.8|667|9
Radishes|16|0.7|3.4|1.6|0.1|39|7
Turnips|28|0.9|6.4|1.8|0.1|67|8
Eggplant|25|1|5.9|3|0.2|2|5
Brussels sprouts|43|3.4|9|3.8|0.3|25|6
Portobello mushrooms|22|2.1|3.9|1.3|0.4|9|5
Cremini mushrooms|22|2.5|4.3|0.6|0.1|6|5
Tofu|144|17|2.8|2.3|9|14|9
Cod|105|23|0|0|0.9|78|9
Tuna|132|29|0|0|1|47|9
Chicken thighs|209|26|0|0|11|84|9
Lamb|258|25|0|0|17|65|9
Pork loin|242|27|0|0|14|62|9
Almonds|579|21|22|12.5|50|1|9
Walnuts|654|15|14|6.7|65|2|7
Pecans|691|9|14|9.6|72|0|7
Chia seeds|486|17|42|34|31|16|12
Pumpkin seeds|559|30|11|6|49|7|9
Cream cheese|350|6|5.5|0|34|314|14
Avocado oil|884|0|0|0|100|0|14
Coconut oil|892|0|0|0|100|0|14
Strawberries|32|0.7|7.7|2|0.3|1|10
Blueberries|57|0.7|14.5|2.4|0.3|1|9
Rice|130|2.7|28|0.4|0.3|1|10
Potato|87|1.9|20|1.8|0.1|4|10
Carrot|41|0.9|9.6|2.8|0.2|69|8
Sweet potato|90|2|21|3.3|0.2|36|10`;
const catalog8=Object.fromEntries(seed8.split('\n').map(l=>{let [name,...a]=l.split('|');let [cal,protein,carbs,fiber,fat,sodium,tbsp]=a.map(Number);return [name,{cal,protein,carbs,fiber,fat,sodium,tbsp,source:'Generic approximate estimate (not verified)',state:'raw or as sold'}]}));
for(let n of spiceNames){catalog8[n]={cal:300,protein:10,carbs:55,fiber:25,fat:10,sodium:null,tbsp:7,source:'Approximate spice placeholder; verify label',state:'dried'}}
for(let n of ['Chicken','Ground beef','Shrimp','Steak','Salmon','Italian sausage','Pulled pork','Turkey breast','Ground turkey','Trout','Scallops','Cod','Tuna','Chicken thighs','Lamb','Pork loin','Rice','Potato','Sweet potato','Bacon'])catalog8[n].state='cooked';
const each8={'Eggs':50,'Pasteurized eggs':50,'Avocado':150,'Lemon':58};let overrides8=read('dictionaryV8',{}),favorites8=read('favoritesV8',{});const fields8=['cal','protein','carbs','fiber','fat','sodium','tbsp'];
function record8(n){return overrides8[n]||catalog8[n]}
function grams8(n,u){let r=record8(n);if(!r)return null;return ({'oz':28.3495,'oz cooked':28.3495,'g':1,'tbsp':r.tbsp,'tsp':r.tbsp==null?null:r.tbsp/3,'cup':r.tbsp==null?null:r.tbsp*16,'each':r.each??each8[n],'clove':n==='Garlic'?3:null,'strips':n==='Bacon'?8:null})[u]??null}
const keys8=['cal','protein','net','fat','fiber','carbs','sodium'];
function macros8(rows){let v=keys8.map(()=>0),unknown=[],missing=new Set();for(let [n,q,u] of rows){if(q<=0)continue;let r=record8(n),g=grams8(n,u);if(!r||!(g>0)){unknown.push(n);keys8.forEach((_,i)=>missing.add(i));continue}let a=[r.cal,r.protein,r.carbs==null||r.fiber==null?null:Math.max(0,r.carbs-r.fiber),r.fat,r.fiber,r.carbs,r.sodium];a.forEach((x,i)=>{if(x==null)missing.add(i);else v[i]+=x*q*g/100});}return {v,unknown,missing:[...missing]}}
macros=macros8;
// Keep legacy consumers on the same catalog, with explicit per-unit conversions.
bowlNutrition=function(id){let rows=groceryRows([id]).map(r=>[r.n,r.q/(servings*portionFactor()),r.u]);return macros8(rows)};
function persist8(){localStorage.setItem('dictionaryV8',JSON.stringify(overrides8));optResult=null;revalidate8()}
function revalidate8(){for(let [id,people] of Object.entries(personal)){let r=recipes.find(x=>x.id===id);if(!r)continue;for(let i of [0,1]){let s=people[i];if(!s)continue;let rows=model7(r,i),out=solve7(rows,s.targets,s.locks);if(out.ok){s.f=out.f;s.signature=signature7(rows);delete s.invalid}else{s.invalid=true}}}save7()}
const applied8=applied7;applied7=function(r,i){let s=applied8(r,i);return s&&!s.invalid?s:null};
let dictSearch8='',selected8='';function dictionaryPage(){app.innerHTML=`<h1>Ingredient dictionary</h1><p>Nutrition per 100 g edible weight. Generic estimates are editable; check actual labels. Unknown values stay unknown.</p><input type="search" placeholder="Search ingredients" id="dictSearch" value="${esc(dictSearch8)}"><button onclick="edit8('')">Add custom ingredient</button><div id="dictList"></div><section id="dictEdit"></section>`;document.getElementById('dictSearch').oninput=e=>{dictSearch8=e.target.value;list8()};list8();if(selected8)edit8(selected8)}
function list8(){let names=[...new Set([...Object.keys(catalog8),...Object.keys(verified81),...Object.keys(overrides8)])].sort().filter(n=>n.toLowerCase().includes(dictSearch8.toLowerCase()));document.getElementById('dictList').innerHTML=`<p>${names.length} ingredients</p>`+names.map(n=>{let r=record8(n);return `<div class="line"><span><strong>${esc(n)}</strong><br><small>${esc(r.state)} · ${esc(r.source)} · ${r.carbs==null||r.fiber==null?'unknown':(r.carbs-r.fiber).toFixed(2)+' g net carbs / 100 g'}</small></span><button class="secondary" data-n="${esc(n)}" onclick="edit8(this.dataset.n)">Edit</button><button data-n="${esc(n)}" onclick="market8(this.dataset.n)">+ Market</button></div>`}).join('')}
function market8(n){if(!market.includes(n))market.push(n);persistG();alert(n+' added to market list. Enter quantities in Groceries or Optimizer.')}
function edit8(n){selected8=n;let r=record8(n)||{};let el=document.getElementById('dictEdit');el.innerHTML=`<h2>${n?esc(n):'New ingredient'}</h2><form id="dictForm"><label>Name <input name="name" required maxlength="80" value="${esc(n)}" ${n?'readonly':''}></label><label>Preparation state <input name="state" value="${esc(r.state||'raw')}"></label><label>Source / brand <input name="source" value="${esc(r.source||'User label')}"></label>${fields8.map((k,i)=>`<label>${['Calories (kcal)','Protein (g)','Total carbs (g)','Fiber (g)','Fat (g)','Sodium (mg)','Grams per tablespoon'][i]} <input name="${k}" type="number" min="0" step="any" value="${r[k]??''}"></label>`).join('')}<label>Grams per whole item (optional) <input name="each" type="number" min="0" step="any" value="${r.each??each8[n]??''}"></label><button>Save nutrition</button>${catalog8[n]?'<button type="button" class="secondary" onclick="restore8()">Restore generic</button>':''}</form>`;el.scrollIntoView({block:'start'});document.getElementById('dictForm').onsubmit=e=>{e.preventDefault();let d=new FormData(e.target),name=d.get('name').trim();if(!name||['__proto__','constructor','prototype'].includes(name))return;let a={state:d.get('state'),source:d.get('source')};for(let k of [...fields8,'each'])a[k]=d.get(k)===''?null:Number(d.get(k));if(a.fiber!=null&&a.carbs!=null&&a.fiber>a.carbs)return alert('Fiber cannot exceed total carbohydrates.');overrides8[name]=a;persist8();selected8=name;dictionaryPage()}}
function restore8(){delete overrides8[selected8];persist8();dictionaryPage()}
for(let [n,a] of Object.entries({'Spinach':['Mustard greens','Collard greens','Beet greens'],'Kale':['Swiss chard','Mustard greens'],'Mushrooms':['Cremini mushrooms','Portobello mushrooms'],'Chicken':['Chicken thighs'],'Salmon':['Cod','Tuna']}))alternatives[n]=[...new Set([...(alternatives[n]||[]),...a])];
const render8=render;render=function(){if(location.hash==='#dictionary')dictionaryPage();else render8()};
const snap8=snapshot;snapshot=()=>({...snap8(),dictionary:overrides8});const imp8=importSnapshot;importSnapshot=function(){let s=pendingSnapshot;imp8();if(s&&pendingSnapshot===null){overrides8={};for(let [n,r] of Object.entries(s.dictionary||{})){if(!n||['__proto__','constructor','prototype'].includes(n)||!r||typeof r!=='object')continue;if(fields8.every(k=>r[k]==null||Number.isFinite(r[k])&&r[k]>=0)&&!(r.fiber>r.carbs))overrides8[n]={...Object.fromEntries([...fields8,'each'].map(k=>[k,Number.isFinite(r[k])&&r[k]>=0?r[k]:null])),state:String(r.state||''),source:String(r.source||'')};}persist8();render()}};
