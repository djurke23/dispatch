// Život u bazi: ko do koga prošeta, šta zajedno rade, i ko gde igra na slavlju. Samo slika, pravila ne dira.
// Life at the base: who walks over to whom, what they do together, and who dances where at a party. Picture only, no rules.
/* scena: a = [lik, putanja od svog mesta, okret na kraju, pokret iz MOVE], d koliko traje, l od kog nivoa dvorišta ili terase, w ko mora da bude tu.
   Sedi se sa [.., 's', visina, pokret iz act()]. Putanje zaobilaze nameštaj, pa nove tačke proveri na slici. */
const SETNJA={
 soba:[
  {d:8,a:[['osma',[[-2.75,-3.3],[-1.9,-2.75]],.35,'talk']]},
  {d:7,a:[['osma',[[-2.75,-3.3],[-2.2,-2.6],[.75,-2.65],[.98,-4.9]],PI_(1),'look']]},
  {d:9,w:['mrak'],a:[['kvar',[[2.35,2.6],[2.45,1.9]],-2.7,'talk']]},
  {d:8,w:['roga'],a:[['ajvar',[[-5.5,1.75],[-5.1,1.65]],1.75,'bow']]},
  {d:7,a:[['bezimeni',[[2.1,-3],[1.2,-2.7],[.75,-3.3]],-1.35,'calm']]},
  {d:8,w:['osma'],a:[['promaja',[[-1.9,-3.9],[-2.35,-3.9]],-2.1,'talk']]},
  {d:9,w:['mrak'],a:[['strmka',[[1.35,1.5]],1.9,'argue']]}],
 dvor:[
  {d:9,a:[['strmka',[[.2,3.2],[1.95,3.75]],1.2,'talk'],['todorac',[],-1.2,'raise']]},
  {d:10,l:2,a:[['todorac',[[1.5,3.2],[-1.7,3.4],[-2.75,1.8],[-5.6,1.35]],-1.1,'fix']]},
  {d:14,l:2,a:[['strmka',[[-2.4,4.7],[-4.1,4.72],[-4.1,4.3]],3.02,'s',.5,'cards'],['vule',[[-2.9,1.1],[-4.3,1.75],[-4.5,2.6]],.12,'s',.5,'cards']]},
  {d:9,a:[['bezimeni',[[1.95,-2.6],[2,-.4],[1.65,.65]],-1.57,'calm']]},
  {d:8,w:['bezimeni'],a:[['hush',[[4.2,-2.7],[2.5,-2.9],[2.45,-3.6]],3.1,'talk']]},
  {d:9,w:['vule'],a:[['strmka',[[-1.2,1.75]],-2.3,'dance']]}],
 terasa:[
  {d:10,l:1,a:[['luca',[[-1.7,-3.4],[-3.3,-1.4],[-2.9,2.3],[-3.1,3.6],[-4,3.85]],-2.65,'look']]},
  {d:12,l:3,a:[['luca',[[-.6,-2.2],[-.2,.1]],1.5,'dance'],['promaja',[[2.6,-3],[1.2,-1.6],[.95,.1]],-1.5,'dance']]},
  {d:9,l:3,w:['drekavka'],a:[['ljiljak',[[1.1,-3],[.45,-.3]],.35,'w_ljiljak']]},
  {d:8,a:[['ljiljak',[[.05,-4.25]],-1.5,'talk']]},
  {d:8,w:['promaja'],a:[['ljiljak',[[3.2,-4.1]],1.5,'argue']]},
  {d:9,l:3,w:['ljiljak'],a:[['promaja',[[2.4,-3.2],[-1.2,-2.4],[-1.9,-2.2]],-2.1,'fix']]}]};
