// Zaobljeni oblici za likove: ista mera kao kutije i kupe iz world.js, ali sa mekim ivicama i glatkim senčenjem.
// Rounded shapes for the figures: the same measures as the boxes and cones in world.js, with soft edges and smooth shading.
// Oči, obrve i usta su takođe ovde. Svaka tačka dobija e=-0.2: šejder po tome zna da je lik i crta ivicu svetla.
window.RoundOf=({quad,box,cone,Pt,low,INK})=>{
const{sin,cos,min,max,abs,PI,hypot,pow,sign}=Math,TAU=PI*2,mix=(a,b,t)=>a+(b-a)*t;
/* prsten zaobljenog pravougaonika, tri tačke po uglu */
const ring=(cx,y,cz,hw,hd,k)=>{const r=min(hw,hd)*k,o=[];for(const[sx,sz,a]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<3;i++){const t=(a+i/2)*PI/2;o.push(Pt(cx+sx*(hw-r)+cos(t)*r,y,cz+sz*(hd-r)+sin(t)*r))}return o};
const skin=(R,col,e,o)=>{const n=R[0].length;for(let j=1;j<R.length;j++)for(let i=0;i<n;i++){const q=(i+1)%n;quad(R[j-1][i],R[j-1][q],R[j][q],R[j][i],col,e,o)}for(const r of[R[0],R.at(-1)])for(let i=1;i<n-1;i+=2)quad(r[0],r[i],r[i+1],r[min(i+2,n-1)],col,e,o)};
function flat(x,y,z,w,h,d,w2,d2,col,dx,dz,e){const o=Pt(x+dx/2,y+h/2,z+dz/2),b=[[-1,1],[1,1],[1,-1],[-1,-1]],lo=b.map(([a,q])=>Pt(x+a*w/2,y,z+q*d/2)),hi=b.map(([a,q])=>Pt(x+dx+a*w2/2,y+h,z+dz+q*d2/2));for(let i=0;i<4;i++){const j=(i+1)%4;quad(lo[i],lo[j],hi[j],hi[i],col,e,o)}quad(...hi,col,e,o);quad(...lo,col,e,o)}
function tap(x,y,z,w,h,d,w2,d2,col,dx=0,dz=0,e=0){const s=min(max(w,w2),max(d,d2),h);if(low||h<=0||s<.045||max(w,d,h)<.1)return flat(x,y,z,w,h,d,w2,d2,col,dx,dz,e);
 const b=min(h*.36,s*.24,.075),R=[[0,b],[b*.3,b*.32],[b,0],[h-b,0],[h-b*.3,b*.32],[h,b]].map(([v,i])=>{const u=v/h,q=min(i,.42*min(mix(w,w2,u),mix(d,d2,u)));return ring(x+dx*u,y+v,z+dz*u,max(.004,mix(w,w2,u)/2-q),max(.004,mix(d,d2,u)/2-q),.62)});skin(R,col,e,Pt(x+dx/2,y+h/2,z+dz/2))}
/* puna lopta: k 2 je elipsoid, veće je punije */
function ell(x,y,z,rx,ry,rz,col,e=0,k=2,n=0){n=n||(max(rx,ry)>.2?18:max(rx,ry)>.08?12:9);const m=max(5,n*.5|0),o=Pt(x,y,z),c=(v,q)=>sign(v)*pow(abs(v),2/q),R=[];for(let j=0;j<=m;j++){const a=-PI/2+PI*j/m,q=c(cos(a),k),r=[];for(let i=0;i<n;i++){const t=i/n*TAU;r.push(Pt(x+cos(t)*rx*q,y+c(sin(a),k)*ry,z+sin(t)*rz*q))}R.push(r)}for(let j=1;j<=m;j++)for(let i=0;i<n;i++){const q=(i+1)%n;quad(R[j-1][i],R[j-1][q],R[j][q],R[j][i],col,e,o)}}
const seg=(r,n)=>low||n<6?n:max(n,r>.24?18:r>.1?13:9);
const blob=(x,y,z,r,h,n,col,e=0)=>low?(cone(x,y-h/2,z,r*.5,h/2,n,col,r,e),cone(x,y,z,r,h/2,n,col,r*.5,e)):n<6&&r<.06?ell(x,y,z,r,h/2,r,col,e,2,7):ell(x,y,z,r,h/2,r,col,e,2.35);
const cone2=(x,y,z,r,h,n,col,r2=0,e=0)=>cone(x,y,z,r,h,seg(r,n),col,r2,e),cyl=(x,y,z,r,h,n,col,e=0)=>cone2(x,y,z,r,h,n,col,r,e);
const box2=(x,y,z,w,h,d,col,e=0)=>tap(x,y,z,w,h,d,w,d,col,0,0,e);
/* glatke normale: strane koje se blago lome dele svetlo, oštri uglovi ostaju oštri */
function smooth(d,crease=.42){const n=d.length/10,M=new Map(),K=new Array(n);for(let i=0;i<n;i++){const j=i*10,k=((Math.round(d[j]*400)+8e3)*16e3+Math.round(d[j+1]*400)+8e3)*16e3+Math.round(d[j+2]*400)+8e3;K[i]=k;const t=i-i%3,a=t*10,ux=d[a+10]-d[a],uy=d[a+11]-d[a+1],uz=d[a+12]-d[a+2],vx=d[a+20]-d[a],vy=d[a+21]-d[a+1],vz=d[a+22]-d[a+2],A=hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx);let l=M.get(k);l||M.set(k,l=[]);if(A>1e-9)l.push(d[j+3],d[j+4],d[j+5],A)}
 const N=new Float32Array(n*3);for(let i=0;i<n;i++){const j=i*10,x=d[j+3],y=d[j+4],z=d[j+5],l=M.get(K[i]);let a=0,b=0,c=0;for(let q=0;q<l.length;q+=4)if(l[q]*x+l[q+1]*y+l[q+2]*z>crease){a+=l[q]*l[q+3];b+=l[q+1]*l[q+3];c+=l[q+2]*l[q+3]}const h=hypot(a,b,c);if(h>1e-12){N[i*3]=a/h;N[i*3+1]=b/h;N[i*3+2]=c/h}else{N[i*3]=x;N[i*3+1]=y;N[i*3+2]=z}}
 for(let i=0;i<n;i++){const j=i*10;d[j+3]=N[i*3];d[j+4]=N[i*3+1];d[j+5]=N[i*3+2];if(!d[j+9])d[j+9]=-.2}return d}
