// 3D noćni grad u čistom WebGL2 / the night town in plain WebGL2: no library, no remote files.
// Map units (LOC in data.js): x 0..1000, y 0..640. World units: X=(x-500)/10, Z=(y-320)/10, Y is up.
window.World=(()=>{
const TAU=Math.PI*2,{sin,cos,hypot,exp,min,max,abs,floor}=Math,sm=(a,b,x)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
let seed=7;const R=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},rr=(a,b)=>a+(b-a)*R();
const hex=h=>[1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255)**2.2);

/* ---------- putevi i reka / roads and river ---------- */
const HQP=[500,350],RIVER=[[1900,330],[1400,372],[1150,398],[1000,410],[880,418],[760,440],[668,478],[626,530],[612,590],[618,680],[640,800],[660,1000]],RW=25;
const WAY={crkva:[[450,330],[392,288]],skola:[[545,335],[592,303]],rudnik:[[498,275],[506,232]],vetrenjaca:[[545,335],[592,303],[628,250],[643,206]],soliteri:[[545,335],[592,303],[670,290],[745,236]],toplana:[[545,335],[592,303],[670,290],[780,308],[905,322]],
 pijaca:[[490,392],[470,412]],most:[[560,382],[622,428],[655,472]],stanica:[[560,382],[622,428],[655,472],[692,520],[775,532],[865,515]],sat:[[490,392],[462,470],[436,584]],kafana:[[490,392],[462,470],[385,505],[300,548]],reka:[[490,392],[462,470],[515,545],[570,592]],
 groblje:[[430,378],[300,412],[195,462],[118,480]],suma:[[450,330],[392,288],[300,300],[195,318],[105,292]],tvrdjava:[[450,330],[392,288],[312,240],[262,180]],pozoriste:[[490,392],[462,470],[385,505],[300,548],[185,575],[74,612]]};
const spline=(p,n=9)=>{const o=[];for(let i=0;i<p.length-1;i++){const a=p[max(0,i-1)],b=p[i],c=p[i+1],d=p[min(p.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n,u=t*t,v=u*t;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*u+(3*b[j]-a[j]-3*c[j]+d[j])*v)))}}o.push(p.at(-1));return o};
const PATH={};for(const k in WAY){const p=spline([HQP,...WAY[k]]);let s=0;const l=[0];for(let i=1;i<p.length;i++)l.push(s+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));PATH[k]={p,l,L:s}}
function route(k,q){const r=PATH[k],s=min(1,max(0,q))*r.L;let i=1;while(i<r.l.length-1&&r.l[i]<s)i++;const a=r.p[i-1],b=r.p[i],t=(s-r.l[i-1])/(r.l[i]-r.l[i-1]||1);return{x:mix(a[0],b[0],t),y:mix(a[1],b[1],t),a:Math.atan2(b[1]-a[1],b[0]-a[0])}}
const seg=(x,y,p)=>{let m=1e9;for(let i=1;i<p.length;i++){const[a,b]=p[i-1],dx=p[i][0]-a,dy=p[i][1]-b,t=min(1,max(0,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy)));m=min(m,hypot(x-a-dx*t,y-b-dy*t))}return m};
const RV=spline(RIVER,6),rd=(x,y)=>y<290?999:seg(x,y,RV),ways=Object.values(PATH).map(r=>r.p),road=(x,y)=>{let m=1e9;for(const p of ways)m=min(m,seg(x,y,p));return m};
const G2=(x,y,a,b,s)=>exp(-((x-a)**2+(y-b)**2)/(s*s));
function base(x,y){const w=sin(x*.013+y*.007)*cos(y*.017-x*.004),far=sm(120,-260,y),side=max(sm(20,-260,x),sm(985,1300,x)),front=sm(650,900,y);
 return far*(17+8*w+5*sin(x*.021))+side*(6+4*w)*(1-front*.6)+w*.5*sm(200,600,hypot(x-500,(y-360)*1.4))+G2(x,y,262,140,62)*4.6+G2(x,y,643,172,58)*3.6+G2(x,y,506,120,62)*9+G2(x,y,390,60,80)*6+G2(x,y,800,70,110)*7+G2(x,y,60,120,90)*6}
const hgt=(x,y)=>{const d=rd(x,y);return base(x,y)*sm(24,150,d)-2.4*(1-sm(RW-9,RW+11,d))};

/* ---------- geometrija / geometry ---------- */
let V=[],ox=0,oy=0,oz=0,cr=1,sr=0;const lamps=[],smokes=[];
const at=(x,y,rot=0,h=null)=>{ox=(x-500)/10;oz=(y-320)/10;oy=h??hgt(x,y);cr=cos(rot);sr=sin(rot)},Pt=(x,y,z)=>[ox+x*cr+z*sr,oy+y,oz-x*sr+z*cr];
function tri(a,b,c,col,e=0,o=null,up=0){let ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2],n=[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx],l=hypot(...n)||1;n=n.map(v=>v/l);
 if(o?n[0]*(a[0]-o[0])+n[1]*(a[1]-o[1])+n[2]*(a[2]-o[2])<0:up&&n[1]<0)n=n.map(v=>-v);for(const p of[a,b,c])V.push(...p,...n,...col,e)}
const quad=(a,b,c,d,col,e,o,up)=>{tri(a,b,c,col,e,o,up);tri(a,c,d,col,e,o,up)};
function box(x,y,z,w,h,d,col,e=0){const a=x-w/2,b=x+w/2,c=z-d/2,f=z+d/2,o=Pt(x,y+h/2,z),q=(...p)=>quad(...p.map(v=>Pt(...v)),col,e,o);q([a,y,f],[b,y,f],[b,y+h,f],[a,y+h,f]);q([a,y,c],[b,y,c],[b,y+h,c],[a,y+h,c]);q([a,y,c],[a,y,f],[a,y+h,f],[a,y+h,c]);q([b,y,c],[b,y,f],[b,y+h,f],[b,y+h,c]);q([a,y+h,c],[b,y+h,c],[b,y+h,f],[a,y+h,f])}
/* dvovodni krov, sleme po x / gable roof, ridge along x */
function roof(x,y,z,w,h,d,col,wall=col){const a=x-w/2,b=x+w/2,c=z-d/2,f=z+d/2,o=Pt(x,y+h*.2,z),p=(...v)=>Pt(...v);quad(p(a,y,f),p(b,y,f),p(b,y+h,z),p(a,y+h,z),col,0,o);quad(p(a,y,c),p(b,y,c),p(b,y+h,z),p(a,y+h,z),col,0,o);tri(p(a+.05,y,c),p(a+.05,y,f),p(a+.05,y+h,z),wall,0,o);tri(p(b-.05,y,c),p(b-.05,y,f),p(b-.05,y+h,z),wall,0,o)}
function cone(x,y,z,r,h,n,col,r2=0,e=0){const o=Pt(x,y+h/2,z);for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,p=(t,q,k)=>Pt(x+cos(t)*q,y+k,z+sin(t)*q);if(r2){quad(p(a,r,0),p(b,r,0),p(b,r2,h),p(a,r2,h),col,e,o);tri(p(a,r2,h),p(b,r2,h),Pt(x,y+h,z),col,e,o)}else tri(p(a,r,0),p(b,r,0),Pt(x,y+h,z),col,e,o)}}
/* ploča na zidu: 0 +z, 1 -z, 2 +x, 3 -x */
function pan(x,y,z,w,h,ax,col,e=0){const s=ax==0||ax==2?1:-1,k=.03*s,o=ax<2?Pt(x,y,z-s):Pt(x-s,y,z),p=ax<2?[[x-w/2,y,z+k],[x+w/2,y,z+k],[x+w/2,y+h,z+k],[x-w/2,y+h,z+k]]:[[x+k,y,z-w/2],[x+k,y,z+w/2],[x+k,y+h,z+w/2],[x+k,y+h,z-w/2]];quad(...p.map(v=>Pt(...v)),col,e,o)}
const WARM=[hex('#ffc46b'),hex('#ffae4a'),hex('#ffd998')],DARK=hex('#1d2233'),win=(x,y,z,w,h,ax,p=.6)=>R()<p?pan(x,y,z,w,h,ax,WARM[floor(R()*3)],rr(.05,1)):pan(x,y,z,w,h,ax,DARK);
const lamp=(x,y,z,c=[1,.62,.25],s=1)=>lamps.push([...Pt(x,y,z),...c,s]);
const WALL=['#d8b98a','#c99f74','#e3cfa6','#b98d6c','#cbb7a0','#a9a08f'].map(hex),ROOF=['#a5402f','#8c3530','#b85a3a','#70343a','#4c4a63'].map(hex),STONE=hex('#8d8a90'),WOOD=hex('#6a452c'),INK=hex('#2a2430');
function house(x,y,rot,s=1){at(x,y,rot);const w=rr(1.9,2.6)*s,d=rr(1.6,2)*s,h=rr(1.3,2.1)*s,c=WALL[floor(R()*6)],r=ROOF[floor(R()*5)];box(0,-.8,0,w,h+.8,d,c);roof(0,h,0,w+.4,rr(.9,1.3)*s,d+.5,r,c);box(w*.28,h+.35,d*.12,.28,.95,.28,hex('#6b4a42'));
 pan(0,0,d/2,.42,.8,0,WOOD);for(const k of[-1,1])win(k*w*.31,h*.42,d/2,.38,.46,0,.7),win(k*w*.31,h*.42,-d/2,.38,.46,1);win(w/2,h*.42,0,.4,.46,2);win(-w/2,h*.42,0,.4,.46,3);if(R()<.4)smokes.push([...Pt(w*.28,h+1.3,d*.12),.35])}
