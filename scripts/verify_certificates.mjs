import assert from 'node:assert/strict';

// Cross-multiply the two chords and the strict comparisons using integers.
assert.equal(640 * (40 - 5 - 16), 19 * 16 * 40);
assert.equal((19 * 4 - 20) * 15, 7 * 20 * 6);
assert.equal((640 * 7 - 2 * 19 * 15) * 896, 391 * 2 * 640 * 7);
assert.equal(64 * 602, 43 * 896);
assert.ok(391 * 20 < 13 * 602 && 13 * 3 < 2 * 20);
assert.ok(7 * 640 < 19 * 288);

// Restricted scalar tests and all-rank comparisons.
{
const S=10n**12n, lines=[[0,1000000000000],[764311837,921864554000],[780569030,919768918000],[937597549,911912082000],[1155500379,902077571000],[1464339200,889594360000],[1925217917,873178560000],[2663651324,850518060000],[3976221118,816958857000],[6736745249,761354979000],[14862961820,646849384240]].map(row=>row.map(BigInt))
const check = assert.ok
for(let i=1;i<lines.length;i++){
 const [a,b]=lines[i],[p,q]=lines[i-1],g=S-2n*p,h=S*S-2n*q*a,j=4n*S*S-2n*q*b
 check(g>0n && h>0n && j>0n && 4n*g*g*a*h*b*j>=(g*(a*j+b*h)-S**4n)**2n)
}
const [a,b]=lines.at(-1)
check(lines.every(([x,y])=>4n*x+3n*y>=2n*S && x>=0n && y>0n && y<=S))
check(4n*a+3n*b===2n*S && lines.every(([x,y])=>2n*x+y>=2n*a+b))
const k=[29377644,23737986,20744700,18763811,17311614,16180699,15263894,14498993,13846878,13281399,12782521,12267176].map(BigInt), U=10n**16n
let v=0n
for(let i=k.length-2;i>=0;i--){
 const x=k[i],y=k[i+1]
 check(x>y && x*x*1000n<87n*U && y*y*1000n<57n*U)
 v=S*S*(2n*x*y*U-(U+4n*x*x)*y*y)/(U*U*(S-2n*v))
 check(v>0n && v*U<=S*x*x)
}
check((S-2n*v)*2n*U<646849384270n*(3n*U-4n*k[0]**2n))
{
const [u,v,q,w,K,M]=[146457484n,184757920n,747318128n,681238713n,1000000000n,556239149n]
const z=K-v, s=z*(K-u), e=u*v, c=(K-q)**2n*v+(K-w)**2n*u
// a=z/K, S0=s/K^2, C0=c/(K*e), N=n/(2*z*K^3), D=d/(z*K)
const n=2n*z*z*q*q+w*w*K*K-2n*z*K*q*w, d=2n*z*K-w*w
// P scaled by z*K^4*e
const A=2n*M*K*K*c*z, B=2n*n*K*e-M*(K*K*d*e+2n*s*c*z), C=M*s*d*e-n*K*e
check(2n*s>K*K && 3n*e*w*w<z*(3n*K*e-c))
check(A>0n && B*B<4n*A*C)
const disc=B*B-4n*A*C, scale=z*K**4n*e
check(-91n*scale**2n < disc*10n**11n && disc*10n**11n < -90n*scale**2n)
for(let r=2n;r<=1000n;r++){
 // h=1/(2r^2), compare with old chord
 check((4n*r**3n*(r-1n)-2n*r+1n)*(r+1n)<2n*r*r*(2n*r**3n-2n*r-1n))
}
}
{
const K=1000000000n, n=289806000n, h=556239148n
const a=K*h,b=(4n*K-8n*n)*h,c=n*h,d=K*(2n*K-4n*n),e=4n*d-8n*n*h
const f=(2n*K-4n*n)*h,j=(8n*K-8n*n)*h
const P=[4n*a*c-f*f,4n*(a*d+b*c)-2n*f*j,4n*(a*e+b*d)-j*j,4n*b*e]
check(b>0n && e>0n && h<2n*K-4n*n && 2n*n<K)
const [p0,p1,p2,p3]=P, q=376n, k=101n
const B=q*p2+2n*k*p3, C=q*q*p1-k*k*p3, E=4n*p0*B*q**3n-C*C
check(p3>0n && B>0n && E>0n)
// Expand the completed squares after clearing denominators.
assert.deepEqual([C*C+E,4n*B*q*(C+k*k*p3),4n*B*q*q*(B-2n*k*p3)],
  [p0,p1,p2].map(p=>4n*B*q**3n*p))
}
assert.equal(b, 646849384240n);
assert.equal(v, 70689037040n);
}

