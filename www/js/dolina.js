// Dolina ispod Tmurovca: njive, voćnjaci, salaši, vodenica, drveni most i ovce uz reku. Samo slika, nijedan poziv nije ovde.
// The valley below Tmurovac: fields, orchards, farmsteads, a water mill, a wooden bridge and sheep by the river. Only the picture.
// Zove je build() u world.js na samom kraju, pa sme da troši R(): kuće u gradu ostaju gde jesu.
window.DolinaOf=K=>{
const{at,Pt,box,cone,quad,tri,roof,pan,lamp,hex,hgt,rd,RW,spline,house,tree,R,rr,WARM,WOOD,STONE,INK}=K,{sin,cos,hypot,abs,min,max,atan2,PI,floor}=Math,TAU=PI*2;
const g=(x,y,h)=>[(x-500)/10,hgt(x,y)+h,(y-320)/10],near=(x,y,p)=>{let m=1e9;for(let i=1;i<p.length;i++){const[a,b]=p[i-1],dx=p[i][0]-a,dy=p[i][1]-b,t=min(1,max(0,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy||1)));m=min(m,hypot(x-a-dx*t,y-b-dy*t))}return m};
const EARTH=hex('#5a4030'),SOIL=hex('#6b4c36'),WHEAT=hex('#c79b45'),WHEAT2=hex('#a97f35'),CAB=hex('#5f8a4c'),VINE=hex('#48703f'),HAY=hex('#c2a052'),WOOL=hex('#d9d2c2'),RED=hex('#8c3530'),SUN=hex('#e0a92e'),LANE=hex('#8d7857');
/* njive: [x, y, širina, dubina, okret, šta raste] */
const FIELD=[[185,700,120,66,.06,'w'],[455,704,112,62,-.12,'k'],[300,846,112,78,.12,'o'],[158,812,112,92,-.05,'v'],[330,960,128,82,-.06,'s'],[172,938,128,92,.08,'w'],[545,900,92,72,.1,'w'],[548,1006,92,82,-.04,'o'],[300,1076,126,86,.05,'k'],[140,1066,124,96,-.05,'o'],[40,760,90,110,.04,'k'],[30,900,100,110,-.06,'o'],
 [732,690,104,58,-.06,'o'],[870,676,112,58,.04,'w'],[908,842,128,86,.05,'v'],[712,876,66,92,-.05,'k'],[700,1010,84,92,.1,'s'],[905,962,134,88,-.05,'w'],[1040,690,120,74,-.04,'k'],[1056,850,120,100,.05,'o'],[930,1086,132,96,.06,'k'],[690,1140,90,92,-.06,'w'],[1070,990,110,110,-.05,'s'],[330,1200,130,100,.04,'w'],[160,1200,130,110,-.04,'s'],[770,1230,110,100,.05,'o'],[930,1230,130,110,-.05,'w']];