function tree(x,y,s){at(x,y,R()*TAU);const c=hex(['#26483b','#2f5642','#1f3d38','#3a5f41'][floor(R()*4)]);cone(0,-.2,0,.16*s,.9*s,5,WOOD,.12*s);cone(0,.5*s,0,1.05*s,1.5*s,6,c);cone(0,1.25*s,0,.82*s,1.35*s,6,c);cone(0,2*s,0,.55*s,1.2*s,6,c)}
function bush(x,y,s){at(x,y,R()*TAU);const c=hex(['#3d5b3a','#4a6640','#6b6a3a'][floor(R()*3)]);cone(0,-.1,0,.12*s,.7*s,5,WOOD,.1*s);cone(0,.45*s,0,.45*s,.5*s,7,c,.85*s);cone(0,.95*s,0,.85*s,.8*s,7,c,.35*s)}
const LMK={
 suma(){cone(0,0,0,.5,3.4,7,WOOD,.3);for(const[a,b,c]of[[2,2.4,2.2],[3.4,2,1.9],[4.7,1.4,1.7]])cone(0,a,0,b,c,8,hex('#2d5a45'));for(let i=0;i<7;i++){const a=i/7*TAU;box(cos(a)*3,-.2,sin(a)*2.4,.5,rr(.9,1.6),.4,STONE)}lamp(0,1,1.6,[.3,.9,.55],1.5)},
 tvrdjava(){const s=hex('#8a8294'),t=(x,z,r,h)=>{cone(x,-1.5,z,r,h+1.5,9,s,r*.92);for(let i=0;i<9;i+=1){const a=(i+.5)/9*TAU;box(x+cos(a)*r*.86,h,z+sin(a)*r*.86,.3,.4,.3,s)}};box(0,-1.5,0,5,3.6,.6,s);box(0,-1.5,-2.8,5,3.6,.6,s);box(-2.5,-1.5,-1.4,.6,3.6,3,s);box(2.5,-1.5,-1.4,.6,3.6,3,s);t(-2.5,0,.85,3.2);t(2.5,0,.85,3.2);t(-2.5,-2.8,.8,3.6);t(1.6,-2.4,1.2,5.4);cone(1.6,5.6,-2.4,1.3,2,9,hex('#4c4a63'));pan(0,0,.3,1.1,1.5,0,INK);for(const[x,y,z]of[[-2.5,1.8,.8],[2.5,1.8,.8],[1.6,3.8,-1.3]])pan(x,y,z,.26,.55,0,WARM[0],.95);lamp(-.9,1.4,.7);lamp(.9,1.4,.7)},
 groblje(){for(let i=0;i<22;i++){const x=rr(-3.4,3.4),z=rr(-2.4,1.6);if(abs(x)<1.1&&z<-.4)continue;R()<.6?box(x,-.1,z,.42,rr(.6,1),.16,STONE):(box(x,-.1,z,.13,1.1,.13,STONE),box(x,.55,z,.5,.13,.13,STONE))}box(0,0,-1.6,1.7,1.5,1.5,hex('#9a94a0'));roof(0,1.5,-1.6,2,.8,1.8,hex('#4c4a63'));pan(0,0,-.85,.5,1,0,hex('#8fe0b0'),2);for(let x=-4;x<=4;x+=.5){box(x,0,2.2,.08,.8,.08,INK)}box(0,.6,2.2,8,.07,.07,INK);lamp(0,.8,-.4,[.3,.95,.6],1.7)},
 crkva(){const w=hex('#e6ddcb');box(0,-.5,0,2.6,3,4,w);at2(()=>roof(0,2.5,0,4.2,1.5,3,hex('#8c3530'),w));box(0,-.5,2.5,1.5,5.4,1.5,w);cone(0,4.9,2.5,.95,.5,8,hex('#3f8f95'),1.05);cone(0,5.4,2.5,1.05,1.6,8,hex('#3f8f95'));box(0,6.9,2.5,.09,.9,.09,WARM[0]);box(0,7.35,2.5,.45,.09,.09,WARM[0]);pan(0,0,3.25,.6,1.1,0,WOOD);pan(0,3.6,3.25,.55,.8,0,WARM[1],.97);for(const z of[-1.2,0,1.1])win(1.3,.8,z,.36,1,2,.9),win(-1.3,.8,z,.36,1,3,.9);lamp(0,1.4,3.6)},
 pijaca(){const c=['#c8472f','#d9a441','#3f7f86','#8a4a6a'].map(hex),w=hex('#efe4c8');[[-3,-1],[-1,-1.6],[1.1,-1.6],[3,-1],[-2.4,1],[2.4,1]].forEach(([x,z],i)=>{box(x,0,z,1.4,.6,.8,WOOD);for(const a of[-.65,.65])box(x+a,0,z+.45,.07,1.5,.07,WOOD);for(let k=0;k<5;k++){const a=x-.8+k*.32,q=k%2?w:c[i%4];quad(Pt(a,1.75,z-.6),Pt(a+.32,1.75,z-.6),Pt(a+.32,1.35,z+.75),Pt(a,1.35,z+.75),q,0,null,1)}for(let k=0;k<4;k++)box(x-.5+k*.32,.6,z+.1,.2,.18,.2,[c[0],c[1],hex('#5f8f4a')][k%3]);lamp(x,1.25,z+.5,[1,.6,.22],.7)});cone(0,0,.7,.9,.35,10,STONE,.9);cone(0,.35,.7,.15,.9,6,STONE,.1)},
 kafana(){const c=hex('#dfc08f');box(0,-.6,0,5,2.8,2.8,c);roof(0,2.2,0,5.6,1.8,3.5,hex('#a5402f'),c);box(1.6,3,-.4,.5,1.6,.5,hex('#6b4a42'));smokes.push([...Pt(1.6,4.7,-.4),.7]);for(const x of[-1.8,-1,1,1.8])pan(x,.8,1.4,.5,.8,0,WARM[0],rr(.4,1));pan(0,0,1.4,.8,1.4,0,hex('#5a2a22'));box(0,1.75,1.55,2.2,.42,.1,hex('#2f5a4a'));for(let i=0;i<4;i++){const x=-2.4+i*1.6;cone(x,0,2.7,.38,.55,8,WOOD,.38)}for(let i=0;i<7;i++)lamp(-2.6+i*.87,1.85-.25*sin(i/6*Math.PI),2.4,[1,.6,.22],.55)},
 most(){},
 skola(){const c=hex('#d9b04f');box(0,-.6,0,6,3,2.2,c);roof(0,2.4,0,6.4,1.1,2.8,hex('#70343a'),c);box(0,-.6,.4,1.7,3.9,2.2,c);roof(0,3.3,.4,2,1,2.6,hex('#70343a'),c);cone(0,2.45,1.52,.01,.01,3,c);pan(0,2.35,1.5,.62,.62,0,hex('#fff0c8'),2);for(const x of[-2.5,-1.7,1.7,2.5])for(const y of[.2,1.4])win(x,y,1.1,.46,.66,0,.45);pan(0,0,1.5,.8,1.2,0,WOOD);box(2.2,0,2.5,.08,1.3,.08,WOOD);box(3.2,0,2.5,.08,1.3,.08,WOOD);box(2.7,1.3,2.5,1.1,.08,.08,WOOD);lamp(0,1.5,1.9)},
 soliteri(){[[-2.6,-.4,7.6],[0,-1.2,9.8],[2.6,-.2,6.6]].forEach(([x,z,h],i)=>{const c=hex(['#8b8fa3','#a39a94','#7d8794'][i]);box(x,-.8,z,1.9,h+.8,1.7,c);box(x,h,z,1,.5,.9,c);for(let y=.5;y<h-.6;y+=.82)for(const k of[-.6,0,.6]){win(x+k,y,z+.85,.36,.44,0,.5);if(abs(k)<.5||1)win(x+.95,y,z+k*.85,.34,.44,2,.45),win(x-.95,y,z+k*.85,.34,.44,3,.45)}box(x+.5,h+.5,z,.05,1.2,.05,INK)});lamp(0,8.6+2.9,-1.2,[1,.12,.06],.7);lamp(-1.3,.8,1.2,[.8,.8,1],1);lamp(1.5,.8,1.4,[.8,.8,1],1)},
 toplana(){const b=hex('#8a5a48');box(-.6,-.6,.2,4.6,3,2.8,b);box(-.6,2.4,.2,4.8,.25,3,INK);for(let i=0;i<5;i++)pan(-2.4+i*.9,.7,1.6,.55,1.1,0,hex('#ff8a3a'),rr(.6,1));for(const[x,z]of[[-1.8,-2],[.5,-2.2]]){const c=hex('#cfc4b4'),r=hex('#b5382b');for(let k=0;k<6;k++)cone(x,k*1.25,z,.55-k*.045,1.25,9,k%2?r:c,.51-k*.045);smokes.push([...Pt(x,7.6,z),1.7]);lamp(x,7.7,z,[1,.12,.06],.6)}cone(3.2,-.4,-.6,1.7,2.2,12,hex('#b8b2ac'),1.15);cone(3.2,1.8,-.6,1.15,1.3,12,hex('#b8b2ac'),1.3);smokes.push([...Pt(3.2,3.2,-.6),2.2]);lamp(-.6,1.2,2.3,[1,.42,.12],2)},
 stanica(){const c=hex('#5f7f86');box(0,0,-1,5.6,1.9,1.4,hex('#c9b48c'));box(0,2.1,.2,6.6,.22,3.4,c);for(const x of[-2.9,0,2.9])box(x,0,1.6,.14,2.1,.14,INK);for(const x of[-2,-1,1,2])win(x,.5,-.3,.6,.8,0,.85);pan(0,0,-.3,.7,1.4,0,INK);[[-1.9,'#c8472f'],[1.7,'#d9a441']].forEach(([x,h])=>{box(x,.25,2.6,2.5,1.05,.95,hex(h));box(x,1.3,2.6,2.3,.12,.85,hex('#e8dcc0'));for(let k=0;k<4;k++)pan(x-.85+k*.56,.75,3.08,.42,.36,0,WARM[2],rr(.3,.9));for(const k of[-.8,.8])cone(x+k,.02,3,.22,.05,8,INK,.22)});lamp(-1.6,1.9,1);lamp(1.6,1.9,1)},
 reka(){at(596,600,0,-.75);for(let i=0;i<9;i++)box(-1.4+i*.5,.35,0,.42,.1,1.3,WOOD);for(const x of[-1.2,.6,2.4])for(const z of[-.6,.6])box(x,-1.6,z,.14,2.2,.14,WOOD);lamp(2.4,1,.6,[1,.62,.25],1);at(632,618,.5,-.95);box(0,.1,0,2.1,.4,.8,hex('#8c3530'));box(0,.5,0,2.2,.09,.9,WOOD);box(-.4,.5,0,.7,.6,.6,hex('#e3cfa6'))},
 rudnik(){box(0,-.5,-1.6,4.2,3.2,2.4,hex('#5c5560'));cone(-1.6,-.5,-1.6,2.1,3.6,6,hex('#5c5560'),1);cone(1.8,-.5,-1.8,2.2,3.9,6,hex('#665e68'),.9);pan(0,0,-.38,1.7,1.9,0,hex('#0b090c'));box(-.95,-.2,-.2,.25,2.3,.35,WOOD);box(.95,-.2,-.2,.25,2.3,.35,WOOD);box(0,2,-.2,2.5,.28,.4,WOOD);for(let i=0;i<6;i++)box(0,.02,.3+i*.45,1.1,.06,.14,WOOD);for(const x of[-.34,.34])box(x,.08,1.4,.06,.07,2.9,STONE);box(0,.25,1.5,.9,.6,1.1,hex('#6f4a3a'));cone(0,.85,1.5,.4,.35,6,hex('#d9a441'));lamp(-.95,1.6,.15);lamp(.95,1.6,.15)},
 vetrenjaca(){cone(0,-1,0,1.5,5.2,9,hex('#e0d6c2'),1);cone(0,4.2,0,1.25,1.4,9,hex('#70343a'));pan(0,0,1.32,.55,1,0,WOOD);pan(0,2.3,1.12,.4,.55,0,WARM[0],.9);lamp(0,1.4,1.6)},
 pozoriste(){const c=hex('#d5c4ae');box(0,-.5,-.6,5.2,3.2,3,c);box(0,-.3,1.4,5.6,.4,1.2,STONE);for(const x of[-2,-1,0,1,2])cone(x,.1,1.5,.2,2.4,8,hex('#eee4d2'),.17);box(0,2.5,1.2,5.4,.3,1.4,c);roof(0,2.8,.2,5.6,1.4,3.6,hex('#7a2f38'),c);for(const x of[-1.5,-.5,.5,1.5])pan(x,.2,.92,.55,1.5,0,hex('#ff9a5a'),rr(.5,1));box(-1.8,2,2,.06,.05,.05,INK);for(let i=0;i<9;i++)lamp(-2.4+i*.6,2.5,2,[1,.4,.2],.45)},
 sat(){const b=hex('#9a5e48');box(0,-.6,0,2.1,7.2,2.1,b);box(0,6.6,0,2.5,.3,2.5,STONE);for(const x of[-.95,.95])for(const z of[-.95,.95])box(x,6.9,z,.2,1.1,.2,STONE);cone(0,8,0,1.9,2.9,4,hex('#2f6f7a'));for(const[a,x,z]of[[0,0,1.05],[2,1.05,0],[3,-1.05,0]])disc(x,5.2,z,.82,a,hex('#fff0c4'),2);pan(0,0,1.05,.7,1.3,0,WOOD);lamp(0,5.2,1.7,[1,.8,.45],1.6);lamp(0,7.3,0,[1,.62,.25],1)}};