// Independent integer check of (5) on J - h*r*S. For a real matrix,
// the coefficient of a permutation is its sign times r^(cycle count).
function quadraticCoefficient(r) {
  const n = r + 1;
  const indices = Array.from({ length: n }, (_, i) => i);
  const weights = indices.map(i => indices.map(j => i === j ? 0 : 1 + (i + j + i*j) % 4));
  const degrees = weights.map(row => row.reduce((sum, w) => sum + w, 0));
  const permutation = [];
  let coefficient = 0;
  function visit(linear, quadratic) {
    const i = permutation.length;
    if (i < n) {
      for (const j of indices) {
        if (permutation.includes(j)) continue;
        const entry = i === j ? degrees[i] : r * weights[i][j];
        permutation.push(j);
        visit(linear - entry, quadratic - linear * entry);
        permutation.pop();
      }
      return;
    }
    const seen = new Set();
    let cycles = 0;
    for (const j of indices) {
      if (seen.has(j)) continue;
      cycles++;
      for (let k = j; !seen.has(k); k = permutation[k]) seen.add(k);
    }
    coefficient += (-1) ** (n - cycles) * r ** cycles * quadratic;
  }
  visit(0, 0);
  const sumSquares = values => values.reduce((s, v) => s + v*v, 0);
  const factorial = indices.slice(1).reduce((p, i) => p*i, 1);
  const prediction = r*r * factorial * (sumSquares(degrees) - r * sumSquares(weights.flat())) / 2;
  assert.equal(coefficient, prediction, 'quadratic variation at rank ' + r);
  return coefficient;
}
assert.deepEqual([2, 3, 4, 5, 6].map(quadraticCoefficient), [-8, -540, -11520, -171000, -2540160]);

// At m=d^2 compare mixed coefficients after cancelling (1-d)/(2(r+1)).
for (let r=2; r<=1000; r++) {
  assert.equal(Math.sign(r+1-4), r===2 ? -1 : r===3 ? 0 : 1);
  const d=1/r, z=1/(Math.sqrt(r)+1), K=(r-1)**2*d*d/(2*(1-d));
  const bound=r*r*((1-d)*z*z+K*z*(1-z));
  const chord=r*(r-1)/(r+1);
  if (r===3) assert.ok(Math.abs(bound-chord)<1e-12);
  else assert.equal(bound>chord, r>=4);
}
console.log('PASS (101/376 BigInt squares, scalar bounds, ranks 2..1000, Hessian samples)');

