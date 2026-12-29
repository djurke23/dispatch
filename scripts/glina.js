// Likovi za vajara (vajar.js): delovi u istoj meri kao u room.js. Trup kreće od kukova, glava od vrata, ruke i noge od zgloba nadole.
// Figures for the sculptor: same measures as in room.js. The torso starts at the hips, the head at the neck, limbs hang down from their joint.
window.GLINA=({hex,INK,clay,part,flip,tufts,strand,ns,h3,ss,mix,cl,dist})=>{
const{sin,cos,min,max,abs,PI,hypot,sqrt}=Math,TAU=PI*2,mx=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
/* očna jabučica okrenuta napred, sa oštrim prelazima: r=[ugao, boja] od zenice ka rubu */
const ball=(out,x,y,z,r,rs,yaw=0,pit=0)=>{const n=26,p=(a,b)=>{let X=sin(a)*cos(b),Y=sin(a)*sin(b),Z=cos(a);const Y2=Y*cos(pit)-Z*sin(pit),Z2=Y*sin(pit)+Z*cos(pit),X2=X*cos(yaw)+Z2*sin(yaw),Z3=-X*sin(yaw)+Z2*cos(yaw);return[X2,Y2,Z3]};let a0=0,c0=rs[0][1];for(const[a1,c1,sharp]of rs){const c=sharp?c1:c0;for(let i=0;i<n;i++){const b=i/n*TAU,d=(i+1)/n*TAU,v=(a,b,c)=>{const q=p(a,b);return[x+q[0]*r,y+q[1]*r,z+q[2]*r,...q,...c,-.3]};out.push(...v(a0,b,c),...v(a0,d,c),...v(a1,d,c1),...v(a0,b,c),...v(a1,d,c1),...v(a1,b,c1))}a0=a1;c0=c1}},
glint=(out,x,y,z,r,c=[1,.97,.9])=>{for(let i=0;i<10;i++){const a=i/10*TAU,b=(i+1)/10*TAU;for(const[u,v]of[[0,0],[cos(a),sin(a)],[cos(b),sin(b)]])out.push(x+u*r,y+v*r,z,0,0,1,...c,1.6)}};
const eyeOut=f=>{const o=[];f(o);return new Float32Array(o)};
return{...window.LJUDI?.({hex,INK,clay,part,flip,tufts,strand,ns,h3,ss,mix,cl,mx,ball,glint,eyeOut}),...window.NOVI?.({hex,INK,clay,part,flip,ns,h3,ss,mix,mx,ball,glint,eyeOut,dist}),
}};