const at2=f=>{const c=cr,s=sr;cr=-s;sr=c;f();cr=c;sr=s};
function disc(x,y,z,r,ax,col,e){const o=ax?Pt(x-(ax==2?1:-1),y,z):Pt(x,y,z-1),p=t=>ax?Pt(x+(ax==2?.04:-.04),y+sin(t)*r,z+cos(t)*r):Pt(x+cos(t)*r,y+sin(t)*r,z+.04);for(let i=0;i<16;i++)tri(Pt(ax?x+(ax==2?.04:-.04):x,y,ax?z:z+.04),p(i/16*TAU),p((i+1)/16*TAU),col,e,o)}
const TOP={suma:7,tvrdjava:8.4,groblje:3.4,crkva:8.8,pijaca:3,kafana:5,most:2.6,skola:5,soliteri:11.6,toplana:8.6,stanica:3.4,reka:2,rudnik:5,vetrenjaca:7.6,pozoriste:5,sat:11.4};

function build(){
 /* teren / terrain */
 const S=13,g1=hex('#4d6a48'),g2=hex('#6d7048'),g3=hex('#59606c'),sand=hex('#7d6c4e'),pave=hex('#85786a');const pts={},hp=(i,j)=>pts[i+','+j]??=(()=>{const x=-900+i*S*1.0,y=-620+j*S,X=x+sin(i*9.1+j*3.3)*3,Y=y+cos(i*4.7+j*8.1)*3;return[(X-500)/10,hgt(X,Y),(Y-320)/10,X,Y]})();
 for(let i=0;i<216;i++)for(let j=0;j<156;j++){const a=hp(i,j),b=hp(i+1,j),c=hp(i+1,j+1),d=hp(i,j+1);for(const t of[[a,b,c],[a,c,d]]){const x=(t[0][3]+t[1][3]+t[2][3])/3,y=(t[0][4]+t[1][4]+t[2][4])/3,h=(t[0][1]+t[1][1]+t[2][1])/3,n=.5+.5*sin(x*.05+y*.031)*cos(y*.043);let q=g1.map((v,k)=>mix(v,g2[k],n));const w=rd(x,y);q=q.map((v,k)=>mix(v,sand[k],1-sm(RW-4,RW+16,w)));q=q.map((v,k)=>mix(v,g3[k],sm(8,17,h)));const pl=max(G2(x,y,500,362,52),G2(x,y,470,425,46));q=q.map((v,k)=>mix(v,pave[k],min(1,pl*1.6)));const j=rr(.88,1.1);tri(t[0].slice(0,3),t[1].slice(0,3),t[2].slice(0,3),q.map(v=>v*j),0,null,1)}}
 /* voda / water */
 for(let i=1;i<RV.length;i++){const a=RV[i-1],b=RV[i],pr=RV[max(0,i-2)],nx=RV[min(RV.length-1,i+1)],n=(p,q)=>{const l=hypot(q[0]-p[0],q[1]-p[1]);return[-(q[1]-p[1])/l*46,(q[0]-p[0])/l*46]},m=n(pr,b),k=n(a,nx),W=(p,s,v)=>[(p[0]+s*v[0]-500)/10,-.95,(p[1]+s*v[1]-320)/10];for(let s=-1;s<1;s+=.25)quad(W(a,s,m),W(b,s,k),W(b,s+.25,k),W(a,s+.25,m),[.02,.06,.12],-1,null,1)}
 /* putevi / roads */
 const rc=hex('#a08c6c');for(const p of ways)for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],z=p[min(p.length-1,i+1)],y=p[max(0,i-2)],n=(q,r)=>{const l=hypot(r[0]-q[0],r[1]-q[1])||1;return[-(r[1]-q[1])/l*5.2,(r[0]-q[0])/l*5.2]},m=n(y,b),k=n(a,z),over=u=>rd(u[0],u[1])<RW+16;for(let s=-1;s<1;s++){const T=(u,s,v)=>{const X=u[0]+s*v[0],Y=u[1]+s*v[1];return[(X-500)/10,over(u)?brY(u):hgt(X,Y)+.14,(Y-320)/10]};quad(T(a,s,m),T(b,s,k),T(b,s+1,k),T(a,s+1,m),rc.map(v=>v*rr(.92,1.05)),0,null,1)}}
 /* kameni most */
 {const st=hex('#96897c'),A=route('stanica',0);let prev=null;for(let q=0;q<1;q+=.012){const p=route('stanica',q);if(rd(p.x,p.y)>RW+17)continue;const h=brY([p.x,p.y]);at(p.x,p.y,-p.a,h);for(const s of[-1,1]){box(0,-.35,s*.72,.62,.95,.2,st)}if(rd(p.x,p.y)>RW-10&&rd(p.x,p.y)<RW+4||rd(p.x,p.y)<4)box(0,-3.4,0,.62,3.2,1.5,st);else box(0,-.6,0,.62,.55,1.5,st);prev=p}for(const s of[-1,1]){const p=route('stanica',PATH.most.L/PATH.stanica.L+s*.09);at(p.x,p.y,-p.a,brY([p.x,p.y]));lamp(0,1.3,.8);lamp(0,1.3,-.8)}}
 /* centrala / dispatch office */
 at(500,328);const c=hex('#cfae7a');box(0,-.4,0,3.6,3.2,2.4,c);box(0,2.8,0,3.9,.25,2.7,INK);box(-.7,3,0,1.9,1.1,1.7,c);roof(-.7,4.1,0,2.3,.8,2.2,hex('#a5402f'),c);for(const x of[-1.3,-.45,.45,1.3])pan(x,1.5,1.2,.5,.7,0,WARM[0],2);pan(0,0,1.2,.7,1.15,0,WOOD);pan(-.7,3.3,.85,1.2,.5,0,WARM[2],2);box(0,1.18,1.32,2,.24,.16,hex('#b5382b'));for(let k=0;k<6;k++){const w=.5-k*.07;box(1.2,3+k*.85,0,w,.07,w,STONE);for(const a of[-1,1])box(1.2+a*w/2,3+k*.85,0,.05,.85,.05,STONE)}lamp(1.2,8.1,0,[1,.1,.05],1.6);lamp(-1,1.4,1.7);lamp(1,1.4,1.7);
 for(const k in LMK){const[x,y]=LOC[k];seed=99+x;at(x,y,0);LMK[k]()}
 /* kuće duž ulica / houses along the streets */
 seed=21;const hs=[],lp=Object.values(LOC);for(const p of ways)for(let s=2;s<p.length;s+=2)for(const side of[-1,1]){const a=p[s-1],b=p[s],l=hypot(b[0]-a[0],b[1]-a[1]),o=rr(21,27),x=b[0]-(b[1]-a[1])/l*o*side,y=b[1]+(b[0]-a[0])/l*o*side;if(x<165||x>955||y<225||road(x,y)<18||rd(x,y)<RW+24||hypot(x-500,y-335)<46||hypot(x-470,y-420)<46||lp.some(q=>hypot(x-q[0],(y-q[1])*1.15)<43)||hs.some(q=>hypot(x-q[0],y-q[1])<27)||hs.length>95)continue;hs.push([x,y]);house(x,y,-Math.atan2(b[1]-a[1],b[0]-a[0])+(side>0?Math.PI:0))}
 for(let i=0;i<900&&hs.length<125;i++){const x=rr(200,940),y=rr(290,625);if(road(x,y)<20||rd(x,y)<RW+24||hypot(x-500,y-335)<46||hypot(x-470,y-420)<48||lp.some(q=>hypot(x-q[0],y-q[1])<46)||hs.some(q=>hypot(x-q[0],y-q[1])<33))continue;hs.push([x,y]);house(x,y,rr(-.5,.5),rr(.85,1.05))}
 /* drveće / trees */
 const free=(x,y,r)=>road(x,y)>11&&rd(x,y)>RW+12&&hypot(x-500,y-335)>42&&!lp.some(q=>hypot(x-q[0],y-q[1])<r)&&!hs.some(q=>hypot(x-q[0],y-q[1])<17);
 for(let i=0;i<330;i++){const x=rr(-160,225),y=rr(150,370);if(free(x,y,31))tree(x,y,rr(.75,1.3))}
 for(let i=0;i<900;i++){const x=rr(-500,1500),y=rr(-330,130);if(free(x,y,42))tree(x,y,rr(.9,1.7))}
 for(let i=0;i<170;i++){const x=rr(-60,1080),y=rr(180,700);if(free(x,y,40))R()<.55?bush(x,y,rr(.7,1.2)):tree(x,y,rr(.6,1))}
 for(let i=0;i<260;i++){const x=R()<.5?rr(-600,-20):rr(1010,1600),y=rr(100,700);if(free(x,y,30))tree(x,y,rr(.8,1.4))}
 /* ulične svetiljke / street lamps */
 const ls=[];for(const p of ways)for(let s=3;s<p.length;s+=3){const[x0,y0]=p[s],a=p[s-1],l=hypot(x0-a[0],y0-a[1]),x=x0-(y0-a[1])/l*8,y=y0+(x0-a[0])/l*8;if(ls.some(q=>hypot(x-q[0],y-q[1])<34)||rd(x,y)<RW+18||road(x,y)<6)continue;ls.push([x,y]);at(x,y);box(0,0,0,.09,1.7,.09,INK);box(0,1.7,0,.24,.24,.24,WARM[0],.8);lamp(0,1.8,0,[1,.62,.25],1)}
 return new Float32Array(V)}
