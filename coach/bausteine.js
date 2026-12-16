/* MenoRebel-Bausteinliste (Vorschau). Werte pro 100 g, gerundete Durchschnittswerte.
   p = Protein g, f = Ballaststoffe g, k = kcal, g = typische Portion in g
   t = Geschmack: s süß, h herzhaft, b beides
   x = enthält: fl Fleisch, fi Fisch, mi Milch (Laktose), ei Ei, gl Gluten, sm sonstige Tierprodukte
   c = Gruppe: P Proteinquelle, B Ballaststoff-Bringer, G Gemüse, O Obst, N Nüsse & Samen */
window.BAUSTEINE=[
 {id:'skyr',n:'Skyr natur',p:11,f:0,k:63,g:150,t:'s',x:['mi'],c:'P'},
 {id:'quark',n:'Magerquark',p:12,f:0,k:67,g:150,t:'b',x:['mi'],c:'P'},
 {id:'huetten',n:'Hüttenkäse',p:12,f:0,k:98,g:100,t:'b',x:['mi'],c:'P'},
 {id:'joggr',n:'Joghurt griechische Art 2 %',p:9,f:0,k:75,g:150,t:'s',x:['mi'],c:'P'},
 {id:'harzer',n:'Harzer Käse',p:30,f:0,k:125,g:50,t:'h',x:[],c:'P'},
 {id:'feta',n:'Feta',p:17,f:0,k:260,g:30,t:'h',x:['mi'],c:'P'},
 {id:'ei',n:'Eier (2 Stück)',p:13,f:0,k:155,g:120,t:'h',x:['ei'],c:'P'},
 {id:'tofu',n:'Tofu natur',p:14,f:1.5,k:130,g:150,t:'h',x:[],c:'P'},
 {id:'edamame',n:'Edamame (TK, ohne Schote)',p:11,f:5,k:120,g:100,t:'h',x:[],c:'P'},
 {id:'linsen',n:'Linsen, gekocht',p:9,f:8,k:116,g:150,t:'h',x:[],c:'P'},
 {id:'kicher',n:'Kichererbsen (Dose, abgetropft)',p:7,f:6,k:120,g:120,t:'h',x:[],c:'P'},
 {id:'kidney',n:'Kidneybohnen (Dose, abgetropft)',p:8,f:6,k:115,g:120,t:'h',x:[],c:'P'},
 {id:'huhn',n:'Hähnchenbrust (roh gewogen)',p:23,f:0,k:110,g:125,t:'h',x:['fl'],c:'P'},
 {id:'pute',n:'Putenbrust (roh gewogen)',p:24,f:0,k:107,g:125,t:'h',x:['fl'],c:'P'},
 {id:'thun',n:'Thunfisch im eigenen Saft',p:25,f:0,k:110,g:100,t:'h',x:['fi'],c:'P'},
 {id:'lachs',n:'Lachs',p:20,f:0,k:200,g:125,t:'h',x:['fi'],c:'P'},
 {id:'garnelen',n:'Garnelen',p:18,f:0,k:85,g:100,t:'h',x:['fi'],c:'P'},
 {id:'hummus',n:'Hummus',p:7,f:5,k:230,g:50,t:'h',x:[],c:'P'},

 {id:'hafer',n:'Haferflocken',p:13.5,f:10,k:370,g:30,t:'s',x:['gl'],c:'B'},
 {id:'haferkleie',n:'Haferkleie',p:17,f:15,k:250,g:20,t:'s',x:['gl'],c:'B'},
 {id:'lein',n:'Leinsamen, geschrotet',p:20,f:30,k:480,g:10,t:'b',x:[],c:'B'},
 {id:'chia',n:'Chiasamen',p:17,f:34,k:490,g:10,t:'b',x:[],c:'B'},
 {id:'flohsamen',n:'Flohsamenschalen (mit viel Wasser)',p:2,f:80,k:200,g:5,t:'b',x:[],c:'B'},
 {id:'roggenbrot',n:'Roggenvollkornbrot (1 Scheibe)',p:7,f:8,k:190,g:50,t:'h',x:['gl'],c:'B'},
 {id:'knaecke',n:'Roggen-Knäckebrot (2 Scheiben)',p:9,f:16,k:330,g:20,t:'h',x:['gl'],c:'B'},
 {id:'vknudeln',n:'Vollkornnudeln, gekocht',p:6,f:4,k:150,g:150,t:'h',x:['gl'],c:'B'},
 {id:'quinoa',n:'Quinoa, gekocht',p:4.4,f:2.8,k:120,g:150,t:'h',x:[],c:'B'},
 {id:'kartoffel',n:'Kartoffeln, gekocht',p:2,f:2,k:75,g:200,t:'h',x:[],c:'B'},

 {id:'brokkoli',n:'Brokkoli',p:3.5,f:3,k:34,g:200,t:'h',x:[],c:'G'},
 {id:'rosenkohl',n:'Rosenkohl',p:4.5,f:4.4,k:43,g:150,t:'h',x:[],c:'G'},
 {id:'erbsen',n:'Erbsen (TK)',p:5.5,f:5,k:80,g:100,t:'h',x:[],c:'G'},
 {id:'spinat',n:'Spinat',p:2.9,f:2.2,k:23,g:150,t:'h',x:[],c:'G'},
 {id:'gruenkohl',n:'Grünkohl',p:4.3,f:4.1,k:49,g:150,t:'h',x:[],c:'G'},
 {id:'blumenkohl',n:'Blumenkohl',p:2,f:2,k:25,g:200,t:'h',x:[],c:'G'},
 {id:'moehren',n:'Möhren',p:0.9,f:2.8,k:41,g:100,t:'h',x:[],c:'G'},
 {id:'paprika',n:'Paprika',p:1,f:2,k:31,g:150,t:'h',x:[],c:'G'},
 {id:'champignons',n:'Champignons',p:3,f:1.5,k:22,g:150,t:'h',x:[],c:'G'},
 {id:'sauerkraut',n:'Sauerkraut',p:1.5,f:2.5,k:20,g:150,t:'h',x:[],c:'G'},
 {id:'tomaten',n:'Tomaten',p:0.9,f:1.2,k:18,g:150,t:'h',x:[],c:'G'},
 {id:'rucola',n:'Rucola',p:2.6,f:1.6,k:25,g:50,t:'h',x:[],c:'G'},

 {id:'himbeeren',n:'Himbeeren (TK)',p:1.2,f:6.5,k:52,g:100,t:'s',x:[],c:'O'},
 {id:'brombeeren',n:'Brombeeren (TK)',p:1.4,f:5.3,k:43,g:100,t:'s',x:[],c:'O'},
 {id:'heidelbeeren',n:'Heidelbeeren',p:0.7,f:2.4,k:57,g:100,t:'s',x:[],c:'O'},
 {id:'birne',n:'Birne',p:0.4,f:3.1,k:57,g:150,t:'s',x:[],c:'O'},
 {id:'apfel',n:'Apfel',p:0.3,f:2.4,k:52,g:150,t:'s',x:[],c:'O'},
 {id:'kiwi',n:'Kiwi',p:1.1,f:3,k:61,g:100,t:'s',x:[],c:'O'},
 {id:'banane',n:'Banane',p:1.1,f:2.6,k:89,g:100,t:'s',x:[],c:'O'},

 {id:'mandeln',n:'Mandeln',p:21,f:12.5,k:580,g:15,t:'b',x:[],c:'N'},
 {id:'walnuss',n:'Walnüsse',p:15,f:6.7,k:654,g:15,t:'b',x:[],c:'N'},
 {id:'kuerbiskerne',n:'Kürbiskerne',p:30,f:6,k:560,g:15,t:'b',x:[],c:'N'},
 {id:'hanf',n:'Hanfsamen, geschält',p:31,f:4,k:553,g:15,t:'b',x:[],c:'N'},
 {id:'erdnussmus',n:'Erdnussmus',p:25,f:8,k:600,g:15,t:'b',x:[],c:'N'},
 {id:'avocado',n:'Avocado',p:2,f:6.7,k:160,g:50,t:'h',x:[],c:'N'}
];
/* Tausch-Ideen: Stichwort im Produktnamen -> Idee */
window.TAUSCH=[
 [/fruchtjoghurt|fruchtquark|joghurt.*(erdbeer|kirsch|pfirsich|vanille)|(erdbeer|kirsch|pfirsich|vanille).*joghurt/i,'Skyr oder Magerquark natur mit 100 g Beeren: mehr Protein, die Süße kommt vom Obst.'],
 [/müsli|muesli|granola|crunch|cornflakes|frühstücksflocken/i,'Selbst gemischt: Haferflocken, ein paar Nüsse und Beeren. So bestimmst du den Zucker.'],
 [/riegel|\bbar\b/i,'Eine Handvoll Mandeln und ein Becher Skyr: satt für länger.'],
 [/saft|smoothie|nektar/i,'Ganzes Obst statt Saft: gleiche Süße, dazu die Ballaststoffe.'],
 [/toast|weißbrot|weizenbrötchen|baguette|ciabatta/i,'Roggenvollkornbrot oder Knäckebrot bringen deutlich mehr Ballaststoffe.'],
 [/^(?!.*vollkorn)(?!.*linsen)(?!.*kichererbsen).*(spaghetti|nudeln|pasta|penne|fusilli)/i,'Vollkorn-, Linsen- oder Kichererbsennudeln: mehr Ballaststoffe, oft auch mehr Protein.'],
 [/pudding|dessert|grießbrei|milchreis/i,'Magerquark mit etwas Kakao und Beeren: cremig, mit deutlich mehr Protein.'],
 [/chips|flips|cracker/i,'Edamame oder geröstete Kichererbsen: knuspern mit Protein und Ballaststoffen.']
];