function verifyShiftedPivots() {
  const ok = assert
  const S = 10n**18n, T = 10n**12n
  function root(x) {
    let l=0n,h=x+1n
    while(h-l>1n) {
      const m=(l+h)/2n
      if(m*m<=x) l=m
      else h=m
    }
    ok(l*l<=x && x<h*h)
    return l
  }
  const R=root(2n*S*S), U=root(S*S/3n)
  ok(3n*U*U<=S*S && S*S<3n*(U+1n)**2n)
  function prop(r) {
    return [(r-1n)*(4n*r**4n-4n*r**3n-2n*r+1n),
            4n*r**4n-4n*r*r-2n*r]
  }
  function chord(r,X,D) {
    return [(r-1n)*(D*D-r*X*X),D*D-X*X]
  }
  // a=X/S, e=Y/S^2. A and L have common denominator H.
  function sign(r,X,Y) {
    const n=r-1n, H=2n*S*S*(S-X)
    const A=n*n*X*X*S, L=2n*n*(S*S-(n-1n)*Y)*(S-X)
    ok(A>0n && H>0n)
    const [k,h]=L>2n*A ? [L*(4n*A-L),4n*A*H] : [A,H]
    return k*r*(S+X)-h*2n*n*X
  }
  const [p2,q2]=prop(2n)
  ok(44n*p2===29n*q2 && 2n*p2>q2)
  const [p,q]=prop(3n)
  ok(141n*p===211n*q && p*10n**6n<1496454n*q)
  for(const [mode,x,y,cap] of [
    [0,340978085232n,1473750871673n,1473751n],
    [1,352456496738n,1432613789334n,1432614n],
    [2,372061561300n,1357313861296n,1357314n]
  ]) {
    for(const j of [0n,1n]) {
      const X=(x+j)*(S/T)
      ok(3n*X>S && 8n*X<3n*S)
      if(mode===1) ok(6n*X*X<S*S)
      for(const k of [0n,1n]) {
        const Y=[(U+k)*S,(R+k)*X,X*S][mode]
        ok((S*S-Y)*(S-X)>2n*X*X*S)
        const v=sign(3n,X,Y)
        ok(j===0n ? v<0n : v>0n)
      }
      const [f,g]=chord(3n,X,S)
      ok((y-7n)*g<f*T && f*T<(y+7n)*g)
      ok(f*10n**6n<cap*g && cap*q<p*10n**6n)
    }
    console.log('r=3',mode,'PASS')
  }
  let fact=1n
  for(let r=2n;r<=1000n;r++) {
    const n=r-1n
    // At a=e=1/r and s=1, compare 4A and L over r*(r-1).
    ok(2n*n*n===n*(r-(n-1n))*(r-1n))
    ok(r*(r*r-1n)>=2n*n)
    // A_r * r^(r-j)/(r-j)! for j=1,2.
    fact*=r
    ok(fact*r**(r-1n)===r**r*(fact/r))
    ok(fact*r**(r-2n)*r===n*r**r*(fact/(r*n)))
    if(r===2n) continue
    const [p,q]=prop(r)
    ok(q>3n*r**4n && n*r*q-(r+1n)*p===n*n)
    const D=2n*r**3n, X=2n*r*r+1n
    const [f,g]=chord(r,X,D)
    ok(8n*r*X<9n*D && f*q<p*g)
    ok(r*(r*X-D)*(D+X)**2n<2n*X*D*(D-X))
    if(r>=4n) {
      // Use 7/5 < sqrt(2) at a=d, so 5*s_opt <= max(0,w).
      const w=5n-2n*(r-2n)
      ok(w<=0n || w*w*(r+1n)<25n*(r-3n))
    }
  }
  console.log('r=2..1000 PASS')
  // Isolate a_P using a_P^2=(nq-p)/(nrq-p).
  for(const [r,v] of [[4n,1271011n],[5n,1138799n],[6n,1085301n]]) {
    const n=r-1n,[p,q]=prop(r),X=root((n*q-p)*S*S/(n*r*q-p))
    const M=10n**6n
    ok(r*X>S && (X+1n)**2n*2n*r<S*S)
    ok((v+1n)**2n<2n*M*M && S%M===0n)
    ok(sign(r,X+1n,v*(S/M)*(X+1n))<0n)
    ok(sign(r,X,(v+1n)*(S/M)*X)>0n)
  }
  console.log('CM thresholds PASS')
  // Floating-point regression only. Use the factored difference.
  for(const r of [3,4,5,6,10,100,1000]) {
    const n=r-1,d=1/r
    let l=d,h=9*d/8
    for(let i=0;i<64;i++) {
      const x=(l+h)/2,A=n*n*x*x/(2*(1-x))
      const s=Math.max(0,n*(1-(r-2)*x)/(2*A)-1)
      if(A*(1-s*s)<2*x*(1-d)/(1+x)) l=x
      else h=x
    }
    const a=(l+h)/2, shift=r**3*(a-d)
    const gain=r*r*n*n*(a*a-d*d)/((1-d*d)*(1-a*a))
    const old=r**3*n*n/((r+1)*(4*r**4-4*r*r-2*r))
    ok(gain>old/r)
    if(r===1000) ok(Math.abs(shift-2)<.005 && Math.abs(gain-4)<.02
      && Math.abs(old-.25)<.001)
  }
  console.log('numerics PASS')
}
verifyShiftedPivots();