const inF=(x,y,m=0)=>FIELD.some(([a,b,w,d,r])=>{const X=x-a,Y=y-b;return abs(X*cos(r)+Y*sin(r))<w/2+m&&abs(Y*cos(r)-X*sin(r))<d/2+m});
function field([x,y,w,d,r,t],lanes){const p=(u,v,h)=>g(x+u*cos(r)-v*sin(r),y+u*sin(r)+v*cos(r),h),bad=(u,v)=>{const X=x+u*cos(r)-v*sin(r),Y=y+u*sin(r)+v*cos(r);return rd(X,Y)<RW+13||lanes.some(l=>near(X,Y,l)<9)};
 const row={w:5.2,o:6.4,k:8,v:11,s:9}[t],n=floor(d/row),m=max(4,floor(w/13)),lo=t=='w'?WHEAT2:t=='o'?EARTH:SOIL,hi=t=='w'?WHEAT:t=='o'?hex('#7d5b41'):SOIL;
 for(let j=0;j<n;j++){const v=-d/2+j*row;for(let i=0;i<m;i++){const a=-w/2+i*w/m,b=a+w/m;if(bad(a,v)||bad(b,v+row)||bad(b,v)||bad(a,v+row))continue;const q=rr(.88,1.1),A=lo.map(k=>k*q),B=hi.map(k=>k*q),h=t=='w'?.52:t=='o'?.34:.2;
   /* svaka brazda ima dve strane, pa svetlo pravi pruge */quad(p(a,v,.15),p(b,v,.15),p(b,v+row/2,h),p(a,v+row/2,h),B,0,null,1);quad(p(a,v+row/2,h),p(b,v+row/2,h),p(b,v+row,.15),p(a,v+row,.15),A,0,null,1);
   if(t=='k'||t=='v'||t=='s'){const c=(a+b)/2,X=x+c*cos(r)-(v+row/2)*sin(r),Y=y+c*sin(r)+(v+row/2)*cos(r);at(X,Y,-r);const s=rr(.85,1.15);
    if(t=='k')for(const o of[-.36,.3])cone(o,.08,0,.2*s,.24*s,6,CAB.map(k=>k*q),.09);else if(t=='v'){box(0,.1,0,.05,.8,.05,WOOD);box(0,.42,0,w/m/10,.42*s,.2,VINE.map(k=>k*q));if(i%2)box(.2,.36,.12,.12,.14,.08,hex('#5b3a6b'))}else for(const o of[-.3,.32]){box(o,.1,0,.05,.72*s,.05,VINE);cone(o,.8*s,.03,.2,.07,7,SUN,.14);cone(o,.86*s,.05,.09,.04,6,EARTH,.05)}}}}}