/* oko: beonjača, dužica, zenica, sjaj i crta trepavica; svetleće oči ostaju jedna užarena tačka */
function eye(x,y,z,s,col,e,w=[.8,.76,.7]){if(e)return ell(x,y+s*.55,z,s*.62,s*.66,.035,col,e);const Y=y+s*.55,a=s*.86;ell(x,Y,z-.012,a,a*1.06,.036,w);ell(x*.985,Y-.002,z+.008,a*.66,a*.74,.03,col);ell(x*.985,Y-.002,z+.02,a*.34,a*.4,.024,INK);ell(x+a*.22,Y+a*.3,z+.036,a*.16,a*.17,.012,[1,.98,.92],1.6);for(let i=-2;i<3;i++)ell(x+i*a*.38,Y+a*(1.03-i*i*.09),z+.004,a*.3,.008,.03,INK)}
/* obrva: tilt gore ka nosu je briga, dole je ljutnja */
const brow=(y,z,g,col,w=.13,tilt=0)=>{for(const s of[-1,1])for(let i=0;i<6;i++){const u=i/5-.5;ell(s*(g+u*w*.86),y+.018-tilt*u*.1-u*u*.05,z-abs(u)*.03+.012,w*.22,.022-abs(u)*.012,.03,col)}};
const lips=(y,z,w,col,c=.016)=>{for(let i=0;i<5;i++){const u=i/2-1;ell(u*w/2,y+c*u*u,z-u*u*.012,w*.17,.0125,.016,col)}};
/* ud: kapsula od zgloba do zgloba, pa se lakat i koleno savijaju bez šava */
const limb=(y0,r0,y1,r1,col,sz=1.08)=>{const n=low?7:12,q=low?2:3,R=[],o=Pt(0,(y0+y1)/2,0);for(let j=0;j<=q;j++){const a=PI/2*(1-j/q);R.push([y0+sin(a)*r0,cos(a)*r0])}for(let j=0;j<=q;j++){const a=-PI/2*j/q;R.push([y1+sin(a)*r1,cos(a)*r1])}const G=R.map(([y,r])=>Array.from({length:n},(v,i)=>Pt(cos(i/n*TAU)*r,y,sin(i/n*TAU)*r*sz)));for(let j=1;j<G.length;j++)for(let i=0;i<n;i++){const k=(i+1)%n;quad(G[j-1][i],G[j-1][k],G[j][k],G[j][i],col,0,o)}};
/* okrugao okvir naočara */
const hoop=(x,y,z,r,col,t=.012,sy=1)=>{const n=low?8:18,m=5,p=(i,j)=>{const a=i/n*TAU,b=j/m*TAU,q=r+cos(b)*t;return Pt(x+cos(a)*q,y+sin(a)*q*sy,z+sin(b)*t)};for(let i=0;i<n;i++){const a=(i+.5)/n*TAU,o=Pt(x+cos(a)*r,y+sin(a)*r*sy,z);for(let j=0;j<m;j++)quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),col,0,o)}};
return{limb,hoop,tap,box:box2,cone:cone2,cyl,blob,ell,smooth,eye,brow,lips}};