function verifyStrictBoundAndIdentities() {
  const ok=(x,msg='identity')=>{if(!x)throw Error(msg)}
  const add=(...p)=>Array.from({length:Math.max(...p.map(t=>t.length))},
   (_,k)=>p.reduce((s,t)=>s+(t[k]??0n),0n))
  function mul(...p){
   return p.reduce((a,b)=>{
    if(typeof b==='bigint')b=[b]
    const c=Array(a.length+b.length-1).fill(0n)
    a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]+=x*y))
    return c
   },[1n])
  }
  const sq=x=>mul(x,x), sub=(x,y)=>add(x,mul(-1n,y))
  const B=1000000n,S=707107n,V=904000n,w=B*B-V*V,split=574415n
  ok(2n*S*S>B*B && 2n*(S-1n)**2n<B*B && 0n<w && 2n*w<B*B)
  const X=[0n,1n],x2=sq(X),u=sub([B],X),s=sub([S],X),v=sub([V],X)
  const c=add(mul(2n,x2),mul(B,X),[-B*B])
  let D=[1n],N=[0n]
  for(let i=7n;i>=1n;i--){
   const q=add([B*(1n-i)],mul(2n*i,X))
   N=mul(w,q,add(N,D))
   D=mul(i+1n,B,x2,D)
  }
  N=add(N,D)
  const P=sub(mul(494n,x2,u,sq(v),N),
   mul(2000n,add(mul(x2,u,sq(s),D),mul(c,s,V-S,v,N))))
  const Q=sub(mul(247n,sub([V*V],x2),N),
   mul(500n,sub([B*B],mul(2n,x2)),D))
  function check(p,l,h,count){
   // (1+t)^degree p((l+h*t)/(1+t))
   let z=[0n],d=[1n]
   for(const a of p.slice().reverse()){
    z=add(mul(z,[l,h]),mul(a,d))
    d=mul(d,[1n,1n])
   }
   ok(z.pop()===0n && z.length===count)
   ok(z.every(x=>x>0n),'negative coefficient')
   console.log('PASS',String(l),String(h),z.length)
  }
  check(P,B/2n,split,20)
  check(Q,split,S,17)
  // Exact algebra, using integer regression grids.
  const eq=(x,y)=>ok(x===y), pow=(x,n)=>x**BigInt(n)
  for(let i=1n;i<=10n;i++)for(let j=1n;j<=10n;j++)
  for(let k=1n;k<=10n;k++){
   const a=i,h=j,b=k,w=a*h
   // x-axis block under s[p]. Numerator after subtracting X(1+s(1-h))^2
   const X=1n-w,q=1n-h
   eq((X+b*q*q)*(1n+b)-X*(1n+b*q)**2n,
      b*(w*(1n-2n*h)+h*h)+b*b*q*q*w)
   eq(a*a*(w*(1n-2n*h)+h*h),w*(a*a+(1n-2n*a)*w))
   // normalized reciprocal substitution, b=rD, j=h
   eq((1n-b)*(1n+2n*h-b), (1n-b)**2n+2n*h*(1n-b))
   eq(a*a+(1n-2n*a)*w+2n*a*w,a*a+w)
   // Q7 coefficient recurrence and denominator
   let N0=0n,D0=1n,C0=1n
   const f=n=>n===0n?1n:n*f(n-1n)
   for(let m=0n;m<=7n;m++){
    if(m)C0*=1n+(2n*a-1n)*m
    N0+=C0*pow(w,m)*pow(a,14n-2n*m)*(f(8n)/f(m+1n))
   }
   let b0=0n
   for(let m=7n;m>0n;m--){
    b0=w*(1n+(2n*a-1n)*m)*(b0+D0)
    D0*=(m+1n)*a*a
   }
   eq(b0+D0,N0)
   // cancellation in the finite pivot estimate
   const z=i,v=j,c=k
   eq(v*v*(v*v*z*z+c*z*(1n-z))-z*z*(v*v*v*v+c*v*(1n-v)),c*z*v*(v-z))
   // asymmetric shift, multiply all costs by 4m
   const M=i,L=j,R=k
   const s0=L-2n*M
   eq((2n*M+s0)**2n-2n*L*s0,L*(4n*M-L))
   // m=1/3, x+y=L, 4H=2u^2+(3L-2)u
   eq(1n+3n*L*R+3n*R*R-(1n+R)**2n,2n*R*R+(3n*L-2n)*R)
   // rho: t=i, s=t^2, g=2(t-1/2)^2, derivative and tangency
   eq(4n*i*(2n*i-1n),8n*i*i-4n*i)
   eq((2n*i-1n)**2n+2n*(1n-i)*(2n*i-1n),2n*i-1n)
   eq(2n*(1n-i*i)*(2n*i-1n)-i*(4n*(1n-i*i)-4n*i*(1n-i))*(2n*i-1n)**2n,
      2n*(1n-i)**2n*(2n*i-1n)*(4n*i+1n))
   // asymmetric pivot minus the support chord
   eq((4n*M-2n+L)*(1n-M)-2n*M*(L-2n*M),(3n*M-1n)*(2n-L))
   // scaling to s=(m+Su+u^2)/(1+u)^2=1/2
   eq(2n*(M+L*R+R*R)-(1n+R)**2n,R*R+2n*(L-1n)*R+2n*M-1n)
   // Full two-variable test at the saturation density
   const T=i,ss=j,vv=1n-ss*ss,uu=1n-T*T,aa=T*(2n*T-1n),bb=2n-T
   eq(vv-(1n-ss)**2n,2n*ss*(1n-ss))
   eq(4n*uu+2n*aa-bb*bb,T*bb)
   eq(4n*uu+aa-bb*bb,3n*T*(1n-T))
   eq(3n*T*(1n-T)-uu,(1n-T)*(2n*T-1n))
   eq((1n+ss)**2n-1n-vv,2n*ss*ss+2n*ss-1n)
   eq((1n+j*j)*((i-bb*j)**2n+i*i*j*j),((1n+j*j)*i-bb*j)**2n+bb*bb*j**4n)
   // Cross-phase tail at m=d^2
   eq(2n*j*(1n-i*j)-j-(i*i-2n*i)*j*j,j*(1n-i*j)-i*(i-1n)*j*j)
   // Energy: exact mass product increment, linear gain, completed square
   const r=i,m=j,t=r-m,nu=k
   eq((i+m)*(j+nu)-i*j,i*nu+m*j+m*nu)
   const eps=k+1n,par=i+k,xi=j*k,ip=i-j
   eq((r-eps*m)*(par-eps*nu)-eps*eps*(xi+m*nu)-r-2n*r*eps*ip,
      r*(par-1n)+eps*(-par*m-r*nu-2n*r*ip)-eps*eps*xi)
   eq(-nu+2n*r*m*m-r*m*m,r*m*m-nu)
   const C2=k,A=t+r*C2*m
   eq(A-m*(r*C2-1n),r)
   eq(r*r*C2-A,t*(r*C2-1n))
   // L1 identity integrated pointwise
   const y=1n+i-j-k
   eq(y<0n?-y:y,2n*(y>0n?y:0n)-y)
   eq(-r*A+r*r*C2*m,-r*t)
   eq(-m*A+r*r*C2*m,m*t*(r*C2-1n))
   eq((r-1n)*m-(r*C2-1n)*m,r*m*(1n-C2))
  }
  for(let r=2n;r<=1000n;r++){
   // new Gram vectors: z_l=R/r+sqrt((r+1)/r)|R|(e_l-1/r)
   eq(1n+(r+1n)*(r-1n),r*r)
   eq(1n-(r+1n),-r)
   ok(r*(r-1n)>(r-1n)**2n)
   // (r)_{r-1}=r!, W_{r-1}(J)=r A_r
   let b=1n,c=1n; for(let l=1n;l<r;l++){b*=l+1n;c*=l}
   eq(b,r*c)
  }
  // simplex triangle and adjacent-probe check, scaled by 8
  eq(3n*4n-8n-4n,0n)
  eq(9n-6n-16n-8n,-21n)
  ok(3n*4n>9n && 250n-247n===3n)
  const units=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]]
  function prod([a,b,c,d],[e,f,g,h]){
   return [a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,
           a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e]
  }
  for(const h of units){
   let sum=[0,0,0,0]
   for(const u of units){
    const v=prod(prod(u,h),[u[0],-u[1],-u[2],-u[3]])
    sum=sum.map((x,i)=>x+v[i])
   }
   ok(String(sum)===String([4*h[0],0,0,0]))
  }
  console.log('PASS algebra / Gram / quaternion')
}
verifyStrictBoundAndIdentities();
