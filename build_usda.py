import csv,io,zipfile,json,glob,re,collections
from pathlib import Path
root=Path('..'); z=zipfile.ZipFile(next(root.glob('*sr*csv*')))
def table(n): return csv.DictReader(io.TextIOWrapper(z.open(next(x for x in z.namelist() if x.endswith('/'+n+'.csv'))),encoding='utf-8-sig'))
ids={1008:'cal',1003:'protein',1005:'carbs',1079:'fiber',1004:'fat',1093:'sodium',2000:'sugar',1258:'sat',2047:'energyGeneral',2048:'energySpecific'}
foods={int(r['fdc_id']):dict(fdcId=int(r['fdc_id']),state=r['description'],source='USDA SR Legacy April 2018',portions=[]) for r in table('food')}
for r in table('food_nutrient'):
 k=ids.get(int(r['nutrient_id'])); f=foods.get(int(r['fdc_id']));
 if k and f is not None and r['amount']: f[k]=float(r['amount'])
units={r['id']:r['name'] for r in table('measure_unit')}
for r in table('food_portion'):
 f=foods.get(int(r['fdc_id']));
 if f is not None and r['gram_weight']: f['portions'].append([r['amount'],r['modifier'] or r['portion_description'] or units.get(r['measure_unit_id'],''),float(r['gram_weight'])])
z=zipfile.ZipFile(next(root.glob('*foundation*json*')))
for r in json.load(z.open(z.namelist()[0]))['FoundationFoods']:
 f=dict(fdcId=r['fdcId'],state=r['description'],source='USDA Foundation Foods October 2026',portions=[])
 for a in r['foodNutrients']:
  k=ids.get(a['nutrient']['id']);
  if k and 'amount' in a:f[k]=a['amount']
 for p in r.get('foodPortions',[]):
  if p.get('gramWeight'):f['portions'].append([p.get('amount',1),p.get('modifier') or p.get('portionDescription') or p.get('measureUnit',{}).get('name',''),p['gramWeight']])
 if 'cal' not in f:f['cal']=f.get('energySpecific',f.get('energyGeneral'))
 foods[f['fdcId']]=f
for f in foods.values():
 for k in ['cal','protein','carbs','fiber','fat','sodium','sugar','sat']:f.setdefault(k,None)
 if f['fiber'] is not None and f['carbs'] is not None and f['fiber']>f['carbs']:f['fiber']=None
Path('usda-data.js').write_text('const usda82='+json.dumps(list(foods.values()),separators=(',',':'))+';\n')
# Print candidate descriptions for manual mapping
for f in foods.values():
 if re.match(r'^(Spinach|Chard|Mustard greens|Collards|Kale|Spices,|Chicken, broilers or fryers, breast|Beef, ground, 85%|Avocados|Lettuce, cos|Peppers, sweet, red|Cheese, cheddar|Sour cream|Yogurt, Greek|Garlic, raw|Egg, whole|Mushrooms, white|Cabbage, raw|Cauliflower, raw)',f['state'],re.I):print(f['fdcId'],f['state'])
print('TOTAL',len(foods))
