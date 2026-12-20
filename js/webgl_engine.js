((S)=>{
const {sin,cos,PI}=Math,add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),scale=(a,k)=>a.map(v=>v*k),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x],len=a=>Math.hypot(...a),normalize=a=>scale(a,1/(len(a)||1)),lerp=(a,b,t)=>add(a,scale(sub(b,a),t));
S.V3={add,sub,scale,dot,cross,len,normalize,lerp};
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],O=[0,0,0],basis=(a=X,b=Y,c=Z,d=O)=>[...a,0,...b,0,...c,0,...d,1];
const mul=(a,b)=>b.map((_,i)=>[0,1,2,3].reduce((s,k)=>s+a[i%4+k*4]*b[i-i%4+k],0));
function rot(axis,t){const u=normalize(axis),r=v=>add(add(scale(v,cos(t)),scale(cross(u,v),sin(t))),scale(u,dot(u,v)*(1-cos(t))));return basis(r(X),r(Y),r(Z))}
function point(m,p){return [0,1,2].map(i=>m[i]*p[0]+m[i+4]*p[1]+m[i+8]*p[2]+m[i+12])}
const M=S.M4={identity:()=>basis(),multiply:(...ms)=>ms.reduce(mul),translate:p=>basis(X,Y,Z,p),scale:([x,y,z])=>basis(scale(X,x),scale(Y,y),scale(Z,z)),rotateAxis:rot,rotateX:t=>rot(X,t),rotateY:t=>rot(Y,t),rotateZ:t=>rot(Z,t),transformPoint:point,
 perspective(f,a,n,b){let t=1/Math.tan(f/2);return [t/a,0,0,0,0,t,0,0,0,0,(b+n)/(n-b),-1,0,0,2*b*n/(n-b),0]},
 lookAt(e,p){let z=normalize(sub(e,p)),x=normalize(cross(Y,z)),y=cross(z,x);return basis(...[0,1,2].map(i=>[x[i],y[i],z[i]]),[x,y,z].map(v=>-dot(v,e)))},
 inverseTranspose3x3(m){let [a,b,c]=[0,4,8].map(i=>m.slice(i,i+3)),v=cross(b,c);return scale([...v,...cross(c,a),...cross(a,b)],1/(dot(a,v)||1))},
 projectToScreen(m,p,w,h){let q=point(m,p),d=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];return d<=0?null:[(1+q[0]/d)*w/2,(1-q[1]/d)*h/2]}};
function grid(n,k,fn){let v=[],idx=[];for(let i=0;i<=n;i++)for(let j=0;j<=k;j++){v.push(...fn(i,j*2*PI/k));let a=i*(k+1)+j;if(i<n&&j<k)idx.push(a,a+1,a+k+1,a+1,a+k+2,a+k+1)}return {v,idx}}
S.createSphere=(r=1,n=18,k=28)=>grid(n,k,(i,t)=>{let a=PI*i/n,p=[sin(a)*cos(t),cos(a),sin(a)*sin(t)];return [...scale(p,r),...p]});
S.createTube=(ps,rs,k=12,closed=true)=>{
 let p=ps.slice(),r=rs.slice();if(closed){p.unshift(p[0]);p.push(p.at(-1));r.unshift(0);r.push(0)}
 let u,frames=p.map((q,i)=>{let a=normalize(sub(p[i+1]||q,p[i-1]||q));if(!len(a))a=Y;if(!u||Math.abs(dot(u,a))>.99)u=Math.abs(a[2])<.95?Z:X;let b=normalize(cross(a,u));u=cross(b,a);return [u,b]});
 return grid(p.length-1,k,(i,t)=>{let [a,b]=frames[i],v=add(scale(a,cos(t)),scale(b,sin(t)));return [...add(p[i],scale(v,r[i])),...v]})};
