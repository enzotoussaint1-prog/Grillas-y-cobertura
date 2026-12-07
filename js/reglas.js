// Reglas de negocio (equivale a rules.py). La validación real irá también en Supabase (SQL).
// run = días seguidos en un punto · maxrun = máximo de días seguidos · newrun = días seguidos si se suma un día
const run=(c,d)=>{let a=d,b=d;while(a>0&&c[a-1]=="T")a--;while(b<D-1&&c[b+1]=="T")b++;return b-a+1};
const maxrun=c=>{let m=0,r=0;c.forEach(x=>{r=x=="T"?r+1:0;m=Math.max(m,r)});return m};
const newrun=(p,d)=>{const c=[...p.c];c[d]="T";return run(c,d)};
const cvOb=(p,d)=>{const x=p.cv.find(v=>v.split(":")[1]==d);return x?+x.split(":")[0]:0};
const cnt=(ob,d)=>P.filter(p=>p.c[d]=="T"&&(cvOb(p,d)?cvOb(p,d)==ob:p.o==ob)).length;
const staff=ob=>P.filter(p=>p.o==ob).length;
const shorts=ob=>staff(ob)?[...Array(D)].map((_,d)=>d).filter(d=>d>=HOY&&cnt(ob,d)<OB(ob).need):[];
const extra=p=>Math.max(0,hs(p)-p.k.hs);
const hs=p=>p.c.filter(x=>x=="T").length*12,rs=p=>p.c.filter(x=>x=="R").length*6,cons=p=>p.c[HOY-1]=="T"?run(p.c,HOY-1):0;
