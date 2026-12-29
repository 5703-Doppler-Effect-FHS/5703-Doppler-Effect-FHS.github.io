// CAD practice grader. Runs in the browser; the uploaded file never leaves the computer.
const Grader=(()=>{
  // ---- read files ----
  function readSTL(buf){
    const dv=new DataView(buf), n=buf.byteLength>84?dv.getUint32(80,true):0;
    if(n&&buf.byteLength===84+n*50){
      const t=new Float64Array(n*9);
      for(let i=0;i<n;i++)for(let k=0;k<9;k++)t[i*9+k]=dv.getFloat32(84+i*50+12+k*4,true);
      return t;
    }
    const s=new TextDecoder().decode(buf), out=[]; const re=/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g; let m;
    if(!/^\s*solid/i.test(s))throw Error("This does not look like an STL file. In Fusion, right click the body, choose Save As Mesh, and pick STL.");
    while(m=re.exec(s))out.push(+m[1],+m[2],+m[3]);
    if(!out.length||out.length%9||out.some(v=>!isFinite(v)))throw Error("This STL file looks empty or damaged. Try exporting it again.");
    return Float64Array.from(out);
  }
  const fromModel=m=>{const t=new Float64Array(m.f.length*3);m.f.forEach((i,k)=>{for(let c=0;c<3;c++)t[k*3+c]=m.v[i*3+c]/1000});return t};
  // ---- measure ----
  function box(t){const b=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let i=0;i<t.length;i++){const k=i%3;if(t[i]<b[k])b[k]=t[i];if(t[i]>b[k+3])b[k+3]=t[i]}return b}
  const dims=b=>[b[3]-b[0],b[4]-b[1],b[5]-b[2]];
  function volume(t){let v=0;for(let i=0;i<t.length;i+=9)v+=t[i]*(t[i+4]*t[i+8]-t[i+5]*t[i+7])-t[i+1]*(t[i+3]*t[i+8]-t[i+5]*t[i+6])+t[i+2]*(t[i+3]*t[i+7]-t[i+4]*t[i+6]);return Math.abs(v)/6}
  // Join shared corners, count through holes, and find round edges.
  function topo(t){
    t=t.map(v=>Math.round(v*1000)/1000); // same rounding for every file
    const b=box(t), q=Math.max(...dims(b))*2e-5, map=new Map(), P=[], F=[];
    for(let i=0;i<t.length;i+=9){const f=[];for(let k=0;k<3;k++){const x=t[i+k*3],y=t[i+k*3+1],z=t[i+k*3+2],key=Math.round(x/q)+","+Math.round(y/q)+","+Math.round(z/q);let id=map.get(key);if(id===undefined){id=P.length;P.push([x,y,z]);map.set(key,id)}f.push(id)}
      if(f[0]!==f[1]&&f[1]!==f[2]&&f[0]!==f[2])F.push(f)}
    const thin=F.map(([a,c,d])=>{const A=P[a],C=P[c],D=P[d],u=C.map((v,k)=>v-A[k]),w=D.map((v,k)=>v-A[k]),x=Math.hypot(u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]);return x<q*Math.max(Math.hypot(...u),Math.hypot(...w),Math.hypot(C[0]-D[0],C[1]-D[1],C[2]-D[2]))}); // slivers have no real direction
    const N=F.map(([a,c,d])=>{const u=P[c].map((v,k)=>v-P[a][k]),w=P[d].map((v,k)=>v-P[a][k]);const n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...n)||1;return n.map(v=>v/l)});
    const E=new Map(); F.forEach((f,i)=>{for(let k=0;k<3;k++){const a=f[k],c=f[(k+1)%3],key=a<c?a*4e6+c:c*4e6+a;const e=E.get(key);e?e.push(i):E.set(key,[i])}});
    let closed=true; const par=P.map((_,i)=>i), find=i=>{while(par[i]!==i)i=par[i]=par[par[i]];return i};
    const near=new Map(), add=(a,c)=>{(near.get(a)||near.set(a,[]).get(a)).push(c)};
    for(const [key,fs] of E){const a=Math.floor(key/4e6),c=key%4e6;par[find(a)]=find(c);if(fs.length!==2){closed=false;continue}
      if(thin[fs[0]]||thin[fs[1]])continue;
        const n=N[fs[0]],m=N[fs[1]];if(n[0]*m[0]+n[1]*m[1]+n[2]*m[2]<.72){add(a,c);add(c,a)}}
    const used=new Set(P.length?F.flat():[]), bodies=new Set([...used].map(find)).size, chi=used.size-E.size+F.length;
    // round edges
    const seen=new Set(), rings=[];
    for(const [s,ns] of near){ if(seen.has(s)||ns.length!==2)continue;
      const loop=[s];seen.add(s);let prev=s,cur=ns[0],ok=true;
      while(cur!==s){const e=near.get(cur);if(e.length!==2||seen.has(cur)){ok=false;break}seen.add(cur);loop.push(cur);const nx=e[0]===prev?e[1]:e[0];prev=cur;cur=nx}
      if(!ok||loop.length<8)continue;
      // center from the perimeter, so uneven corner spacing does not matter
      const p=loop.map(i=>P[i]),c=[0,0,0];let L=0;p.forEach((a,i)=>{const d=p[(i+1)%p.length],l=Math.hypot(a[0]-d[0],a[1]-d[1],a[2]-d[2]);L+=l;for(let k=0;k<3;k++)c[k]+=l*(a[k]+d[k])/2});for(let k=0;k<3;k++)c[k]/=L;
      const rs=p.map(a=>Math.hypot(a[0]-c[0],a[1]-c[1],a[2]-c[2])),r=rs.reduce((x,y)=>x+y)/rs.length;
      if(Math.max(...rs)-Math.min(...rs)<Math.max(.03*r,.02))rings.push({c,r});
    }
    return {closed,bodies,holes:closed?Math.round(bodies-chi/2):null,rings};
  }
  // ---- fill a grid with the solid ----
  function fill(t,o,h,n){
    const [nx,ny,nz]=n, cols=Array(nx*ny), g=new Uint8Array(nx*ny*nz);
    for(let i=0;i<t.length;i+=9){
      const x0=t[i],y0=t[i+1],z0=t[i+2],x1=t[i+3],y1=t[i+4],z1=t[i+5],x2=t[i+6],y2=t[i+7],z2=t[i+8];
      const D=(y1-y2)*(x0-x2)+(x2-x1)*(y0-y2); if(Math.abs(D)<1e-12)continue;
      const a=Math.max(0,Math.ceil((Math.min(x0,x1,x2)-o[0])/h[0])),b=Math.min(nx-1,Math.floor((Math.max(x0,x1,x2)-o[0])/h[0]));
      const c=Math.max(0,Math.ceil((Math.min(y0,y1,y2)-o[1])/h[1])),d=Math.min(ny-1,Math.floor((Math.max(y0,y1,y2)-o[1])/h[1]));
      for(let ix=a;ix<=b;ix++)for(let iy=c;iy<=d;iy++){
        const x=o[0]+ix*h[0],y=o[1]+iy*h[1],u=((y1-y2)*(x-x2)+(x2-x1)*(y-y2))/D,v=((y2-y0)*(x-x2)+(x0-x2)*(y-y2))/D,w=1-u-v;
        if(u<0||v<0||w<0)continue; const k=ix*ny+iy; (cols[k]||(cols[k]=[])).push(u*z0+v*z1+w*z2);
      }
    }
    for(let k=0;k<cols.length;k++){const z=cols[k];if(!z)continue;z.sort((p,q)=>p-q);
      for(let i=0;i+1<z.length;i+=2){const a=Math.max(0,Math.ceil((z[i]-o[2])/h[2])),b=Math.min(nz-1,Math.floor((z[i+1]-o[2])/h[2]));for(let j=a;j<=b;j++)g[k*nz+j]=1}}
    return g;
  }
  // The odd offsets keep grid points away from flat faces and shared edges.
  const grid=(b,n,at=[.4871,.5237,.5113])=>{const d=dims(b),p=.04,h=d.map((v,k)=>v*(1+2*p)/n[k]);return {n,h,o:d.map((v,k)=>b[k]-v*p+h[k]*at[k])}};
  const iou=(a,b)=>{let i=0,u=0;for(let k=0;k<a.length;k++){i+=a[k]&b[k];u+=a[k]|b[k]}return u?i/u:0};
  const turns=(()=>{const r=[];for(const p of [[0,1,2],[1,2,0],[2,0,1],[0,2,1],[2,1,0],[1,0,2]])for(let s=0;s<8;s++){const g=[s&1?-1:1,s&2?-1:1,s&4?-1:1],odd=p[0]===0&&p[1]===2||p[0]===2&&p[1]===1||p[0]===1&&p[1]===0;r.push({p,g,flip:g[0]*g[1]*g[2]*(odd?-1:1)<0})}return r})();
  const move=(t,m,s)=>{const o=new Float64Array(t.length);for(let i=0;i<t.length;i+=3)for(let k=0;k<3;k++)o[i+k]=t[i+m.p[k]]*m.g[k]+s[k];return o};
  const pt=(c,m,s)=>[0,1,2].map(k=>c[m.p[k]]*m.g[k]+s[k]);
  const f1=v=>String(+(Math.round(v*10)/10).toFixed(1)), f2=v=>String(+(Math.round(v*100)/100).toFixed(2));
  function where(c,b){const d=dims(b),w=[],names=[["left","right"],["front","back"],["bottom","top"]];for(let k=0;k<3;k++){if(d[k]<Math.max(...d)*.15)continue;const u=(c[k]-b[k])/d[k];if(u<.34)w.push(names[k][0]);else if(u>.66)w.push(names[k][1])}return w.length?w.reverse().join(" "):"middle"}

  function grade(ref,mine){
    const notes=[], good=[], bR=box(ref), dR=dims(bR), vR=volume(ref), tR=topo(ref);
    let v=volume(mine); if(!(v>0))throw Error("This file has no solid shape in it. Check that you exported a body, not a sketch.");
    // units
    const k=Math.cbrt(v/vR), size=Math.max(...dims(box(mine)))/Math.max(...dR);
    for(const [f,name] of [[.1,"centimeters"],[1/25.4,"inches"],[.001,"meters"]])if(Math.abs(k/f-1)<.12&&Math.abs(size/f-1)<.12){mine=mine.map(x=>x/f);v=volume(mine);notes.push(`Your file was exported in ${name}. We converted it this time. Choose millimeters next time.`);break}
    const tM=topo(mine);
    // best way to line the two parts up
    const g=grid(bR,[26,26,26]), R=fill(ref,g.o,g.h,g.n); let best=null,flip=null;
    const bM=box(mine);
    const ring=(m,s)=>{let e=0;for(const a of tR.rings){let d=9;for(const x of tM.rings){const c=pt(x.c,m,s);d=Math.min(d,Math.hypot(c[0]-a.c[0],c[1]-a.c[1],c[2]-a.c[2])+Math.abs(x.r-a.r))}e+=d}return tR.rings.length?e/tR.rings.length/9:0};
    for(const m of turns){
      const lo=[0,1,2].map(i=>m.g[i]>0?bM[m.p[i]]:-bM[m.p[i]+3]),hi=[0,1,2].map(i=>m.g[i]>0?bM[m.p[i]+3]:-bM[m.p[i]]);
      const s=[0,1,2].map(i=>(bR[i]+bR[i+3]-lo[i]-hi[i])/2), err=[0,1,2].reduce((e,i)=>e+Math.abs(hi[i]-lo[i]-dR[i])/dR[i],0);
      const score=iou(R,fill(move(mine,m,s),g.o,g.h,g.n))-.05*err, c={m,s,lo,hi,score,rank:score-.05*ring(m,s)}; // small holes barely change the overlap, so they break ties
      if(m.flip){if(!flip||c.rank>flip.rank)flip=c}else if(!best||c.rank>best.rank+1e-9)best=c;
    }
    const g2=grid(bR,[56,56,56]), R2=fill(ref,g2.o,g2.h,g2.n); 
    // try lining up by each face as well as by the middle
    const settle=c=>{let top=null;const opt=[0,1,2].map(i=>{const mid=c.s[i],a=bR[i]-c.lo[i],b=bR[i+3]-c.hi[i];return Math.abs(a-b)<.02?[mid]:[mid,a,b]});
      for(const x of opt[0])for(const y of opt[1])for(const z of opt[2]){const s=[x,y,z],sc=iou(R2,fill(move(mine,c.m,s),g2.o,g2.h,g2.n))-.05*ring(c.m,s);if(!top||sc>top.sc+1e-6)top={sc,s}}return {...c,...top}};
    best=settle(best); if(flip.rank>best.rank+.004||flip.rank>best.rank-.02&&settle(flip).sc>best.sc+.01){notes.push("Your part is a mirror image of the drawing. Check which side the features are on.")}
    const M=move(mine,best.m,best.s), b=box(M), d=dims(b);
    // fine comparison over both parts
    const all=[0,1,2].map(i=>Math.min(b[i],bR[i])).concat([3,4,5].map(i=>Math.max(b[i],bR[i]))), dA=dims(all), big=Math.max(...dA);
    // a sample line can land exactly on an edge and read wrong, so take a second set of lines if the first shows a difference
    const cells=dA.map(x=>Math.max(40,Math.round(110*Math.sqrt(x/big)))), look=at=>{const G=grid(all,cells,at);return [G,fill(ref,G.o,G.h,G.n),fill(M,G.o,G.h,G.n)]};
    let [G,A,B]=look(); if(iou(A,B)<1){const two=look([.3719,.6143,.4327]);if(iou(two[1],two[2])>iou(A,B))[G,A,B]=two}
    const over=iou(A,B), cell=G.h[0]*G.h[1]*G.h[2];
    // 1. overall shape, 30 points
    const shape=30*Math.max(0,Math.min(1,(over-.7)/.295));
    // 2. outside size, 25 points
    const names=["Width (left to right)","Depth (front to back)","Height (bottom to top)"]; let sz=0;const badAxis=[];
    [0,1,2].forEach(i=>{const e=d[i]-dR[i],round=tR.rings.some(x=>Math.abs(x.r*2-dR[i])<.1),tol=Math.max(.15,dR[i]*(round?.01:.002)),f=Math.max(0,1-Math.max(0,Math.abs(e)-tol)/(dR[i]*.1));sz+=f;
      if(Math.abs(e)>tol){badAxis.push(i);notes.push(`${names[i]} is ${f2(d[i])} mm. It should be ${f1(dR[i])} mm, so it is ${f1(Math.abs(e))} mm too ${e>0?"big":"small"}.`)}});
    if(!badAxis.length)good.push("Outside size is right."); sz*=25/3;
    // 3. amount of material, 10 points
    const dv=(v-vR)/vR, vol=10*Math.max(0,1-Math.max(0,Math.abs(dv)-.004)/.1);
    // 4. holes and round edges, 35 points
    const mineR=tM.rings.map(x=>({c:pt(x.c,best.m,best.s),r:x.r,used:false})), bad=[]; let pts=0; const said=new Map(), say=(t,c)=>said.set(t,(said.get(t)||0)+1);
    const dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]);
    const slack=(p,q)=>{const e=[0,1,2].map(i=>badAxis.includes(i)&&Math.abs(p[i]-q[i])<=Math.abs(d[i]-dR[i])+.2?0:p[i]-q[i]);return Math.hypot(...e)};
    const left=[]; for(const a of tR.rings){const x=mineR.filter(x=>!x.used&&slack(x.c,a.c)<.2&&Math.abs(x.r-a.r)<Math.max(.06,a.r*.01))[0];if(x){x.used=true;pts++}else left.push(a)}
    for(const a of left){
      const x=mineR.filter(x=>!x.used).map(x=>({x,e:slack(x.c,a.c)+Math.abs(x.r-a.r)*1.5})).sort((p,q)=>p.e-q.e)[0];
      if(x&&x.e<Math.max(9,a.r*.6)){x.x.used=true;const off=slack(x.x.c,a.c),dr=Math.abs(x.x.r-a.r);bad.push(a.c,x.x.c);pts+=.35;
        if(dr>Math.max(.06,a.r*.01))say(`A round edge near the ${where(a.c,bR)} is ⌀${f2(x.x.r*2)}. It should be ⌀${f2(a.r*2)}.`);
        else say(`A ⌀${f2(a.r*2)} hole or round edge near the ${where(a.c,bR)} is ${f1(off)} mm out of place.`)}
      else{bad.push(a.c);say(`Missing a ⌀${f2(a.r*2)} hole or round edge near the ${where(a.c,bR)}.`)}}
    const extra=mineR.filter(x=>!x.used); extra.forEach(x=>{bad.push(x.c);say(`Extra ⌀${f2(x.r*2)} hole or round edge near the ${where(x.c,bR)}.`)});
    for(const t of said.keys())notes.push(t);
    let det=tR.rings.length?35*Math.max(0,pts-extra.length*.5)/tR.rings.length:35; if(!left.length&&!extra.length&&tR.rings.length)good.push("Every round hole is the right size and in the right place.");
    let cut=0;
    if(tM.holes===null)notes.push("Your model has small gaps in its surface, so we could not count its through holes. Try exporting again with a finer setting.");
    else if(tM.holes!==tR.holes){cut+=Math.min(15,5*Math.abs(tM.holes-tR.holes));notes.push(`Your part has ${tM.holes} opening${tM.holes===1?"":"s"} that go${tM.holes===1?"es":""} all the way through. The drawing has ${tR.holes}.`)}
    else good.push(tR.holes?`All ${tR.holes>1?tR.holes+" openings go":"openings go"} all the way through.`:"No extra holes.");
    if(tM.bodies>1){cut+=5;notes.push(`Your file has ${tM.bodies} separate bodies. Join them into one.`)}
    // 5. other places that differ
    const [nx,ny,nz]=G.n, X=new Uint8Array(A.length); for(let i=0;i<A.length;i++)if(A[i]!==B[i])X[i]=A[i]?1:2;
    const limit=Math.max(6,vR*.0006,4*G.h[0]*G.h[1]*Math.min(...dR)), spots=[];
    for(let i=0;i<X.length;i++){if(!X[i]||X[i]>2)continue;const t=X[i],q=[i];X[i]=t+2;let n=0,sx=0,sy=0,sz2=0;
      while(q.length){const j=q.pop(),z=j%nz,y=((j-z)/nz)%ny,x=((j-z)/nz-y)/ny;n++;sx+=x;sy+=y;sz2+=z;
        if(z&&X[j-1]===t){X[j-1]=t+2;q.push(j-1)}if(z<nz-1&&X[j+1]===t){X[j+1]=t+2;q.push(j+1)}
        if(y&&X[j-nz]===t){X[j-nz]=t+2;q.push(j-nz)}if(y<ny-1&&X[j+nz]===t){X[j+nz]=t+2;q.push(j+nz)}
        if(x&&X[j-nz*ny]===t){X[j-nz*ny]=t+2;q.push(j-nz*ny)}if(x<nx-1&&X[j+nz*ny]===t){X[j+nz*ny]=t+2;q.push(j+nz*ny)}}
      if(n*cell>=limit)spots.push({t,v:n*cell,c:[G.o[0]+sx/n*G.h[0],G.o[1]+sy/n*G.h[1],G.o[2]+sz2/n*G.h[2]]})}
    const real=spots.sort((p,q)=>q.v-p.v).filter(s=>!bad.some(c=>dist(c,s.c)<Math.max(3,Math.min(...dR)*.8))&&!badAxis.some(i=>s.c[i]<bR[i]||s.c[i]>bR[i+3]||s.c[i]<b[i]||s.c[i]>b[i+3]));
    cut+=Math.min(20,real.length*4);
    const seen={}; for(const s of real){const t=`${s.t===1?"Material is missing":"There is extra material"} near the ${where(s.c,bR)}.`;if(!seen[t]&&Object.keys(seen).length<4){seen[t]=1;notes.push(t)}}
    if(!real.length&&!badAxis.length&&!bad.length)good.push("Corners, edges and cutouts match.");
    let total=Math.round(Math.max(0,Math.min(100,shape+sz+vol+det-cut)));
    if(notes.some(n=>n.startsWith("Your part is a mirror")))total=Math.min(total,80);
    // a part with a real mistake cannot pass
    if(real.length+badAxis.length+bad.length||tM.bodies>1||tM.holes!==null&&tM.holes!==tR.holes)total=Math.min(total,89);
    if(total<25)return {score:total,notes:["This looks like a different part. Check that you picked the right drawing.",...notes.filter(n=>/^(Width|Depth|Height|Your file)/.test(n))],good:[],parts:[],minus:0,view:{A,B,G}};
    return {score:total,notes,good,parts:[["Overall shape",shape,30],["Outside size",sz,25],["Amount of material",vol,10],["Holes and round edges",det,35]],minus:cut,view:{A,B,G}};
  }
  // ---- picture of the differences ----
  function draw(cv,{A,B,G},side){
    const [nx,ny,nz]=G.n,ax=side==="top"?[0,1,2]:side==="front"?[0,2,1]:[1,2,0],n=G.n,w=n[ax[0]],h=n[ax[1]],D=n[ax[2]];
    const W=w*G.h[ax[0]],H=h*G.h[ax[1]],most=Math.max(...n.map((v,k)=>v*G.h[k])),px=900/most,t=document.createElement("canvas");t.width=w;t.height=h;
    cv.width=Math.round(W*px);cv.height=Math.round(H*px);cv.style.width=100*W/most+"%";
    const c=t.getContext("2d"),im=c.createImageData(w,h),i=[0,0,0];
    for(let u=0;u<w;u++)for(let v=0;v<h;v++){let a=0,m=0,e=0;for(let k=0;k<D;k++){i[ax[0]]=u;i[ax[1]]=v;i[ax[2]]=k;const j=(i[0]*ny+i[1])*nz+i[2];if(A[j]){a++;if(!B[j])m++}else if(B[j])e++}
      const p=((h-1-v)*w+u)*4;let r=[255,255,255];if(a||e){const s=205-70*a/D;r=[s,s,s]}
      if(m>D*.06)r=[214,60,50];else if(e>D*.06)r=[40,105,215];
      im.data.set([...r,a||e?255:0],p)}
    c.putImageData(im,0,0);const o=cv.getContext("2d");o.imageSmoothingEnabled=false;o.drawImage(t,0,0,cv.width,cv.height);
  }
  return {readSTL,fromModel,grade,draw,topo,volume,box};
})();
if(typeof module!=="undefined")module.exports=Grader;