function solid(points,faces){let v=[],idx=[];for(let face of faces){let [a,b,c]=face.map(i=>points[i]),n=normalize(cross(sub(b,a),sub(c,a)));for(let i of face){idx.push(v.length/6);v.push(...points[i],...n)}}return {v,idx}}
S.createBoxMesh=()=>solid(Array.from({length:8},(_,i)=>[1,2,4].map(b=>i&b?1:-1)),[...[[0,2,3,1],[4,5,7,6],[0,1,5,4],[2,6,7,3],[1,3,7,5],[0,4,6,2]].flatMap(([a,b,c,d])=>[[a,b,c],[a,c,d]])]);
S.createScapulaBlade=()=>{let p=[[-.53,.1,0],[-1.25,.87,-.1],[-3.18,.6,-.23],[-3.35,-.35,-.2],[-2.61,-3.08,-.14],[-1.12,-.83,0]],f=[];for(let i=0;i<6;i++)f.push([6,i,(i+1)%6],[7,(i+1)%6,i]);return solid([...p,[-2,-.6,.11],[-2,-.6,-.32]],f)};
S.createArrowMesh=()=>S.createTube([0,.7,.701,1].map(y=>[0,y,0]),[.38,.38,1,0]);
S.orientArrowMatrix=(p,d,l,r)=>{let y=normalize(d),x=normalize(cross(y,Math.abs(y[2])>.95?X:Z));return basis(scale(x,r),scale(y,l),scale(cross(x,y),r),p)};
S.createDumbbellMesh=()=>S.createTube([-1,-.97,-.61,-.58,-.57,.57,.58,.61,.97,1].map(x=>[x,0,0]),[.39,.45,.45,.4,.075,.075,.4,.45,.45,.39],24);
const vertex=`precision mediump float;
attribute vec3 aPosition,aNormal; uniform mat4 uModel,uVP; uniform mat3 uNormal; varying vec3 N,P;
void main(){vec4 world=uModel*vec4(aPosition,1.);P=world.xyz;N=uNormal*aNormal;gl_Position=uVP*world;}`;
const fragment=`precision mediump float;
varying vec3 N,P;uniform vec3 uColor,uEye;uniform float uOpacity,uEmissive;
void main(){vec3 n=normalize(N),v=normalize(uEye-P);float rim=pow(1.-min(1.,abs(dot(n,v))),3.);
vec3 light=vec3(.38+.1*n.y)+vec3(.74,.68,.60)*max(0.,dot(n,normalize(vec3(.5,.8,.6))))+vec3(.26,.36,.48)*max(0.,dot(n,normalize(vec3(-.7,.3,-.7))));gl_FragColor=vec4(uColor*(light+uEmissive)+rim*vec3(.21,.31,.38),uOpacity);}`;
S.WebGLEngine=class{
 constructor(canvas){let g=this.g=canvas.getContext('webgl',{antialias:true,alpha:true});if(!g)throw Error('请启用 WebGL');this.canvas=canvas;let pr=g.createProgram();for(let [type,src] of [[g.VERTEX_SHADER,vertex],[g.FRAGMENT_SHADER,fragment]]){let sh=g.createShader(type);g.shaderSource(sh,src);g.compileShader(sh);if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(sh));g.attachShader(pr,sh)}g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))throw Error(g.getProgramInfoLog(pr));g.useProgram(pr);
 this.u={};for(let k of ['uModel','uVP','uNormal','uColor','uEye','uOpacity','uEmissive'])this.u[k]=g.getUniformLocation(pr,k);this.attrs=['aPosition','aNormal'].map(k=>g.getAttribLocation(pr,k));g.enable(g.DEPTH_TEST);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);this.pool=new Map();this.goal=[.3,.1,10,-.7,0,0];this.cam=this.goal.slice();
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);this.last=[e.clientX,e.clientY]};canvas.onpointermove=e=>{if(!canvas.hasPointerCapture(e.pointerId))return;let [x,y]=this.last;this.goal[0]-=(e.clientX-x)*.009;this.goal[1]=Math.max(-1.54,Math.min(1.54,this.goal[1]+(e.clientY-y)*.009));this.last=[e.clientX,e.clientY]};canvas.onwheel=e=>{e.preventDefault();this.goal[2]=Math.max(3,Math.min(50,this.goal[2]*Math.exp(e.deltaY*.001)))};
 }
 begin(){const c=this.canvas,g=this.g,d=Math.min(devicePixelRatio||1,2),w=Math.max(1,Math.round(c.clientWidth*d)),h=Math.max(1,Math.round(c.clientHeight*d));if(c.width!==w||c.height!==h){c.width=w;c.height=h}g.viewport(0,0,w,h);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);this.queue=[];this.cam=lerp(this.cam,this.goal,.14);let [t,p,r,...target]=this.cam;r*=Math.max(1,.96*h/w);this.eye=add(target,scale([sin(t)*cos(p),sin(p),cos(t)*cos(p)],r));this.vp=mul(M.perspective(.74,w/h,.05,120),M.lookAt(this.eye,target));g.uniformMatrix4fv(this.u.uVP,false,this.vp);g.uniform3fv(this.u.uEye,this.eye)}
 draw(id,mesh,m,color,opacity=1,glow=0){if(opacity>0)this.queue.push({id,mesh,m,color,opacity,glow})}
 finish(){const g=this.g,u=this.u;for(let blend of [false,true]){g.depthMask(!blend);if(blend)g.enable(g.BLEND);else g.disable(g.BLEND);for(let {id,mesh,m,color,opacity,glow} of this.queue){if((opacity<1)!==blend)continue;let buf=this.pool.get(id);if(!buf){buf={v:g.createBuffer(),i:g.createBuffer()};this.pool.set(id,buf)}g.bindBuffer(g.ARRAY_BUFFER,buf.v);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,buf.i);if(mesh!==buf.mesh){g.bufferData(g.ARRAY_BUFFER,new Float32Array(mesh.v),g.DYNAMIC_DRAW);if(buf.mesh?.idx.length!==mesh.idx.length)g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(mesh.idx),g.STATIC_DRAW);buf.mesh=mesh}
 this.attrs.forEach((a,i)=>{g.enableVertexAttribArray(a);g.vertexAttribPointer(a,3,g.FLOAT,false,24,i*12)});g.uniformMatrix4fv(u.uModel,false,m);g.uniformMatrix3fv(u.uNormal,false,M.inverseTranspose3x3(m));g.uniform3fv(u.uColor,color.slice(-6).match(/../g).slice(-3).map(v=>parseInt(v,16)/255));g.uniform1f(u.uOpacity,opacity);g.uniform1f(u.uEmissive,glow);g.drawElements(g.TRIANGLES,mesh.idx.length,g.UNSIGNED_SHORT,0)}}g.depthMask(true);g.disable(g.BLEND)}
};})(window.ShoulderSim);