/* visina puta preko mosta */
function brY(u){const d=rd(u[0],u[1]);return .2+1*(1-sm(0,RW+16,d))}
const vanY=(x,y)=>rd(x,y)<RW+16?brY([x,y]):hgt(x,y)+.14;

/* ---------- veliki protivnici / major foes ----------
   parts: delovi modela, pose: gde je koji deo; a = napad 0..1, h = pogodak 0..1 */
const blob=(x,y,z,r,h,n,c)=>{cone(x,y-h/2,z,r*.5,h/2,n,c,r);cone(x,y,z,r,h/2,n,c,r*.5)};
const rx=(p,a)=>new Float32Array([1,0,0,0,0,cos(a),sin(a),0,0,-sin(a),cos(a),0,...p,1]);
const M=(p,y=0,x=0,z=0,k=1)=>mul(model(p,y,k),mul(rx([0,0,0],x),spin([0,0,0],z)));
const BE={
 zmaj:{c:[1,.42,.1],up:5,cy:3,at:k=>[k=='toplana'?-.6:0,2.6,.3],k:1.15,parts:{
  body(){const g=hex('#3f8f5a'),d=hex('#2c6b47'),b=hex('#e0c98a'),o=hex('#e07a35');blob(0,1.5,0,1.7,3,9,g);blob(0,1.35,.62,1.25,2.3,8,b);for(let i=0;i<5;i++){blob(0,2.7+i*.52,.35+i*.27,.82-i*.07,1,8,i%2?d:g);cone(0,2.8+i*.52,-.45+i*.27,.24,.65,4,o)}for(const x of[-1.15,1.15]){blob(x,.65,.75,.72,1.4,7,d);box(x,-.02,1.45,.85,.32,.8,g);for(const k of[-.27,0,.27])box(x+k,-.02,1.95,.14,.2,.3,b)}for(let i=0;i<8;i++){const x=1.2+i*.62,y=.7+sin(i*.8)*.35;blob(x,y,-.7-i*.1,.75-i*.08,.95-i*.08,7,i%2?d:g);if(i>1)cone(x,y+.3,-.7-i*.1,.16,.4,4,o)}},
  head(){const g=hex('#4aa368'),b=hex('#e0c98a');box(0,-.05,.3,1.35,.85,1.3,g);box(0,-.02,1.35,.95,.5,1.2,g);box(0,-.42,1.1,.85,.24,1.5,hex('#2c6b47'));for(const x of[-1,1]){box(x*.42,.4,.95,.34,.26,.12,hex('#ffd24d'),2);box(x*.36,.42,1.02,.09,.22,.06,INK);box(x*.62,.72,.7,.26,.14,.5,hex('#2c6b47'));cone(x*.42,.75,-.15,.2,1.35,5,b);box(x*.26,.46,1.8,.16,.1,.2,INK);for(const z of[1.2,1.55,1.85])cone(x*.36,-.02,z,.08,-.28,4,[1,1,.9])}},
  wing(){const m=hex('#d9622e'),b=hex('#2c6b47'),p=[[0,0,0],[1.7,2.3,-.3],[5.4,2.5,-.7],[4.9,.5,-.4],[3.4,-.6,-.1],[1.5,-1,0]];for(let i=1;i<5;i++)tri(p[1],p[i==1?2:i],p[i+1]||p[5],i%2?m:m.map(v=>v*.8),0,null,1);tri(p[0],p[1],p[5],m,0,null,1);for(const i of[0,2,3,4]){const[a,q]=[p[1],p[i]];quad(a,q,[q[0],q[1]+.16,q[2]+.05],[a[0],a[1]+.22,a[2]+.05],b,0,null,1)}}},
  pose:(t,a,h)=>[['body',M([0,0,0],sin(t*.7)*.1,-h*.25+a*.12)],['head',M([sin(t*.7)*.5,5+sin(t*1.6)*.12+h*.4,1.9+a*1.5-h*.8],sin(t*.9)*.35,a*.35-h*.5)],['wing',M([.9,2.4,-.5],-.25,0,sin(t*2.4)*.28+a*.5)],['wing',M([-.9,2.4,-.5],Math.PI+.25,0,sin(t*2.4)*.28+a*.5)]]},
 ala:{c:[.7,.45,1],up:4.5,cy:-.8,d:1.2,at:k=>[0,TOP[k]+2.6,-.6],k:1,parts:{
  body(){const c=['#6d6794','#5a5380','#857eae'].map(hex);[[0,.3,0,2.3,3],[-1.9,.1,-.2,1.7,2.2],[1.9,.2,-.2,1.7,2.3],[-3.1,-.3,-.4,1.1,1.5],[3.2,-.2,-.4,1.2,1.6],[-1,1.4,-.5,1.5,1.9],[1.1,1.5,-.4,1.4,1.8],[0,1.9,-.9,1.4,1.7]].forEach(([x,y,z,r,q],i)=>blob(x,y,z,r,q,9,c[i%3]));for(const x of[-1,1]){box(x*.95,.85,2.05,.72,.42,.3,hex('#ffe066'),2);box(x*.95-x*.1,.88,2.22,.16,.34,.06,INK);quad([x*.4,1.2,2.4],[x*1.6,1.65,2.2],[x*1.6,1.9,2.1],[x*.4,1.45,2.3],c[1],0,null,1);cone(x*1.2,2.3,-.2,.32,1.5,5,hex('#d8cfae'))}box(0,-.55,1.75,2.5,.75,.8,hex('#2a0f22'));for(let i=0;i<7;i++)cone(-1.05+i*.35,.2,2.2,.17,-.5,4,[1,1,.9])},
  jaw(){blob(0,-.35,0,1.6,1.1,9,hex('#5a5380'));for(let i=0;i<6;i++)cone(-.9+i*.36,-.05,1.15,.16,.5,4,[1,1,.9])},
  funnel(){const c=['#857eae','#6d6794','#5a5380'].map(hex);for(let i=0;i<7;i++)cone(sin(i*1.3)*.35,-1-i*.85,cos(i*1.7)*.35,1.35-i*.17,.75,7,c[i%3],1.6-i*.17)}},
  pose:(t,a,h)=>{const y=sin(t*1.1)*.35;return[['body',M([0,y,a*1.6-h*1.2],sin(t*.6)*.15,a*.15-h*.25,sin(t*.8)*.06)],['jaw',M([0,y-1-a*.5-.12*sin(t*3),.85+a*1.8-h*1.2],sin(t*.6)*.15,a*.3)],['funnel',M([0,y-.6,-.4],t*3.4)]]}},
 voz:{c:[.45,.75,1],up:3.5,cy:1.4,d:1,at:k=>[0,3.6,k=='most'?1:3.4],k:1.05,parts:{
  loco(){const b=hex('#31507f'),d=hex('#1e2c4a'),r=hex('#b5382b');box(0,.6,0,4.4,.35,1.8,d);box(-.7,.95,0,2.9,1.35,1.35,b);box(-.7,1.1,0,2.95,.9,1.65,b);box(1.45,.95,0,1.5,2.2,1.8,b);box(1.45,3.15,0,1.9,.2,2.1,r);cone(-1.6,2.3,0,.24,1.1,8,d,.42);cone(-.5,2.3,0,.3,.45,8,hex('#d9a441'),.2);for(const z of[-1,1])pan(1.45,2,z*.9,.8,.7,z>0?0:1,[.55,.85,1],2);box(-2.25,1.35,0,.2,.62,.62,[.8,.95,1],2);for(const z of[-.45,.45])box(-2.25,2,z,.14,.2,.24,hex('#ffd24d'),2);for(let i=0;i<5;i++)box(-2.5-.05*i,.25+.1*i,-.8+i*.4,.5,.3,.14,r);for(const x of[-1.5,-.4,.7,1.7])for(const z of[-1,1]){disc(x,.5,z>0?.95:-.98,.5,0,hex('#d9a441'),0);disc(x,.5,z>0?.99:-.94,.38,0,d,0)}},
  car(){const b=hex('#5c2b3f'),d=hex('#1e2c4a');box(0,.55,0,3.4,.3,1.7,d);box(0,.85,0,3.3,1.75,1.6,b);box(0,2.6,0,3.5,.25,1.9,hex('#8b8fa3'));for(const z of[0,1])for(let i=0;i<4;i++)pan(-1.2+i*.8,1.5,z?-.8:.8,.5,.65,z,[.55,.85,1],2);for(const x of[-1.1,1.1])disc(x,.5,.92,.42,0,hex('#d9a441'),0)}},
  pose:(t,a,h)=>{const x=sin(t*.55)*1.4-a*3+h*2,b=i=>abs(sin(t*5+i))*.09;return[['loco',M([x-3.4,b(0),0],0,0,h*.12)],['car',M([x+.55,b(1),0],0,0,-h*.05)],['car',M([x+4.25,b(2),0],0,0,h*.05)]]}},
 sat:{c:[.5,.55,1],up:7,cy:5.4,d:1.3,at:()=>[0,6.2,-3.4],k:1.05,parts:{
  body(){const c=hex('#28306b'),d=hex('#1c2250');cone(0,-9,0,5,6,12,d,4.2);cone(0,-3,0,4.2,6,12,c,2.5);cone(0,3,0,2.5,3.6,12,c,1.1);blob(0,6.2,0,1.9,1.6,10,d);for(let i=0;i<46;i++){const y=rr(-1,6),r=y<3?4.2-(y+3)*.283:2.5-(y-3)*.39,a=rr(.15,2.99);box(cos(a)*r,y,sin(a)*r,.13,.13,.13,[.75,.82,1],2)}},
  head(){const d=hex('#1c2250');blob(0,.1,-.35,1.55,3,10,d);cone(0,1.2,-.5,1.1,1.7,9,d);blob(0,0,.62,.95,2,10,hex('#d9ddf5'));for(const x of[-.36,.36]){box(x,.12,1.36,.3,.12,.16,[.55,.75,1],2)}box(0,-.45,1.3,.32,.07,.14,hex('#54304a'))},
  hand(){const c=hex('#c9cff0');blob(0,0,0,.62,.7,7,c);for(let i=0;i<4;i++)box(-.42+i*.28,-.1,.75,.18,.18,1.1,c);box(.6,-.1,.3,.5,.18,.2,c);cone(0,-.2,-1,.75,1.2,8,hex('#28306b'),.5)},
  halo(){for(let i=0;i<12;i++){const a=i/12*TAU,k=i%3?.16:.32;box(cos(a)*3.1,sin(a)*3.1-k,0,k,k*2,.12,[1,.82,.45],2)}}},
  pose:(t,a,h)=>[['body',M([0,sin(t*.8)*.15,0],0,h*-.12)],['head',M([sin(t*.5)*.25,8.5+sin(t*.8)*.2,a*1.3-h*.8],sin(t*.5)*.25,a*.25-h*.35)],['halo',M([0,8.6,-1.2],0,0,-t*.35)],['hand',M([-3.3,5.4+sin(t*1.1)*.4,3.4+a*2.4-h],.35,a*.6)],['hand',M([3.3,5.4+sin(t*1.1+2)*.4,3.4+a*2.4-h],-.35,a*.6)]]},
 obrad:{c:[1,.3,.22],up:4.5,cy:1.6,at:k=>[0,min(TOP[k],5)+2.2,k=='sat'?4.2:1.5],k:1.1,parts:{
  body(){const r=hex('#8f2329'),d=hex('#5f161c');box(0,-.2,0,4,.35,3,d);box(0,.15,0,3.6,.6,2.7,r);box(0,.75,-.15,3,.55,2.2,r);box(0,1.3,-.3,2.4,.5,1.7,r);for(const x of[-.95,.95]){box(x,1.8,-.3,.3,.6,.4,hex('#d9a441'));box(x,1.8,.15,.3,.35,.3,hex('#d9a441'))}},
  dial(){disc(0,0,0,1.15,0,hex('#efe4c8'),0);for(let i=0;i<10;i++){const a=i/12*TAU+.6;disc(cos(a)*.82,sin(a)*.82,.05,.19,0,INK,0)}disc(0,0,.05,.48,0,hex('#8f2329'),0)},
  eyes(){for(const x of[-.2,.2])box(x,-.08,.1,.18,.2,.08,hex('#ffd24d'),2)},
  tube(){const r=hex('#8f2329'),d=hex('#5f161c');box(0,.35,0,3.4,.42,.55,r);for(const x of[-1.6,1.6]){blob(x,.2,0,.62,.7,9,r);cone(x,-.35,0,.6,.28,9,d,.5)}}},
  pose:(t,a,h)=>{const y=sin(t*1.2)*.25,z=a*1.4-h,r=sin(t*31)*.05*(sin(t*1.7)>.1?1:0);return[['body',M([0,y,z],0,.12+a*.2-h*.3,r)],['dial',M([0,y+.95,z+1.42],0,-.5,-t*.9-a*4)],['eyes',M([0,y+.95,z+1.5],0,-.5)],['tube',M([0,y+2.5+a*1.2+h*.8+abs(r)*6,z-.2],0,0,r*4+h*.5)],...Array.from({length:6},(_,i)=>{const q=t*.6+i/6*TAU;return['tube',M([cos(q)*5,y+1+sin(q*2+i)*.8,sin(q)*3.2],-q,.4,sin(t*2+i)*.5,.4)]})]}},
 kvar:{c:[.35,1,.6],up:2.5,cy:4.6,at:()=>[0,.6,4.8],k:1.3,parts:{
  body(){const c=hex('#6f7a96'),d=hex('#3c445c'),y=hex('#d9a441');for(const x of[-.75,.75]){box(x,0,.1,.9,.4,1.3,d);box(x,.4,0,.45,1.5,.5,c)}box(0,1.8,0,2.8,2.4,1.8,c);box(0,1.7,0,3,.25,2,y);box(0,4.1,0,3,.2,2,d);pan(0,2.6,.9,1.3,1,0,d);for(let i=0;i<6;i++)pan(-.4+i%3*.4,2.8+(i>2?.4:0),.94,.22,.22,0,[[1,.3,.2],[1,.8,.3],[.4,1,.6]][i%3],2);for(const x of[-1.1,1.1]){cone(x,4.3,-.4,.16,1.7,6,y,.16);for(let k=0;k<4;k++)cone(x,4.5+k*.38,-.4,.36,.12,9,hex('#c8713a'),.36);blob(x,6.1,-.4,.3,.5,8,[.6,1,.8])}},
  head(){const d=hex('#3c445c');box(0,0,0,2,1.5,1.4,d);box(0,.2,.68,1.65,1.1,.1,hex('#0c2a22'));for(const x of[-.42,.42])box(x,.72,.74,.36,.3,.08,[.4,1,.65],2);for(let i=0;i<5;i++)box(-.4+i*.2,.36+(i%2)*.1,.74,.16,.09,.08,[.4,1,.65],2);cone(0,1.5,0,.05,1,5,d,.05);blob(0,2.6,0,.18,.34,6,[1,.3,.2])},
  arm(){const c=hex('#6f7a96'),d=hex('#3c445c');blob(0,0,0,.55,.9,8,d);box(0,-1.7,0,.42,1.5,.42,c);blob(0,-1.9,0,.42,.7,7,d);box(0,-2,.7,.42,.42,1.3,c);for(const x of[-.26,.26])box(x,-2,1.6,.18,.42,.7,hex('#d9a441'))}},
  pose:(t,a,h)=>[['body',M([0,0,-h*.6],sin(t*.8)*.06,-h*.14)],['head',M([0,4.35+abs(sin(t*1.8))*.12,a*.3-h*.9],sin(t*1.1)*.35,-h*.35)],['arm',M([-1.9,3.7,0],.1,sin(t*1.5)*.18-a*1.3)],['arm',M([1.9,3.7,0],-.1,-sin(t*1.5)*.18-a*1.3)]]}};