function lane(p,over){for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],z=p[min(p.length-1,i+1)],y=p[max(0,i-2)],n=(q,r)=>{const l=hypot(r[0]-q[0],r[1]-q[1])||1;return[-(r[1]-q[1])/l*3.6,(r[0]-q[0])/l*3.6]},m=n(y,b),k=n(a,z),T=(u,s,v)=>{const X=u[0]+s*v[0],Y=u[1]+s*v[1];return over&&rd(u[0],u[1])<RW+15?[(X-500)/10,.62,(Y-320)/10]:g(X,Y,.16)};if(over&&rd(b[0],b[1])<RW+12)continue;for(let s=-1;s<1;s++)quad(T(a,s,m),T(b,s,k),T(b,s+1,k),T(a,s+1,m),LANE.map(v=>v*rr(.9,1.06)),0,null,1)}}
const hay=(x,y,s=1)=>{at(x,y,R()*TAU);cone(0,-.1,0,.62*s,.5*s,9,HAY,.72*s);cone(0,.4*s,0,.72*s,.85*s,9,HAY.map(v=>v*.92),.1);box(0,1.1*s,0,.05,.5*s,.05,WOOD)};
const fence=(p)=>{for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[c,d]=p[i],L=hypot(c-a,d-b),n=max(1,floor(L/9)),r=-atan2(d-b,c-a);for(let k=0;k<n;k++){const u=(k+.5)/n;at(a+(c-a)*u,b+(d-b)*u,r);box(-L/n/20,-.1,0,.07,.62,.07,WOOD);for(const h of[.2,.42])box(0,h,0,L/n/10,.06,.04,WOOD)}}};
const sheep=(x,y,r)=>{at(x,y,r);cone(0,.14,0,.2,.16,7,WOOL,.26);cone(0,.3,0,.26,.16,7,WOOL,.13);box(.27,.26,0,.16,.15,.13,INK);for(const a of[-.12,.12])for(const b of[-.08,.08])box(a,0,b,.045,.18,.045,INK)};
const poplar=(x,y,s)=>{at(x,y,R()*TAU);const c=hex(R()<.5?'#33573d':'#41653f');cone(0,-.2,0,.11*s,.7*s,5,WOOD);cone(0,.35*s,0,.36*s,1.2*s,7,c,.48*s);cone(0,1.55*s,0,.48*s,2.3*s,7,c)};
const willow=(x,y,s)=>{at(x,y,R()*TAU);const c=hex(R()<.5?'#55753f':'#476a43');cone(0,-.3,0,.17*s,1.2*s,6,WOOD,.12*s);cone(0,.62*s,0,1.02*s,.75*s,8,c,.86*s);cone(0,1.37*s,0,.86*s,.6*s,8,c,.2)};
const fruit=(x,y)=>{at(x,y,R()*TAU);cone(0,-.1,0,.09,.6,5,WOOD);cone(0,.38,0,.36,.34,7,VINE,.52);cone(0,.72,0,.52,.42,7,VINE,.14);for(let i=0;i<4;i++)box(cos(i*1.7)*.44,.55+i%2*.2,sin(i*1.7)*.44,.1,.1,.1,i%2?RED:SUN)};
function barn(x,y,r){at(x,y,r);box(0,-.6,0,3.4,2.2,2.1,RED);roof(0,1.6,0,3.8,1.3,2.6,hex('#4c4a63'),RED);pan(0,0,1.05,1.1,1.25,0,hex('#e3cfa6'));pan(0,.05,1.07,.96,1.13,0,WOOD);pan(0,1.75,1.07,.42,.42,0,WARM[0],.9);lamp(.9,1.3,1.5,[1,.62,.25],1.1)}
function well(x,y){at(x,y);cone(0,-.1,0,.42,.6,9,STONE,.42);for(const k of[-.36,.36])box(k,.4,0,.07,.9,.07,WOOD);roof(0,1.25,0,1.1,.4,.9,RED)}
const post=(x,y)=>{at(x,y);box(0,0,0,.08,1.6,.08,WOOD);box(0,1.55,0,.2,.24,.2,WARM[0],.8);lamp(0,1.65,0,[1,.62,.25],.9)};
/* vodenica: točak stoji u reci */
function mill(x,y,r){at(x,y,r);const w=hex('#d8c6a2');box(0,-1.6,0,2.9,2,2.3,STONE);box(0,.4,0,2.8,1.5,2.2,w);roof(0,1.9,0,3.3,1.3,2.8,RED,w);for(const k of[-.75,.75])pan(k,.85,1.1,.44,.55,0,WARM[0],.9);pan(0,.4,1.1,.55,1,0,WOOD);lamp(0,1.6,1.5);
 for(let i=0;i<12;i++){const a=i/12*TAU,c=cos(a),s=sin(a);box(1.85,-.1+s*1.2-.07,c*1.2,.5,.14,.3,WOOD);box(1.85,-.1+s*.6-.05,c*.6,.08,.1,.62*abs(c)+.1,WOOD)}box(1.6,-.2,0,.7,.2,.2,INK)}
