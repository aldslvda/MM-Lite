((S)=>{
const {multiply:mul,translate:T,rotateX:RX,rotateY:RY,rotateZ:RZ,scale:D,transformPoint:pt,identity:I}=S.M4,{add,sub,scale,normalize,lerp,len}=S.V3,rad=Math.PI/180;
const sphere=S.createSphere(),blade=S.createScapulaBlade(),weight=S.createDumbbellMesh(),arrow=S.createArrowMesh(),box=S.createBoxMesh(),bone='#e9d7b8',cyan='#22d3ee';
function smooth(points,radii,center){let p=[],r=[];for(let i=0;i<points.length-1;i++)for(let j=0;j<5;j++){
 let t=j/5,a=points[i-1]||points[i],b=points[i],c=points[i+1],d=points[i+2]||c;
 let q=b.map((v,k)=>v+.5*t*(c[k]-a[k]+t*(2*a[k]-5*v+4*c[k]-d[k]+t*(3*(v-c[k])+d[k]-a[k]))));let radius=radii[i]*(1-t)+radii[i+1]*t;
 if(center){let v=sub(q,center);if(len(v)<.51+radius)q=add(center,scale(normalize(v),.51+radius))}p.push(q);r.push(radius)
 }p.push(points.at(-1));r.push(radii.at(-1));return S.createTube(p,r)}
S.Scene=class{
 constructor(engine){this.engine=engine}
 render(s,o,time){let g=this.engine;g.begin();let n=0,labels={},pulse=.5+.5*Math.sin(time*.007),warn=s.impingementLevel>.45;
 const ball=(p,r,c=bone,a=1,l=0,m=I())=>g.draw('sphere',sphere,mul(m,T(p),D(typeof r==='number'?[r,r,r]:r)),c,a,l),tube=(p,r,c=bone,a=1,l=0,center=null)=>g.draw('tube'+n++,smooth(p,r,center),I(),c,a,l),vector=(p,d,h,c,w=.115)=>g.draw('arrow',arrow,S.orientArrowMatrix(p,d,h,w),c,1,.28);
 const torso='#46759b';g.draw('bench',box,mul(T([-3.5,-4,-2.55]),D([2.2,4,.26])),'#27405b',.4);g.draw('bench',box,mul(T([-3.5,-8,0]),D([2.4,.25,2.8])),'#35516b',.65);
 ball([-3.5,-3,0],[3,4,1.85],torso,.11);ball([-3.5,2,.1],[1.17,1.55,1.13],torso,.16);tube([[-3.5,-7,-1],[-3.5,-3,-1.55],[-3.5,1,-.65]],[.26,.25,.21],'#83a8bc',.24);
 for(let i=0;i<7;i++){let y=-.45-i*.55;tube([[-3.5,y,-1.46],[-1.8,y,-1.21],[-1.06,y-.3,.1],[-2,y-.62,1.25],[-3.5,y-.7,1.49]],[.06,.08,.08,.07,.045],'#80adce',.16)}
 let rot=s.scapulaUpwardRotDeg*rad,B=mul(T([0,.32*Math.sin(rot),0]),RY(-30*rad),RZ(rot),RX(-rot*.14)),b=p=>pt(B,p),center=add(b([0,0,0]),[0,s.superiorMigrationMm*.045,0]),wrap=p=>add(center,sub(b(p),b([0,0,0])));
 const H=mul(T(center),RY(-o.planeAngleDeg*rad),RZ(o.elevationDeg*rad),RY(s.externalRotDeg*rad)),h=p=>pt(H,p);
 g.draw('blade',blade,B,bone);tube([[-3.22,.02,-.23],[-2,.27,-.49],[-1,.65,-.49],[-.37,.88,-.38],[.08,.93,-.14],[.26,.92,.16]].map(b),[.06,.13,.17,.16,.145,.11],bone,1,o.selected==='acromion'?.35:0);
 tube([[-.85,.12,0],[-.84,.51,.45],[-.6,.46,.77]].map(b),[.17,.14,.09]);tube([[-3.5,.18,1.54],[-2,.27,1.66],b([-.71,.92,.48]),b([.14,.95,.26])],[.15,.12,.125,.15]);
 ball([-.65,0,0],[.16,.49,.33],bone,1,0,B);let rim=Array.from({length:33},(_,i)=>{let t=i*Math.PI/16;return b([-.48,.46*Math.cos(t),(.32-.05*Math.cos(t))*Math.sin(t)])});tube(rim,rim.map(()=>.043),'#95dee2',1,o.selected==='glenoid'?.4:0);
 ball(center,.52,'#fff0d6',1,o.selected==='head'?.25:0);let gt=h([.46,-.16,-.06]),lt=h([.23,-.16,.42]);ball(gt,.19,bone,1,o.selected==='greater'?.4:0);ball(lt,.13);
 let elbow=h([.14,-5.15,0]);tube([[.13,-.14,0],[.26,-.57,0],[.2,-1.5,0],[.14,-4.6,0],[.14,-5.15,0]].map(h),[.39,.325,.204,.18,.29]);ball(elbow,.32);
 let fore=normalize([.085,1,Math.max(0,(65-o.elevationDeg)/42)]),wrist=add(elbow,scale(fore,4.15)),hand=add(wrist,scale(fore,.42));for(let sign of [-1,1])tube([elbow,lerp(elbow,wrist,.27),wrist].map((p,i)=>add(p,[sign*[.1,.16,.125][i],0,0])),[.16,.1,.135]);ball(hand,[.32,.35,.27]);g.draw('weight',weight,mul(T(hand),RY(-.37),D([1.45,1.4,1.4])),'#7189a6');
 Object.assign(labels,{head:center,greater:gt,acromion:b([.16,.92,0]),glenoid:b([-.48,-.26,.23])});
 function muscle(key,points,radii,alpha=1){let active=o.selected===key,dim=o.selected&&!active,level=o[key]??1,hot=key==='supraspinatus'&&warn;
 let c=hot?'#ff324f':S.MUSCLE_INFO[key][2],l=(active?.4:0)+(hot?.3*pulse:.14*level);labels[key]=points[1];let a=alpha*(dim?.42:1)*(.5+.5*level);
 tube(points.slice(0,-1),radii.slice(0,-1),c,a,l,center);tube(points.slice(-2),radii.slice(-2),hot?c:key==='supraspinatus'?'#74dafa':'#e5d6ce',a,l,center)}
 for(let j=-1;j<=1;j++){let y=j*.41;
 muscle('subscap',[b([-2.9,-.59+y*1.9,.04]),b([-1.99,-.46+y,.29]),b([-.84,-.18+y*.49,.43]),wrap([-.23,y*.27,.63]),lt],[.09,.245,.154,.084,.055]);
 muscle('infra',[b([-3,-.72+y*1.5,-.3]),b([-2,-.56+y,-.49]),b([-.86,-.27+y*.57,-.43]),wrap([-.1,y*.32,-.63]),wrap([.39,y*.25,-.43]),gt],[.09,.23,.15,.083,.062,.045]);
 let mid=h([.95,-.68,j*.45]);muscle('deltoid',[b([-.2,.94,j*.46]),wrap([.61,.74,j*.5]),mid,h([.72,-1.6,j*.29]),h([.38,-2.48,0])],[.14,.23,.31,.23,.05],o.opacity/100)}
 for(let j=0;j<2;j++)muscle('teresMinor',[b([-2.5,-2.48+j*.39,-.19]),b([-1.61,-1.43+j*.24,-.36]),b([-.7,-.65+j*.14,-.41]),wrap([.04,-.4+j*.09,-.54]),wrap([.44,-.3,-.34]),h([.42,-.36,-.13])],[.06,.145,.115,.075,.06,.042]);
 if(o.tendon)muscle('supraspinatus',[b([-2.92,.44,-.22]),b([-1.91,.62,-.28]),b([-.86,.7,-.16]),wrap([-.23,.62,0]),wrap([.27,.535,-.08]),gt],[.07,.19,.109,.066,.051,.046]);
 if(o.vectors){vector(wrap([.93,0,.36]),[0,1,0],.25+s.deltoidShear*.014,'#ff8855');vector(wrap([0,-.47,.51]),[-.85,-.8,0],.1+s.cuffDepression*.015,cyan)}
 if(o.roll){let path=Array.from({length:12},(_,i)=>wrap([.57*Math.cos(i*.16),.57*Math.sin(i*.16),.52]));tube(path,path.map(()=>.024),'#ffc858');vector(path.at(-1),sub(path.at(-1),path.at(-2)),.16,'#ffc858',.08);vector(wrap([-.51,.27,.47]),[0,-1,0],.07+s.glideNorm*.84,cyan,.08)}
 if(s.impingementLevel>.2)ball(b([.15,.71,0]),.3,'#ff1739',.16+.22*pulse,.5);g.finish();return Object.fromEntries(Object.entries(labels).map(([k,p])=>[k,S.M4.projectToScreen(g.vp,p,g.canvas.clientWidth,g.canvas.clientHeight)]))
 }
};})(window.ShoulderSim);