let BM={},bt=null,bg=0,ba=0,bh=0;
const beastAct=(a,good)=>{if(!ok||!bt)return;const b=BE[bt.k],p=bt.p;if(a=='hit')bh=1;else ba=1;shk=max(shk,a=='hit'?.45:.85);for(let i=0;i<(a=='hit'?good?90:45:60);i++){const q=Math.random()*TAU,v=2+Math.random()*7;bursts.push({p:[p[0],p[1]+b.cy,p[2]+2],v:a=='hit'?[cos(q)*v,3+Math.random()*7,sin(q)*v]:[cos(q)*v*.5,1+Math.random()*3,5+Math.random()*9],c:a=='hit'?[[1,.8,.3],[1,1,.8]][i%2]:b.c,t:0,l:.7+Math.random()*.8,g:a=='hit'?9:2,s:.6+Math.random()*.7})}};

/* ---------- matrice / matrices ---------- */
const mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)o[j*4+i]+=a[k*4+i]*b[j*4+k];return o},nrm=v=>{const l=hypot(...v)||1;return v.map(x=>x/l)},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const look=(e,t)=>{const f=nrm(t.map((v,i)=>v-e[i])),r=nrm(crs(f,[0,1,0])),u=crs(r,f);return{m:new Float32Array([r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,-dot(r,e),-dot(u,e),dot(f,e),1]),f,r,u}};
const model=(p,a,s=1)=>new Float32Array([cos(a)*s,0,-sin(a)*s,0,0,s,0,0,sin(a)*s,0,cos(a)*s,0,...p,1]),I=model([0,0,0],0);
const spin=(p,a)=>new Float32Array([cos(a),sin(a),0,0,-sin(a),cos(a),0,0,0,0,1,0,...p,1]);