function farm(x,y,r,s=1){house(x,y,r,s);const c=cos(r),q=sin(r),o=(a,b)=>[x+a*c+b*q,y-a*q+b*c];barn(...o(46,-4),r+.12);hay(...o(26,22),1.1);hay(...o(38,28),.85);well(...o(-24,16));fence([o(-36,34),o(62,36)]);fence([o(62,36),o(68,-6)]);post(...o(10,28))}
return{lay(hs,ways){
 /* put iz grada silazi tamo gde nema kuća */
 let best=null,bq=-1;for(const p of ways)for(const a of p)if(a[1]>520&&a[0]>210&&a[0]<430)for(const e of[300,330,360,390]){let q=30;for(const h of hs)q=min(q,near(h[0],h[1],[a,[e,672]]));if(q>bq){bq=q;best=[a,[e,672]]}}
 const L=[spline([...best,[388,740],[425,792],[452,860],[440,960],[430,1080],[440,1250],[470,1400]],7),spline([[425,792],[520,812],[600,806],[640,804],[690,796],[770,768],[880,752],[1010,770],[1180,740],[1400,760]],9),spline([[770,768],[806,850],[806,950],[812,1050],[850,1160],[850,1390]],7)];
 L.forEach((l,i)=>lane(l,i==1));
 /* drveni most */
 {const b=L[1].filter(p=>rd(p[0],p[1])<RW+22),a=b[0],z=b.at(-1),n=20,r=-atan2(z[1]-a[1],z[0]-a[0]);for(let i=0;i<=n;i++){const u=i/n;at(a[0]+(z[0]-a[0])*u,a[1]+(z[1]-a[1])*u,r,.35+sin(u*PI)*.4);box(0,0,0,.36,.14,1.15,WOOD.map(v=>v*rr(1.1,1.5)));if(i%4==0)for(const s of[-.52,.52]){box(0,-2.6,s,.13,3.3,.13,WOOD)}for(const s of[-.52,.52])box(0,.58,s,.42,.07,.07,WOOD)}for(const p of[a,z])post(p[0],p[1]-9)}
 for(const f of FIELD)field(f,L);
 farm(262,760,.1);farm(505,752,-.15,.95);farm(838,790,.08);farm(385,1018,-.1);farm(1000,770+36,.05,.95);farm(820,1010+0,.3,.9);
 mill(588,742,.12);
 /* voćnjak, ovce i ograda uz reku */
 for(let i=0;i<5;i++)for(let j=0;j<3;j++){const x=682+i*15,y=745+j*13;if(rd(x,y)>RW+10&&!inF(x,y,3)&&L.every(l=>near(x,y,l)>8))fruit(x,y)}
 fence([[470,836],[498,842]]);for(let i=0;i<9;i++){const x=474+R()*46,y=834+R()*24;if(!inF(x,y,2))sheep(x,y,R()*TAU)}for(let i=0;i<7;i++){const x=596+R()*22-40,y=690+R()*28;if(rd(x,y)>RW+8&&!inF(x,y,2))sheep(x,y,R()*TAU)}
 /* čamci */
 for(const[x,y,r]of[[634,706,1.3],[668,892,1.7],[596,1090,2.2]]){at(x,y,r,-.95);box(0,.05,0,1.9,.34,.72,RED);box(0,.38,0,2,.08,.82,WOOD);box(-.3,.4,0,.18,.08,.7,WOOD)}
 /* drveće: vrbe uz vodu, topole uz put, gajevi između njiva */
 const ok=(x,y,m=7)=>!inF(x,y,5)&&rd(x,y)>RW+9&&L.every(l=>near(x,y,l)>m)&&!hs.some(h=>hypot(x-h[0],y-h[1])<20)&&![[262,760],[505,752],[838,790],[385,1018],[1000,806],[820,1010]].some(([a,b])=>hypot(x-a-14,y-b-8)<62)&&hypot(x-588,y-742)<900&&hypot(x-588,y-742)>26;
 for(let y=650;y<1380;y+=21)for(const s of[-1,1]){let x=0;for(let q=540;q<720;q+=4)if(rd(q,y)<rd(x,y))x=q;x+=s*(RW+13+R()*9);if(R()<.72&&ok(x,y+R()*8))willow(x,y,rr(.8,1.25))}
 for(const l of L)for(let i=4;i<l.length;i+=2)for(const s of[-1,1]){const a=l[i-1],b=l[i],d=hypot(b[0]-a[0],b[1]-a[1])||1,x=b[0]-(b[1]-a[1])/d*10*s,y=b[1]+(b[0]-a[0])/d*10*s;if(R()<.6&&ok(x,y,8))poplar(x,y,rr(.75,1.1))}
 for(let i=0;i<520;i++){const x=rr(-160,1220),y=rr(650,1390);if(ok(x,y,12))tree(x,y,rr(.65,1.15))}
}}};
