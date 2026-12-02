export const photo = (id: string, width=1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
export const images = {
 hero: photo('photo-1515377905703-c4788e51af15',1600),
 hair: photo('photo-1562322140-8baeececf3df'),
 nails: photo('photo-1604654894610-df63bc536371'),
 facial: photo('photo-1570172619644-dfd03ed5d881'),
 makeup: photo('photo-1487412947147-5cebf100ffc2'),
 massage: photo('photo-1544161515-4ab6ce6db874'),
 interior: photo('photo-1600948836101-f9ffda59d250'),
 brows: photo('photo-1583001931096-959e9a1a6223'),
 waxing: photo('photo-1519823551278-64ac92734fb1'),
};
export const categories=['All treatments','Hair','Nails','Facials','Brows & lashes','Makeup','Waxing','Body & massage'];
export type Service={id:string;name:string;category:string;description:string;duration:number;price:number;image:string;active:boolean};
export const demoServices:Service[]=[
 {id:'hair-cut',name:'The signature cut & finish',category:'Hair',description:'A considered cut, nourishing wash and beautifully finished style, tailored to you.',duration:60,price:480,image:images.hair,active:true},
 {id:'hair-colour',name:'Colour consultation & refresh',category:'Hair',description:'A personalised colour refresh with a consultation and conditioning finish. Final quote depends on hair length.',duration:120,price:950,image:images.hair,active:true},
 {id:'nails-gel',name:'The perfect gel manicure',category:'Nails',description:'Precise shaping, gentle cuticle care and a long-wearing colour you love.',duration:60,price:320,image:images.nails,active:true},
 {id:'nails-pedi',name:'Luxury spa pedicure',category:'Nails',description:'A soothing soak, exfoliation and beautifully polished finish.',duration:60,price:380,image:images.nails,active:true},
 {id:'facial-glow',name:'The luminous skin ritual',category:'Facials',description:'A deeply hydrating facial with gentle exfoliation and a restorative mask.',duration:75,price:680,image:images.facial,active:true},
 {id:'facial-cleanse',name:'Essential cleansing facial',category:'Facials',description:'A thoughtful cleanse and refreshing mask for a cared-for complexion.',duration:45,price:450,image:images.facial,active:true},
 {id:'brows',name:'Sculpted brows & lash lift',category:'Brows & lashes',description:'Natural definition with carefully shaped brows and lifted lashes.',duration:60,price:550,image:images.brows,active:true},
 {id:'makeup',name:'The occasion makeup',category:'Makeup',description:'An expressive, polished look created around your features and occasion.',duration:75,price:750,image:images.makeup,active:true},
 {id:'waxing',name:'Silky smooth leg wax',category:'Waxing',description:'Careful full-leg hair removal with a soothing aftercare finish.',duration:45,price:350,image:images.waxing,active:true},
 {id:'massage',name:'Aromatherapy escape',category:'Body & massage',description:'Unwind with a full-body relaxation massage and a calming aromatic blend.',duration:90,price:850,image:images.massage,active:true}
];
export const demoStaff=[{id:'amelia',name:'Amelia Rose',title:'Hair & colour specialist',categories:['Hair'],bio:'A demonstration stylist profile with a focus on thoughtful cuts and expressive colour.',image:images.hair},{id:'maya',name:'Maya James',title:'Skin & wellness therapist',categories:['Facials','Waxing','Body & massage'],bio:'A demonstration therapist profile focused on gentle, personalised rituals.',image:images.facial},{id:'ella',name:'Ella Williams',title:'Nail & beauty artist',categories:['Nails','Brows & lashes','Makeup'],bio:'A demonstration artist profile with an eye for considered detail and a polished finish.',image:images.makeup}];
export const money=(value:number)=>`R${value.toLocaleString('en-ZA')}`;