/* ---------- šejderi / shaders ---------- */
const H='#version 300 es\nprecision highp float;precision highp int;\n';
const VS=H+`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec3 aC;layout(location=3)in float aE;uniform mat4 uVP,uM,uL;out vec3 w,n,c;out float e;out vec4 s;void main(){vec4 p=uM*vec4(aP,1.);w=p.xyz;n=mat3(uM)*aN;c=aC;e=aE;s=uL*p;gl_Position=uVP*p;}`;
const FS=H+`precision highp sampler2DShadow;in vec3 w,n,c;in float e;in vec4 s;out vec4 o;uniform sampler2DShadow uS;uniform sampler2D uLM;uniform vec3 uEye,uMoon,uMC,uSky,uGnd,uFog;uniform float uF0,uT,uPow,uFD,uMist,uWhite;uniform vec4 uD[10];uniform vec3 uDC[10];uniform float uSh;
float sh(){if(uSh<.5)return 1.;vec3 p=s.xyz/s.w*.5+.5;if(p.x<0.||p.y<0.||p.x>1.||p.y>1.||p.z>1.)return 1.;float r=0.;for(int i=0;i<4;i++)r+=texture(uS,vec3(p.xy+vec2(float(i&1)-.5,float(i>>1)-.5)/1700.,p.z-.0016));return r*.25;}
vec3 lm(vec2 p){return pow(texture(uLM,vec2((p.x*10.+600.)/1200.,(p.y*10.+380.)/768.)).rgb,vec3(1.6))*uPow;}
void main(){vec3 N=normalize(n),v=normalize(uEye-w),k;
 if(e<-.5){float a=sin(w.x*1.7+uT*1.1+sin(w.z*1.3-uT*.6)*1.4),b=sin(w.z*2.3-uT*1.4+sin(w.x*.9+uT*.5)*1.2);N=normalize(vec3(a*.09,1.,b*.09));float fr=pow(1.-max(dot(N,v),0.),3.);k=vec3(.008,.03,.06)+uSky*(.35+1.3*fr);vec3 r=reflect(-v,N);k+=uMC*pow(max(dot(r,uMoon),0.),90.)*5.;vec2 q=vec2(a,b);k+=(lm(w.xz+q*.35+vec2(0.,-2.2))+lm(w.xz+q*.6+vec2(0.,-4.4))*.7)*.55;for(int i=0;i<10;i++){vec3 d=uD[i].xyz-w;k+=uDC[i]*.12/(1.+dot(d,d)*uD[i].w);}}
 else if(e>.01){float on=e>1.5?1.:e>.88?1.:uPow;k=mix(c*.05,c*(1.75+.12*sin(uT*2.+e*90.)),clamp(on,0.,1.));}
 else{vec3 a=c;a=mix(a,vec3(.72,.8,.95),uWhite*smoothstep(.35,.8,N.y)*.82);float d=max(dot(N,uMoon),0.)*sh();vec3 L=mix(uGnd,uSky,N.y*.5+.5)+uMC*d;L+=lm(w.xz+N.xz*.6)*2.1*exp(-max(w.y-1.6,0.)*.33);for(int i=0;i<10;i++){vec3 q=uD[i].xyz-w;float g=dot(q,q);L+=uDC[i]*(.35+.65*max(dot(N,q/sqrt(g+.001)),0.))/(1.+g*uD[i].w);}k=a*L;}
 float D=length(uEye-w),f=1.-exp(-pow(max(D-uF0,0.)*uFD,1.5));float g=uMist*(.62+.36*sin(w.x*.09+uT*.16+sin(w.z*.13-uT*.1)*2.))*exp(-max(w.y,0.)*.2);k=mix(k,uFog,clamp(max(f,g),0.,1.));
 k=k*(1.+k*.12)/(1.+k*.62);o=vec4(pow(max(k,0.),vec3(1./2.2)),1.);}`;
const SV=H+`layout(location=0)in vec3 aP;uniform mat4 uL;void main(){gl_Position=uL*vec4(aP,1.);}`,SF=H+`void main(){}`;
const KV=H+`out vec2 q;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;q=p;gl_Position=vec4(p,1.,1.);}`;
const KF=H+`in vec2 q;out vec4 o;uniform vec3 uF,uR,uU,uTop,uHor,uMoon;uniform vec4 uK;uniform float uT,uDawn;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 d=normalize(uF+uR*(q.x-uK.x)*uK.z+uU*(q.y-uK.y)*uK.w);float y=max(d.y,0.);vec3 k=mix(uHor,uTop,pow(clamp(y*2.2,0.,1.),.6));vec2 s=vec2(atan(d.x,-d.z),d.y)*90.;vec2 i=floor(s);float r=h(i);if(r>.965){vec2 f=fract(s)-.5;k+=vec3(.8,.85,1.)*smoothstep(.16,0.,length(f))*(.5+.5*sin(uT*2.+r*400.))*(1.-uDawn)*smoothstep(.02,.2,y);}
 float m=dot(d,normalize(vec3(-.42,.36,-1.)));k+=vec3(1.,.93,.74)*smoothstep(.9992,.9994,m)*(1.-smoothstep(.9992,.9995,dot(d,normalize(vec3(-.405,.367,-1.)))))*1.2+vec3(.3,.36,.55)*pow(max(m,0.),160.)*.5*(1.-uDawn);
 float cl=ns(vec2(d.x*5.+uT*.012,d.y*17.))*.6+ns(vec2(d.x*12.-uT*.01,d.y*36.))*.4;k=mix(k,uHor*1.25+.01,smoothstep(.5,.85,cl)*.5*smoothstep(.0,.12,y));k=k*(1.+k*.12)/(1.+k*.62);o=vec4(pow(k,vec3(1./2.2)),1.);}`;
const PV=H+`layout(location=0)in vec3 aP;layout(location=1)in vec4 aC;layout(location=2)in float aS;uniform mat4 uVP;uniform float uPx;out vec4 c;void main(){gl_Position=uVP*vec4(aP,1.);c=aC;gl_PointSize=clamp(aS*uPx/gl_Position.w,1.,220.);}`;
const PF=H+`in vec4 c;out vec4 o;void main(){float d=length(gl_PointCoord-.5)*2.;float a=max(0.,1.-d);o=c*a*a;}`;
const XV=H+`layout(location=0)in vec3 aP;layout(location=1)in vec4 aC;uniform mat4 uVP;out vec4 c;void main(){gl_Position=uVP*vec4(aP,1.);c=aC;}`,XF=H+`in vec4 c;out vec4 o;void main(){o=c;}`;

let gl,cv,ok=false,P={},st,van,sail,hand,ptB,fxB,lmT,shT,uL,nSt,nVan,nSail,nHand,W=1,HH=1,VP=I,T=0,low=false,lost=false;
const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};return{p,u:n=>u[n]===undefined?u[n]=gl.getUniformLocation(p,n):u[n]}};
function mesh(d,l){const a=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,d.length?gl.STATIC_DRAW:gl.DYNAMIC_DRAW);const st=l.reduce((x,y)=>x+y)*4;let o=0;l.forEach((n,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,st,o);o+=n*4});return{a,b}}
const own=f=>{V=[];ox=oy=oz=0;cr=1;sr=0;f();return new Float32Array(V)};
function init(c,lo){low=lo;cv=c;try{
 gl=c.getContext('webgl2',{antialias:!lo,alpha:false,powerPreference:'high-performance'});if(!gl)return false;
 P={m:prog(VS,FS),s:prog(SV,SF),k:prog(KV,KF),p:prog(PV,PF),x:prog(XV,XF)};
 seed=7;V=[];lamps.length=smokes.length=0;const d=build();nSt=d.length/10;st=mesh(d,[3,3,3,1]);
 const vd=own(()=>{const y=hex('#e0a52e');box(-.15,.3,0,2.1,.85,1,y);box(.95,.3,0,.5,.55,.96,y);box(-.15,1.15,0,2,.1,.92,hex('#f1e5c6'));box(-.1,.52,0,2.14,.12,1.04,hex('#b5382b'));for(const z of[.5,-.5])for(const x of[-.85,-.3,.25])pan(x,.75,z,.42,.3,z>0?0:1,WARM[2],2);pan(.9,.8,0,.8,.3,2,WARM[2],2);for(const x of[-.75,.65])for(const z of[-.5,.5])box(x,.05,z,.42,.42,.14,INK);box(-.2,1.25,0,.3,.2,.3,hex('#ff5a3a'),2)});nVan=vd.length/10;van=mesh(vd,[3,3,3,1]);
 const sd=own(()=>{for(let i=0;i<4;i++){const a=i*TAU/4,p=(r,s,z=0)=>[cos(a)*r-sin(a)*s,sin(a)*r+cos(a)*s,z];quad(p(.2,-.08),p(3.4,-.08),p(3.4,.08),p(.2,.08),WOOD,0,[0,0,-9]);quad(p(.7,.08),p(3.3,.08),p(3.3,.78),p(.7,.7),hex('#eadfc6'),0,[0,0,-9])}box(0,-.2,0,.4,.4,.4,INK)});nSail=sd.length/10;sail=mesh(sd,[3,3,3,1]);
 const hd=own(()=>quad([-.05,-.12,0],[.05,-.12,0],[.04,.66,0],[-.04,.66,0],INK,0,[0,0,-9]));nHand=hd.length/10;hand=mesh(hd,[3,3,3,1]);
 BM={};ptB=mesh(new Float32Array(0),[3,4,1]);fxB=mesh(new Float32Array(0),[3,4]);
 /* mapa svetla: tople lokve ispod svetiljki */
 const k=document.createElement('canvas');k.width=1200;k.height=768;const x=k.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,1200,768);x.globalCompositeOperation='lighter';for(const[X,Y,Z,r,g,b,s]of lamps){if(Y>7)continue;const px=X*10+600,py=Z*10+380,R=34+26*s,G=x.createRadialGradient(px,py,0,px,py,R),q=(a)=>`rgba(${r*255|0},${g*255|0},${b*255|0},${a*min(1,.35+s*.35)})`;G.addColorStop(0,q(.8));G.addColorStop(.3,q(.38));G.addColorStop(1,q(0));x.fillStyle=G;x.fillRect(px-R,py-R,R*2,R*2)}
 lmT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,lmT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,k);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
 /* senke se crtaju jednom, grad stoji */
 const N=low?1024:2048,L=look([-38,62,-30].map(v=>v*1.2),[0,0,2]),r=62,O=new Float32Array([1/r,0,0,0,0,1/r,0,0,0,0,-2/200,0,0,0,-1,1]);uL=mul(O,L.m);shT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,shT);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,N,N,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])gl.texParameteri(gl.TEXTURE_2D,a,b);
 const F=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,F);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,shT,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.viewport(0,0,N,N);gl.enable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(P.s.p);gl.uniformMatrix4fv(P.s.u('uL'),false,uL);gl.bindVertexArray(st.a);gl.drawArrays(gl.TRIANGLES,0,nSt);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 V=[];if(!ok)c.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true});if(!ok)c.addEventListener('webglcontextrestored',()=>{lost=false;init(cv,low)});ok=true;api.ok=true;return true}catch(e){console.warn('3D off:',e);api.ok=false;return false}}