function PI_(k){return Math.PI*k}
/* slavlje: mesta u krugu, prvo ona napred */
const FETA={dvor:[[-1.35,3.05],[1.15,3.3],[-.1,3.75],[2.65,3.35],[-2.75,2.2],[3.35,.7],[-3.35,-.9],[2.75,-1],[-1.95,-2.35],[1.55,-2.35],[-.25,-2.75],[-3.4,-2.6],[3.9,2.3],[.55,4.7],[-1.9,4.6],[2.1,4.7],[-4.3,.9],[-4.9,-1.9]],soba:[[-2.95,2.75],[-1.75,3.05],[1.35,1.75],[-2.75,1.05],[1.05,.45],[.75,-2.65],[-1.35,-2.75],[-2.7,-3],[1.9,-2.7],[2.15,-1.2],[-3.6,3.1],[1.6,3],[1.75,4.6],[-5.3,.9],[-3.5,-1.6],[2.2,.1],[-.6,3.3],[2.1,-3.6]]};
const FETM=['dance','clap','win','dance','cheer','win'];
window.LifeOf=K=>{const{hypot,atan2,PI,min,max}=Math,TAU=PI*2;let ar='',W=3,now=null,last=-1,yes=0;const P={};
 const turn=(a,b,k)=>{let d=b-a;d-=TAU*Math.round(d/TAU);return a+d*k};
 /* s: {area, who, base, still}; SPOT su stalna mesta */
 function step(dt,s,SPOT){if(s.area!=ar||s.still){ar=s.area;now=null;W=2.2;for(const k in P)delete P[k]}if(s.still)return;yes=max(0,yes-dt);
  if(s.fete)return;
  if(!now){if((W-=dt)>0)return;const L=SETNJA[ar]||[],ok=L.map((q,i)=>i).filter(i=>i!=last&&(L[i].l||0)<=(s.base[ar]??9)&&[...(L[i].w||[]),...L[i].a.map(a=>a[0])].every(k=>s.who.includes(k)&&SPOT[k]));if(!ok.length){W=6;last=-1;return}
   last=ok[Math.random()*ok.length|0];now={q:L[last],st:0,t:0};for(const a of now.q.a){const o=SPOT[a[0]],w=[[o[0],o[1]],...a[1]];let l=0;const D=w.map((p,i)=>l+=i?hypot(p[0]-w[i-1][0],p[1]-w[i-1][1]):0);P[a[0]]={w,D,l,u:0,rot:o[2],home:o[2],a}}}
  let all=1;for(const a of now.q.a){const p=P[a[0]],dir=now.st==2?-1:1,v=1.05*(K.gait?.(a[0])||1);if(now.st!=1)p.u=max(0,min(p.l,p.u+dir*v*dt));const there=now.st==2?p.u<=0:p.u>=p.l;
   let i=1;while(i<p.D.length-1&&p.D[i]<p.u)i++;const A=p.w[i-1]||p.w[0],B=p.w[i]||p.w[0],n=(p.D[i]??0)-(p.D[i-1]??0)||1,k=p.l?(p.u-(p.D[i-1]??0))/n:0;p.x=A[0]+(B[0]-A[0])*k;p.z=A[1]+(B[1]-A[1])*k;p.go=!there&&now.st!=1;
   const want=p.go?atan2((B[0]-A[0])*dir,(B[1]-A[1])*dir):now.st==2?p.home:a[2];p.rot=turn(p.rot,want,1-Math.exp(-dt*7));if(!there||now.st==2&&Math.abs(turn(0,want-p.rot,1))>.06)all=0}
  if(now.st==1){if((now.t+=dt)>now.q.d){now.st=2}}else if(all){if(now.st==2){for(const a of now.q.a)delete P[a[0]];now=null;W=3+Math.random()*4}else{now.st=1;now.t=0}}}
 /* gde je lik sada: null na svom mestu, {x,z,a,mv} stoji ili hoda, {x,z,a,seat,k} sedi */
 const at=(id,s)=>{if(s.fete&&!s.still){const L=FETA[ar]||FETA.soba,n=s.who.length-1,i0=s.who.indexOf(id),/* najširi stoji pozadi */h=s.who.indexOf('hush'),i=h<0||i0<h?i0:i0==h?n:i0-1,p=L[i];if(!p)return null;return{x:p[0],z:p[1],a:atan2(-p[0]*.55,7-p[1])+(i%2?.18:-.18),mv:yes?'cheer':FETM[(i*5+(id.length))%FETM.length],ph:i*.37}}const p=P[id];if(!p||p.x==null)return null;const a=p.a;return p.go?{x:p.x,z:p.z,a:p.rot,mv:'walk'}:now?.st==1||now?.st==0&&p.l?a[3]=='s'?{x:p.x,z:p.z,a:p.rot,seat:a[4],k:a[5]}:{x:p.x,z:p.z,a:p.rot,mv:a[3]}:{x:p.x,z:p.z,a:p.rot,mv:'stand'}};
 return{step,at,cheer(){yes=3.4},/* za probu */play(i){last=-1;now=null;W=0;const L=SETNJA[ar];if(L){const o=L[i];SETNJA[ar]=[o];setTimeout(()=>SETNJA[ar]=L,400)}},get busy(){return !!now}}};
