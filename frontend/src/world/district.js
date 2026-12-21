// Decorative expanded neighborhood, independent of inventory/ledger.
// Stalls are renderer-only. Supplies are accessible only in the indoor scene.
export const DISTRICT_STALLS=[
 {id:'pho',name:'Phở',at:[-12,-4],vendor:[-10.75,-4.2],variant:9},
 {id:'che',name:'Chè',at:[-13,1],vendor:[-11.75,.8],variant:10},
 {id:'corn',name:'Bắp nướng',at:[4,-12],vendor:[5.3,-12.15],variant:12},
 {id:'rolls',name:'Bánh cuốn',at:[10,-10],vendor:[11.25,-10.2],variant:11},
 {id:'coconut',name:'Dừa tươi',at:[17,11],vendor:[18.25,10.8],variant:10}
];
export const DISTRICT_WALKS=[
 {id:'west-circuit-a',variant:2,points:[[-15,-5],[-15,.2],[-14.5,.2],[-14.5,-5],[-15,-5]],speed:.67,phase:2.4,stop:0},
 {id:'west-circuit-b',variant:6,points:[[-10,3],[-6,3],[-6,6],[-10,6],[-10,3]],speed:.62,phase:3,stop:0},
 {id:'north-market',variant:0,points:[[2,-13.6],[8,-13.6],[8,-12.8],[2,-12.8],[2,-13.6]],speed:.72,phase:3.3,stop:0},
 {id:'north-garden',variant:4,points:[[8,-8.3],[12,-8.3],[12,-6.7],[8,-6.7],[8,-8.3]],speed:.54,phase:2.2,stop:0},
 {id:'east-circuit',variant:1,points:[[15.7,7],[15.7,12.8],[16.3,12.8],[16.3,7],[15.7,7]],speed:.66,phase:3.1,stop:0},
 {id:'east-market',variant:7,points:[[19.7,11],[22,11],[22,14],[19.7,14],[19.7,11]],speed:.58,phase:4.2,stop:0},
 {id:'shop-path',variant:5,points:[[12.6,-3],[12.6,2],[11.9,2],[11.9,-3],[12.6,-3]],speed:.7,phase:5,stop:0},
 {id:'upper-plaza',variant:3,points:[[1,-6.3],[4.2,-6.3],[4.2,-5.8],[1,-5.8],[1,-6.3]],speed:.7,phase:2.6,stop:0}
];
export const DISTRICT_DECOR=[
 ['tree',-16,-7],['tree',-16,3],['tree',-11,6],['tree',-8,-6.5],['tree',-9,7.4],['tree',-17,-1],
 ['tree',-2,-15],['tree',4,-16],['tree',11,-15],['tree',14,-9],['tree',14,-6],
 ['tree',23,10],['tree',23,15],['tree',19,17],['tree',17,6],['tree',21,6],['tree',15,15],
 ['planter',-12.7,-5.3],['planter',-13.7,2.1],['planter',-9.2,5.4],['planter',3,-13.7],
 ['planter',9,-11.5],['planter',14,-7],['planter',17.8,12.9],['planter',20.8,14.7],
 ['planter',10.8,-2.3],['lamp',-14,-3.2],['lamp',-9.5,3.7],['lamp',6.8,-11],['lamp',12.8,-8.8],
 ['lamp',19,9.4],['lamp',22.5,13.7],['bench',-11.2,5],['bench',1.3,-12.1],['bench',12,-12.3],['bench',20.5,15.2]
].map(([kind,x,y])=>({id:'world.park.'+kind,at:[x,y],depth:x+y}));