/* ---------- kamera / camera ---------- */
const FOV=.56,cam={x:0,y:0,z:4,d:80,p:.2,a:.35,ox:0,oy:0},goal={...cam};let first=true,shk=0,fitK='',fitV=null,mx=0,my=0;
if(typeof addEventListener=='function')addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}});
const eyeOf=c=>[c.x+sin(c.a)*cos(c.p)*c.d,c.y+sin(c.p)*c.d,c.z+cos(c.a)*cos(c.p)*c.d];
/* udaljenost pri kojoj ceo grad staje u slobodan deo ekrana */
function fit(r){const k=[r.x,r.y,r.w,r.h,W,HH].join();if(k==fitK)return fitV;fitK=k;const tall=r.h>r.w*.95,c={x:0,y:0,z:2,d:90,p:tall?1.02:.86,a:0},f=HH/2/Math.tan(FOV/2),pts=[[50,262,2],[950,205,8],[262,130,10],[74,628,0],[900,560,1],[428,560,11],[640,640,0],[745,190,12]];
 for(let i=0;i<30;i++){const e=eyeOf(c),L=look(e,[c.x,c.y,c.z]);let a=1e9,b=-1e9,g=1e9,h=-1e9,zc=0;for(const[x,y,q]of pts){const v=[(x-500)/10-e[0],q-e[1],(y-320)/10-e[2]],z=dot(v,L.f),X=f*dot(v,L.r)/z,Y=f*dot(v,L.u)/z;a=min(a,X);b=max(b,X);g=min(g,Y);h=max(h,Y);zc+=z/pts.length}c.x+=(a+b)/2*zc/f*.8;c.z-=(g+h)/2*zc/f/sin(c.p)*.8;c.d*=mix(1,max((b-a)/r.w,(h-g)/r.h),.7)}
 return fitV={...c,ox:(r.x+r.w/2)/W*2-1,oy:1-(r.y+r.h/2)/HH*2}}
