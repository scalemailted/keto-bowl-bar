import json,re
from pathlib import Path
foods=json.loads(Path('usda-data.js').read_text()[13:-2]); by={f['fdcId']:f for f in foods}
# Explicit description prefixes, selected preparation states; ambiguous products remain estimates.
pairs='''Chicken|Chicken, broilers or fryers, breast, meat only, cooked, roasted
Ground beef|Beef, ground, 85% lean meat / 15% fat, patty, cooked, broiled
Shrimp|Crustaceans, shrimp, mixed species, cooked
Salmon|Fish, salmon, Atlantic, farmed, cooked
Eggs|Egg, whole, raw, fresh
Bacon|Pork, cured, bacon, cooked, pan-fried
Avocado|Avocados, raw, all commercial varieties
Cheddar|Cheese, cheddar
Feta|Cheese, feta
Mozzarella|Cheese, mozzarella, whole milk
Blue cheese|Cheese, blue
Romaine|Lettuce, cos or romaine, raw
Spinach|Spinach, raw
Cabbage|Cabbage, raw
Cauliflower rice|Cauliflower, raw
Zucchini noodles|Squash, summer, zucchini, includes skin, raw
Zucchini|Squash, summer, zucchini, includes skin, raw
Bell pepper|Peppers, sweet, red, raw
Mushrooms|Mushrooms, white, raw
Broccoli|Broccoli, raw
Green onion|Onions, spring or scallions (includes tops and bulb), raw
Jalapeño|Peppers, jalapeno, raw
Cucumber|Cucumber, with peel, raw
Tomato|Tomatoes, red, ripe, raw, year round average
Olives|Olives, ripe, canned (small-extra large)
Celery|Celery, raw
Onion|Onions, raw
Okra|Okra, raw
Pickles|Pickles, cucumber, dill or kosher dill
Sesame seeds|Seeds, sesame seeds, whole, dried
Asparagus|Asparagus, raw
Parsley|Parsley, fresh
Basil|Basil, fresh
Sour cream|Cream, sour, cultured
Lime juice|Lime juice, raw
Lemon juice|Lemon juice, raw
Greek yogurt|Yogurt, Greek, plain, lowfat
Garlic|Garlic, raw
Butter|Butter, salted
Olive oil|Oil, olive, salad or cooking
Sesame oil|Oil, sesame, salad or cooking
Tamari|Soy sauce made from soy (tamari)
Ginger|Ginger root, raw
Parmesan|Cheese, parmesan, grated
Pine nuts|Nuts, pine nuts, dried
Mayonnaise|Salad dressing, mayonnaise, regular
Mustard|Mustard, prepared, yellow
Vinegar|Vinegar, distilled
Tomato paste|Tomato products, canned, paste, without salt added
Cider vinegar|Vinegar, cider
Tahini|Seeds, sesame butter, tahini, from roasted and toasted kernels
Coconut milk|Nuts, coconut milk, canned
Lemon|Lemons, raw, without peel
Mint|Spearmint, fresh
Swiss chard|Chard, swiss, raw
Kale|Kale, raw
Mustard greens|Mustard greens, raw
Collard greens|Collards, raw
Beet greens|Beet greens, raw
Arugula|Arugula, raw
Butter lettuce|Lettuce, butterhead (includes boston and bibb types), raw
Napa cabbage|Cabbage, chinese (pe-tsai), raw
Bok choy|Cabbage, chinese (pak-choi), raw
Kohlrabi|Kohlrabi, raw
Yellow squash|Squash, summer, crookneck and straightneck, raw
Yellow squash noodles|Squash, summer, crookneck and straightneck, raw
Riced broccoli|Broccoli, raw
Cauliflower|Cauliflower, raw
Green beans|Beans, snap, green, raw
Oyster mushrooms|Mushrooms, oyster, raw
Shiitake mushrooms|Mushrooms, shiitake, raw
Scallions|Onions, spring or scallions (includes tops and bulb), raw
Chives|Chives, raw
Shallot|Shallots, raw
Cilantro|Coriander (cilantro) leaves, raw
Radishes|Radishes, raw
Turnips|Turnips, raw
Eggplant|Eggplant, raw
Brussels sprouts|Brussels sprouts, raw
Portobello mushrooms|Mushrooms, portabella, raw
Cremini mushrooms|Mushrooms, brown, italian, or crimini, raw
Almonds|Nuts, almonds
Walnuts|Nuts, walnuts, english
Pecans|Nuts, pecans
Chia seeds|Seeds, chia seeds, dried
Pumpkin seeds|Seeds, pumpkin and squash seed kernels, dried
Cream cheese|Cheese, cream
Avocado oil|Oil, avocado
Coconut oil|Oil, coconut
Strawberries|Strawberries, raw
Blueberries|Blueberries, raw
Carrot|Carrots, raw
Dill|Spices, dill weed, dried
Paprika|Spices, paprika
Cumin|Spices, cumin seed
Garlic powder|Spices, garlic powder
Black pepper|Spices, pepper, black
Chili powder|Spices, chili powder
Oregano|Spices, oregano, dried
Coriander|Spices, coriander seed
Cinnamon|Spices, cinnamon, ground'''
m={}
for line in pairs.splitlines():
 n,d=line.split('|'); matches=[f for f in foods if f['state'].lower()==d.lower()]; matches=matches or [f for f in foods if f['state'].lower().startswith(d.lower()) and 'SR Legacy' in f['source']];
 if matches:m[n]=matches[0]['fdcId']
 else:print('unmatched',n,d)
Path('usda-map.js').write_text('const map82='+json.dumps(m)+';\n');print('mapped',len(m))