const pt=[],fx=[],bursts=[],puffs=[];let snow=null,wx={mist:0,white:0,pow:1,snow:0,eho:0},tod=.5;
const px=(p,c,a,s)=>pt.push(p[0],p[1],p[2],c[0],c[1],c[2],a,s);
const ft=(...v)=>{for(const[p,c,a]of v)fx.push(p[0],p[1],p[2],c[0]*a,c[1]*a,c[2]*a,0)};
function ring(X,Y,Z,r,w,c,a){for(let i=0;i<40;i++){const p=(t,q)=>[X+cos(t)*q,Y,Z+sin(t)*q],s=i/40*TAU,u=(i+1)/40*TAU;ft([p(s,r),c,a],[p(u,r),c,a],[p(u,r+w),c,0],[p(s,r),c,a],[p(u,r+w),c,0],[p(s,r+w),c,0]);ft([p(s,r),c,a],[p(u,r),c,a],[p(u,max(0,r-w)),c,0],[p(s,r),c,a],[p(u,max(0,r-w)),c,0],[p(s,max(0,r-w)),c,0])}}
function frame(dt,s){if(!ok||lost)return;T+=dt;const calm=s.calm;
 const dpr=min(devicePixelRatio||1,low?1:2),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;if(cv.width!=(w*dpr|0)||cv.height!=(h*dpr|0)){cv.width=w*dpr|0;cv.height=h*dpr|0}W=w;HH=h;
 if(s.menu)Object.assign(goal,w>h?{x:2,y:5.5,z:0,d:66,p:.2,a:.32+(calm?0:sin(T*.05)*.22),ox:.24,oy:-.2}:{x:2,y:5,z:0,d:86,p:.22,a:.3+(calm?0:sin(T*.05)*.2),ox:0,oy:.08});
 else{const f=fit(s.rect);Object.assign(goal,f);if(s.focus){const[x,y]=LOC[s.focus]||HQP,k=TOP[s.focus]??6;Object.assign(goal,{x:(x-500)/10,y:hgt(x,y)+k*.35,z:(y-320)/10,ox:f.ox,oy:f.oy,d:36*max(1,min(2.6,.5*HH/s.rect.h)),p:.5,a:calm?0:-.35+sin(T*.12)*.1});if(s.near){goal.d=min(goal.d,40)*.72;goal.p=.24;goal.a=calm?.2:.3+sin(T*.07)*.16}if(s.beast&&s.beast.loc==s.focus){const b=BE[s.beast.k];const o=b.at(s.focus);goal.x+=o[0];goal.y=max(hgt(x,y),0)+o[1]+b.cy;goal.z+=o[2]*.6;goal.d*=b.d||1.12;goal.p=.3}}else if(!calm)goal.a=mx*-.09,goal.p=f.p+my*.05}
 const k=first||calm?1:1-exp(-dt*(s.menu?1.5:2.6));for(const i in goal)cam[i]=mix(cam[i],goal[i],k);first=false;shk=max(0,shk-dt*2.2);
 const j=calm?0:shk*shk*.9,c={...cam,x:cam.x+sin(T*61)*j,y:cam.y+cos(T*53)*j},eye=eyeOf(c),L=look(eye,[c.x,c.y,c.z]),t=Math.tan(FOV/2),as=w/h,n=.8,f=420,pj=new Float32Array([1/(t*as),0,0,0,0,1/t,0,0,-c.ox,-c.oy,-(f+n)/(f-n),-1,0,0,-2*f*n/(f-n),0]);VP=mul(pj,L.m);
 /* doba noći i vreme */
 const e=1-exp(-dt*(1.6));tod=mix(tod,s.tod,first?1:e);for(const[a,b]of[['mist',s.wx=='magla'?.85:s.wx=='sneg'?.12:.05],['white',s.wx=='sneg'?1:0],['pow',s.wx=='struja'?.04:1],['snow',s.wx=='sneg'?1:0],['eho',s.wx=='eho'?1:0]])wx[a]=mix(wx[a],b,e);
 const dusk=1-sm(0,.2,tod),dawn=sm(.86,1.25,tod),l3=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));let top=l3([.012,.026,.085],[.05,.05,.15],dusk),hor=l3([.05,.09,.22],[.36,.15,.2],dusk*.8),mc=l3([.62,.82,1.4],[1.0,.75,.85],dusk*.6),sky=l3([.17,.25,.48],[.3,.26,.44],dusk*.7),gnd=l3([.055,.065,.13],[.1,.07,.1],dusk);
 top=l3(top,[.16,.3,.6],dawn);hor=l3(hor,[1.05,.5,.24],dawn);mc=l3(mc,[1.7,1.05,.62],dawn);sky=l3(sky,[.42,.42,.55],dawn);gnd=l3(gnd,[.22,.16,.14],dawn);if(wx.eho>.01){hor=l3(hor,[.26,.1,.46],wx.eho*.8);sky=l3(sky,[.27,.15,.56],wx.eho*.85);mc=l3(mc,[.85,.5,1.6],wx.eho*.8)}const dk=1-(1-wx.pow)*.5;
 let fog=l3(hor.map(v=>v*.62),[.4,.47,.62],wx.mist*.95);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.DEPTH_BUFFER_BIT);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);
 gl.useProgram(P.k.p);const K=P.k.u;gl.uniform3fv(K('uF'),L.f);gl.uniform3fv(K('uR'),L.r);gl.uniform3fv(K('uU'),L.u);gl.uniform4f(K('uK'),c.ox,c.oy,t*as,t);gl.uniform3fv(K('uTop'),top);gl.uniform3fv(K('uHor'),hor);gl.uniform1f(K('uT'),calm?0:T);gl.uniform1f(K('uDawn'),dawn);gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLES,0,3);
 /* dinamička svetla: pozivi i kombiji */
 const D=new Float32Array(40),C=new Float32Array(30);let q=0;const light=(p,c,i,k)=>{if(q<10){D.set([...p,k],q*4);C.set(c.map(v=>v*i),q*3);q++}};pt.length=fx.length=0;
 const calls=s.calls||[],vans=s.vans||[],bn=s.beast;
 /* protivnik izraste kad se poziv javi, a potone kad ode */
 ba=max(0,ba-dt*1.5);bh=max(0,bh-dt*1.7);if(bn&&!bt){bt={k:bn.k,loc:bn.loc};bg=calm?1:0}
 if(bt){const go=bn&&bn.k==bt.k&&bn.loc==bt.loc;bg=min(1,max(0,bg+(go?dt*.9:-dt*1.6)));if(!go&&bg<=0)bt=null}
 if(bt){const b=BE[bt.k],[x,y]=LOC[bt.loc],o=b.at(bt.loc),g=calm?+(bg>0):1-(1-bg)**3;bt.p=[(x-500)/10+o[0],max(hgt(x,y),0)+o[1],(y-320)/10+o[2]];bt.m=b.pose(calm?0:T,sin(min(1,ba)*Math.PI),bh*bh).map(([n,m])=>[n,mul(model([bt.p[0],bt.p[1]-(1-g)*5,bt.p[2]],0,b.k*max(.01,g)),m)]);light([bt.p[0],bt.p[1]+5,bt.p[2]+6],[1,.9,.8],2.2*g,.03);light([bt.p[0]-3,bt.p[1]+1,bt.p[2]+3],b.c,(2.4+ba*4)*g,.06)}
 for(const a of calls){const[x,y]=LOC[a.loc],X=(x-500)/10,Z=(y-320)/10,Y=max(hgt(x,y),-.8)+.2,h=TOP[a.loc]+1.2,pl=.7+.3*sin(T*(a.hot?9:3.2));light([X,Y+2.2,Z+2.4],a.c,2.6*pl,.09);
  for(const[b,o]of[[1.05,.14],[.4,.32]]){const r=L.r,p=(k,y,t)=>[[X+r[0]*b*k,Y+y,Z+r[2]*b*k],a.c,t*pl*o];ft(p(-1,0,0),p(0,0,1),p(0,h,.55),p(-1,0,0),p(0,h,.55),p(-1,h,0),p(1,0,0),p(0,0,1),p(0,h,.55),p(1,0,0),p(0,h,.55),p(1,h,0))}
  const g=(T*(a.hot?1.1:.5))%1;ring(X,Y+.1,Z+.6,1.2+g*4.2,.5,a.c,(1-g)*.55)}
 for(const v of vans){const r=PATH[v.loc],p=route(v.loc,v.q),X=(p.x-500)/10,Z=(p.y-320)/10,Y=vanY(p.x,p.y),a=p.a+(v.back?Math.PI:0);v.m=model([X,Y,Z],-a,.92);const F=[cos(a),sin(a)];
  if(!v.park){light([X+F[0]*2.6,Y+1.1,Z+F[1]*2.6],[1,.8,.45],1.7,.22);const S=[-F[1],F[0]];for(const o of[-.3,.3]){const b=[X+F[0]*1.05+S[0]*o,Y+.5,Z+F[1]*1.05+S[1]*o],q=(d,k,al)=>[[X+F[0]*d+S[0]*k,Y+.12,Z+F[1]*d+S[1]*k],[1,.85,.5],al];ft([b,[1,.85,.5],.3],q(5,o-.95,0),q(5,o+.95,0));px(b,[1,.85,.55],0,.9)}}
  px([X,Y+1.5,Z],[1,.25,.12],0,1.2+.8*sin(T*14+X));
  /* putanja svetli do cilja */
  if(!v.back&&!v.park)for(let i=0;i<r.L/7;i++){const u=((i*7+(calm?0:T*14)%7)/r.L);if(u<v.q||u>1)continue;const w=route(v.loc,u);px([(w.x-500)/10,vanY(w.x,w.y)+.25,(w.y-320)/10],[.9,.3,.14],0,.62)}}
 /* eho: krugovi se šire od sat-kule preko grada */
 if(wx.eho>.05){const[a,b]=LOC.sat;for(let i=0;i<4;i++){const g=((calm?0:T*.09)+i/4)%1;ring((a-500)/10,1.2,(b-320)/10,2+g*58,1.1,[.62,.42,1],wx.eho*.42*(1-g))}}
 light([0,4,4],[1,.62,.25],1.1,.05);
 /* glavni prolaz */
 gl.enable(gl.DEPTH_TEST);gl.useProgram(P.m.p);const U=P.m.u;gl.uniformMatrix4fv(U('uVP'),false,VP);gl.uniformMatrix4fv(U('uL'),false,uL);gl.uniform3fv(U('uEye'),eye);gl.uniform3fv(U('uMoon'),nrm([-38,62,-30]));for(const[a,b]of[['uMC',mc],['uSky',sky],['uGnd',gnd]])gl.uniform3fv(U(a),b.map(v=>v*dk));gl.uniform3fv(U('uFog'),fog);gl.uniform1f(U('uT'),calm?0:T);gl.uniform1f(U('uPow'),wx.pow*(1-dawn*.6));gl.uniform1f(U('uF0'),c.p>.4?c.d*.95:12);gl.uniform1f(U('uFD'),c.p>.4?.013:.0066+wx.mist*.003);gl.uniform1f(U('uMist'),wx.mist*.8);gl.uniform1f(U('uWhite'),wx.white);gl.uniform1f(U('uSh'),1);gl.uniform4fv(U('uD'),D);gl.uniform3fv(U('uDC'),C);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,shT);gl.uniform1i(U('uS'),0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,lmT);gl.uniform1i(U('uLM'),1);
 const put=(m,n,M)=>{gl.uniformMatrix4fv(U('uM'),false,M);gl.bindVertexArray(m.a);gl.drawArrays(gl.TRIANGLES,0,n)};put(st,nSt,I);for(const v of vans)put(van,nVan,v.m);
  if(bt){gl.uniform1f(U('uSh'),0);const ms=BM[bt.k]??=Object.fromEntries(Object.entries(BE[bt.k].parts).map(([n,f])=>{const d=own(f);return[n,{m:mesh(d,[3,3,3,1]),n:d.length/10}]}));for(const[n,m]of bt.m)put(ms[n].m,ms[n].n,m);gl.uniform1f(U('uSh'),1)}
 {const[x,y]=LOC.vetrenjaca,Y=hgt(x,y);put(sail,nSail,spin([(x-500)/10,Y+4.4,(y-320)/10+1.45],calm?.4:T*(wx.snow>.5?1.4:.5)));const[a,b]=LOC.sat,m=s.min??0;for(const g of[m/60,m/720])put(hand,nHand,spin([(a-500)/10,hgt(a,b)+5.2,(b-320)/10+1.13+(g==m/60?.03:.02)],-g*TAU))}
 /* sjaj, dim, sneg, varnice */
 for(const l of lamps){const red=l[4]<.2,b=red?.45+.55*(sin(T*2.6+l[0])>0):1,o=red?1:wx.pow;if(b*o>.05)px([l[0],l[1],l[2]],[l[3]*.55*b*o,l[4]*.55*b*o,l[5]*.55*b*o],0,1.5+l[6]*1.1)}
 if(!calm)for(const m of smokes)if(Math.random()<dt*2.6*min(1,m[3]))puffs.push([m[0],m[1],m[2],0,m[3],Math.random()]);
 for(let i=puffs.length;i--;){const p=puffs[i];p[3]+=dt*.22;if(p[3]>1){puffs.splice(i,1);continue}p[1]+=dt*(.7+p[4]*.35);p[0]+=dt*(.5+p[5]*.35);const a=.24*sin(p[3]*Math.PI)*(1-p[3]*.3),q=(sky[0]+sky[1]+sky[2])/3;px(p,[(q+.2)*a,(q+.2)*a,(q+.26)*a],a,(1.3+p[3]*4)*(.6+p[4]*.7))}
 if(wx.snow>.03){snow??=Array.from({length:low?350:900},()=>[Math.random(),Math.random(),Math.random(),.6+Math.random()*.6]);const r=cam.d*.62;for(const z of snow){const y=((z[1]-T*.045*z[3]*(calm?0:1))%1+1)%1,X=c.x+(((z[0]+sin(T*.3+z[2]*9)*.02)%1)-.5)*r*2.2,Z=c.z+(z[2]-.35)*r*1.7;px([X,y*r*.8-1,Z],[.75*wx.snow,.85*wx.snow,wx.snow],0,.24*z[3]*cam.d/60)}}
 else if(!calm&&wx.mist<.4)for(let i=0;i<34;i++){const a=i*2.4;px([sin(a*3.1)*46+sin(T*.3+a)*1.6,.9+sin(T*.7+a*2)*.6,cos(a*1.7)*24+4+cos(T*.25+a)*1.4],[.35,.45,.12].map(v=>v*(.5+.5*sin(T*1.7+a*5))),0,.55)}
 for(let i=bursts.length;i--;){const b=bursts[i];b.t+=dt;if(b.t>b.l){bursts.splice(i,1);continue}b.v[1]-=dt*b.g;for(let a=0;a<3;a++)b.p[a]+=b.v[a]*dt;const f=1-b.t/b.l;px(b.p,b.c.map(v=>v*f*1.5),0,b.s*(.5+f))}
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
 if(fx.length){gl.useProgram(P.x.p);gl.uniformMatrix4fv(P.x.u('uVP'),false,VP);gl.bindVertexArray(fxB.a);gl.bindBuffer(gl.ARRAY_BUFFER,fxB.b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(fx),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,fx.length/7)}
 gl.useProgram(P.p.p);gl.uniformMatrix4fv(P.p.u('uVP'),false,VP);gl.uniform1f(P.p.u('uPx'),cv.height/2/t);gl.bindVertexArray(ptB.a);gl.bindBuffer(gl.ARRAY_BUFFER,ptB.b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(pt),gl.DYNAMIC_DRAW);gl.drawArrays(gl.POINTS,0,pt.length/8);gl.depthMask(true)}
/* tačka na mapi u pikselima ekrana */
function screen(x,y,up=0){const p=[(x-500)/10,max(hgt(x,y),-.9)+up,(y-320)/10],m=VP,w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];return[((m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12])/w*.5+.5)*W,(.5-(m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13])/w*.5)*HH]}
function burst(loc,good){if(!ok)return;const[x,y]=LOC[loc],Y=max(hgt(x,y),0)+TOP[loc]*.6;if(!good)shk=1;for(let i=0;i<(good?110:46);i++){const a=Math.random()*TAU,v=2+Math.random()*(good?8:4);bursts.push({p:[(x-500)/10,Y,(y-320)/10],v:[cos(a)*v,good?6+Math.random()*9:2+Math.random()*3,sin(a)*v],c:good?[[1,.72,.25],[.5,1,.6],[1,.45,.25],[1,.95,.7]][i%4]:[[.9,.16,.08],[.25,.22,.25]][i%2],t:0,l:1.1+Math.random()*1.1,g:good?9:4,s:.5+Math.random()*.6})}}
const api={ok:false,init,frame,route,screen,burst,shake:a=>{shk=max(shk,a)},top:k=>TOP[k]+(bt&&bt.loc==k?BE[bt.k].up*bg:0),beast:beastAct,ways:PATH};return api})();
