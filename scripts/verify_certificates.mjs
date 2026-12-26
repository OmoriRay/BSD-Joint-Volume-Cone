import strict from 'node:assert/strict';

let assertions = 0;
function counted(test) {
  return (...args) => {
    test(...args);
    ++assertions;
  };
}
const assert = counted(strict);
assert.ok = counted(strict.ok);
assert.equal = counted(strict.equal);
assert.deepEqual = counted(strict.deepEqual);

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
  const ok = assert.ok;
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
   const [scale,left,right,minimum,lead] = count===20
     ? [153n,10161n,5n,19,6072192n] : [137n,1n,328434n,0,3036096n]
   assert.equal(p.at(-1),lead*10n**43n)
   assert.deepEqual([z[0],z.at(-1)].map(x=>x/10n**scale),[left,right])
   assert.ok(z.every((x,i)=>i===minimum || x>z[minimum]))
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

function verifyWaveAndMatrixTests() {
  const seq = (n,f) => Array.from({length:n},(_,i)=>f(i));
  const sum = a => a.reduce((x,y)=>x+y,0);
  const dot = (x,y) => sum(x.map((v,i)=>v*y[i]));
  const sq = x=>x*x, plus=x=>Math.max(0,x);
  let checks=0;
  function ok(b){assert.ok(b);++checks}
  function eq(x,y){assert.equal(x,y);++checks}
  function near(x,y){ok(Math.abs(x-y)<=2e-10*(1+Math.abs(x)+Math.abs(y)))}
  const mat=(n,m,f)=>seq(n,i=>seq(m,j=>f(i,j)));
  const tr=A=>seq(A[0].length,j=>A.map(row=>row[j]));
  const mul=(A,B)=>{const T=tr(B);return A.map(x=>T.map(y=>dot(x,y)))};
  const eye=n=>mat(n,n,(i,j)=>+(i===j));
  const gram=A=>mul(A,tr(A));
  const scale=(A,s)=>A.map(row=>row.map(x=>s*x));
  function same(A,B){assert.deepEqual(A,B);++checks}
  function principal(A,S){return S.map(i=>S.map(j=>A[i][j]))}
  const ids=n=>seq(n,i=>i);
  // Bareiss elimination with empty determinant one.
  function det(A){
   const n=A.length;if(!n)return 1n;
   const B=A.map(row=>row.map(BigInt));let den=1n,sign=1n;
   for(let i=0;i<n-1;i++){
    let k=i;while(k<n && B[k][i]===0n)k++;
    if(k===n)return 0n;
    if(k!==i){[B[k],B[i]]=[B[i],B[k]];sign=-sign}
    const a=B[i][i];
    for(let j=i+1;j<n;j++)for(let l=i+1;l<n;l++){
     const v=a*B[j][l]-B[j][i]*B[i][l];eq(v%den,0n);B[j][l]=v/den;
    }
    den=a;
   }
   return sign*B[n-1][n-1]
  }
  function colors(n,r,f){
   for(let k=0;k<r**n;k++)f(seq(n,i=>Math.floor(k/r**i)%r))
  }
  function F(A,r){
   let z=0n;colors(A.length,r,c=>{
    let p=1n;
    for(let k=0;k<r;k++)p*=det(principal(A,ids(A.length).filter(i=>c[i]===k)));
    z+=p;
   });return z
  }
  // Variance factorization after clearing denominators.
  for(let i=50n;i<=71n;i++){
   const n=100n;
   // Scale 12a^2(1/12-B(a)) by n^4.
   const a=i;
   eq(4n*a*a*n*n-2n*a*a*(n-a)*(3n*n+a)
      -2n*(2n*a*a+a*n-n*n)*(n*n-a*a),
      2n*(n*n-3n*a*a)*(n*n-a*n-a*a));
  }
  const envelope=a=>{
   const b=1-(1-a)/(2*a*a);
   const p=z=>4*(1-a)*(a+(1-a)*z)*(z*z/2+b*z*(1-z));
   // Simpson integration is exact for this cubic.
   const v=(p(0)+4*p(.5)+p(1))/6-.25;
   near(v,(1-a)*(3+a)/6+b*(1-a*a)/3-.25);return v
  };
  near(envelope(.5),1/24);near(envelope(1/Math.sqrt(3)),1/12);
  ok(3/4<Math.sqrt(3)/2);
  for(let i=0;i<=100;i++){
   const t=.5+i/200;
   near(t*t*(2-1/t)-(t-.5),2*sq(t-.5));
   const h=.01+t/100,S=.6,x=4*h;
   near((sq(S+x)+sq(S))/2-sq(S+x/2),x*x/4);
   near(sq(x)/4/(sq(S+x-h)-sq(S+x/2)),4*h/(2*S+5*h));
  }
  near(sq(.8-1/40),961/1600);near(.1/(1.2+5/40),4/53);
  for(let r=2;r<=32;r++)for(const C2 of [.5,.64,1]){
   const h=r*C2,C=Math.sqrt(C2);
   for(const u of [h/2,h,h+1]){
    near(-u-r*C2+2*r*C*C,h-u);
    const costs=[0,2/r]; // Mean identity only.
    near(r*r*sum(costs.map(z=>plus(u/r-z)))/2-r*(u-1),
         r*r*sum(costs.map(z=>plus(z-u/r)))/2);
    for(let j=1;j<20;j++){
     const M=r*j/20,t=r-M,k=r+t/(C2*M),l=r/k;
     near(-u*M+2*r*l-k*l*l,M*(r*h/(t+h*M)-u));
     ok(r*h/(t+h*M)<=h+1e-12);
     const opt=r*M/(t+r*M);
     near(opt**2/M+r*(1-opt)**2/t,r/(t+r*M));
    }
   }
  }
  console.log('PASS threshold, variance, CM tail');
  // Hadamard projections in a common integer scale.
  const H=[[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]];
  same(gram(H),scale(eye(4),4));
  const kron=(A,B)=>mat(A.length*B.length,A[0].length*B[0].length,
   (i,j)=>A[Math.floor(i/B.length)][Math.floor(j/B[0].length)]*
   B[i%B.length][j%B[0].length]);
  for(const r of [2,3,4]){
   const k=4**(r-1),n=r*k;
   const O=seq(r,a=>{
    let B=[[1]];
    for(let j=1;j<r;j++)B=kron(B,a===j?H:eye(4));
    return a?B:scale(B,2)
   });
   const B=seq(k,i=>O.flatMap(A=>A[i]));
   same(gram(B),scale(eye(k),4*r));
   const G=gram(tr(B)); // 4M
   const X=mat(n,n,(i,j)=>4*r*+(i===j)-G[i][j]); // 4rX
   same(mul(G,X),scale(eye(n),0));
   same(mul(X,X),scale(X,4*r));
   for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    if(i===j)eq(X[i][i],4*(r-1));
    else {ok(r*Math.abs(X[i][j])<=X[i][i]);ok(Math.abs(G[i][j])<=2)}
   }
   for(const delta of [1/100,1/2,1,3]){
    const e=delta*(r-1)/(2*r);
    const v=sum(ids(n).map(i=>sum(ids(n).map(j=>
     (G[i][j]/4-delta*+(i===j))*(X[j][i]/(4*r)+e*+(i===j))))));
    near(v,-delta*(r-1)*k+(1-delta)*r*k*e);ok(v<0)
   }
   if(r===2){
    const M2=scale(G,.5);
    eq(F(M2,2),11n*128n);
    for(let i=0;i<n;i++)eq(F(principal(M2,ids(n).filter(j=>j!==i)),2),10n*128n);
    near(11/2-160*11/320,0);
    // 8X+I is the scaled test for delta=1/2.
    const Y=mat(n,n,(i,j)=>X[i][j]+ +(i===j));
    for(let mask=1;mask<256;mask++){
     const S=ids(n).filter(i=>mask>>i&1);
     ok(det(principal(Y,S))>0n);
     for(const i of S)for(const j of S)if(i!==j)
      ok(4*sq(Y[i][j])<=Y[i][i]*Y[j][j]);
     ok(r*S.length>(r-1)*S.length)
    }
   }
  }
  console.log('PASS Hadamard, 255 subsets, F=11/2, all F_-i=10, ranks 2..4');
  // Saturated sum identities including overlap.
  const norm=v=>dot(v,v);
  const add=(x,y)=>x.map((a,i)=>a+y[i]),times=(x,t)=>x.map(a=>t*a);
  const theta=[.8,.6,0,0],q=[-.35,.07,.14,.2];
  for(let r=2;r<=12;r++){
   const shift=(q,v)=>r*norm(v)+2*r*dot(q,v);
   near(shift(q,theta)+shift(add(q,theta),times(theta,-1)),0);
   for(const ell of [.1,.5,1,2]){
    near((1+ell)*(4+sq(2*ell)/ell),sq(2+2*ell));
   }
   for(let i=0;i<r;i++)for(let j=0;j<r;j++)for(let a=0;a<=Math.min(i,j);a++){
    const join=i+j-a;
    eq(2*r-i-j-plus(r-join),r-a-plus(join-r));
   }
   for(let i=1;i<30;i++)for(let j=1;j<=i;j++){
    if(i+j<=30)continue;
    const M1=i*r/30,M=j*r/30,s=(r-M1)/M,t=r-M,tp=r-s*M,c=(1+s)*M;
    const V=.7+norm(q)/M,u=r*.64+.1;
    near(M1+s*M,r);near(t-s*tp,(1-s)*(r-c));ok(s*t/tp>=s*s-1e-12);
    const e=x=>x/(1+x);
    const B=k=>u*M+(r-k)*V+2*r*dot(theta,q)+k*r*norm(q)/M;
    near(B(r),(u-1)*M+norm(add(times(theta,M),times(q,r)))/M);
    near(B(c),(1-c/r)*B(0)+c/r*B(r));
    const D=z=>z*u*M+(r-z*M)*z*V+2*z*r*dot(theta,q)+z*z*(r*norm(q)+e((r-z*M)/z));
    near(D(1)-D(s),(1-s)*B(c)+e(t)-s*s*e(tp/s));
    ok(D(1)-D(s)>=(1-s)*B(c)-1e-11);
    const T=add(theta,q),E=r*norm(T)+e(tp/s);
    const BL=r*norm(add(theta,times(q,s)))+s*s*(E-r*norm(T));
    near(BL,s*s*E+shift(times(T,s),times(theta,1-s)));
    const alpha=.01*(1-s);
    near(sq(Math.sqrt(BL)+alpha)-BL,2*alpha*Math.sqrt(BL)+alpha*alpha);
    const base=r*(u-1),J1=base-1,J2=base-D(1),Jp=base-D(s);
    const tau2=.07,J=base+J2-Jp-tau2,tau=J-J1-J2;
    near(tau-(1+D(1)-base),J-base);near(base-J,D(1)-D(s)+tau2);
    const tilt=.1+u,deg=-1.7,cost=-deg-.1*t,Et=r+.2;
    near(deg+tilt*t,Et-cost-u*(r-t)+u*r-Et)
   }
  }
  console.log('PASS sums, saturation bookkeeping, energy shift, dual signs');
  // Check invariance under changes of own color and the pivot lift.
  function checkField(n,r,field){
   const norms=new Map(),X=mat(n,n,()=>0);
   colors(n,r,c=>{
    const g=gram(field(c));
    for(let i=0;i<n;i++){
     const key=i+'|'+c.filter((_,j)=>j!==i).join(',');
     if(norms.has(key))near(g[i][i],norms.get(key));
     norms.set(key,g[i][i]);
     for(let j=0;j<n;j++){
      if(c[i]!==c[j])near(g[i][j],0);
      X[i][j]+=g[i][j]/r**n;
     }
    }
   });
   for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j)
    ok(r*r*sq(X[i][j])<=X[i][i]*X[j][j]+1e-10);
   return X
  }
  for(const Y of [1,2,9/4]){
   const s=[1,1,1/Y],t=.75;
   const X=checkField(3,2,c=>{
    let a=1;return s.map((x,i)=>[c[(i+1)%3]===c[(i+2)%3]?0:(a=-a)*Math.SQRT2*x])
   });
   for(let i=0;i<3;i++)for(let j=0;j<3;j++)near(X[i][j],s[i]*s[j]*(i===j?1:-.5));
   near(sum(X.flat())+2*(t-1)+(Y-1)*X[2][2],2*t-1-1/Y);
  }
  for(const r of [2,3,4]){
   const field=c=>c.map((a,i)=>times(eye(r)[a],i+1));
   const old=checkField(2,r,field);
   const ext=checkField(r+2,r,c=>{
    const a=c.slice(0,2),b=c.slice(2),w=field(a);
    const R=add(times(w[0],-2),times(w[1],3));
    const absent=ids(r).filter(i=>!b.includes(i));
    const out=mat(r+2,r,()=>0);
    if(!absent.length){
     out[0]=w[0];out[1]=w[1];
     b.forEach((v,j)=>out[j+2][v]=R[v]);
    }else if(absent.length===1){
     const d=b.find(v=>b.indexOf(v)!==b.lastIndexOf(v));
     out[b.indexOf(d)+2][d]=R[absent[0]];
     out[b.lastIndexOf(d)+2][d]=-R[absent[0]];
    }
    const weights=[2,-3,...Array(r).fill(1)];
    tr(out).forEach(y=>near(dot(y,weights),0));
    return out
   });
   const fac=ids(r).reduce((s,i)=>s*(i+1),1);
   for(let i=0;i<2;i++)for(let j=0;j<2;j++)near(ext[i][j],old[i][j]*fac/r**r);
   // Repeated elimination with base (3), u=2, p=1.
   const A=mat(r+1,r+1,(i,j)=>2+3*+(i+j===0));
   eq(F(A,r),BigInt(fac*2**r*3*r))
  }
  for(let i=1;i<=50;i++){
   const t=.5+i/100,A=2*t-1,g=A*A/2;
   const u=(t-.5)/(1.5-t);
   for(const Y of [1/A,2/A,3/A]){
    const T=g*plus(Y-1/A),b=1/Math.sqrt(t*Y);
    near(T,plus(Y*g-A/2));near(T/(t*t*Y),A*plus(A-t*b*b)/(2*t*t));
    near(2*(2-1/t)*(t*Y-.5)-(2*A*Y-1),1-A/t);
    near(2*(t*Y-.5)-(2*A*Y-1),2*(1-t)*Y);
    ok(t*Y>=1-1e-12)
   }
   near(2*sq((.5+u)/(1+u)-.5)*sq(1+u)/sq(u),.5);
   near((1+u)/u,1/(2*(.5+u)/(1+u)-1))
  }
  // Forest matchings and disjoint repeated groups.
  const tree=[[3,1,0],[1,4,2],[0,2,5]];
  for(const r of [2,3,4])eq(F(tree,r),BigInt(60*r**3-(5+12)*r**2));
  for(const z of [-.8,-.2,0,.4,.9]){
   const sc=(p,q)=>1-p*p-sq(q-z*p)/(1-z*z);
   near(sc(.4,.3),sc(.3,.4))
  }
  for(let r=2;r<=100;r++){
   const d=1/r, mass=t=>-d/((1-d)*t), moment=t=>d*t/(1-d);
   near(mass(1)-mass(d),1);near(moment(1)-moment(d),d);
   for(let j=0;j<=20;j++){
    const t=d+(1-d)*j/20;
    near(t*t*(mass(t)-mass(d))-(moment(t)-moment(d)),sq(t-d)/(1-d));
   }
  }
  // Strict subset ranks and projected null spaces.
  function rankPSD(A){
   const pivots=[];
   for(let i=0;i<A.length;i++){
    const S=pivots.concat(i);
    if(det(principal(A,S))>0n)pivots.push(i)
   }
   return pivots.length
  }
  for(const r of [2,3]){
   const n=2+r,G=mat(n,n,()=>0);
   colors(n,r,c=>{
    const U=gram(c.map((v,i)=>times(eye(r)[v],1+c[(i+1)%n])));
    for(let i=0;i<n;i++)for(let j=0;j<n;j++)G[i][j]+=U[i][j]
   });
   for(let mask=1;mask<2**n;mask++){
    const S=ids(n).filter(i=>mask>>i&1);
    ok(r*rankPSD(principal(G,S))>(r-1)*S.length)
   }
  }
  const simplex=mat(3,3,(i,j)=>i===j?2:-1);
  for(let mask=1;mask<8;mask++){
   const S=ids(3).filter(i=>mask>>i&1),T=ids(3).filter(i=>!(mask>>i&1));
   ok(2*rankPSD(principal(simplex,S))>S.length);
   eq(1-(T.length-rankPSD(principal(simplex,T))),1)
  }
  console.log('PASS compact tests, pivot lift, forest, aligned probe increments');
  // Synthetic Fourier samples and frequency normalization.
  function quat([a,b,c,d],[e,f,g,h]){
   return [a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,
           a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e]
  }
  const units=eye(4),conj=([a,b,c,d])=>[a,-b,-c,-d];
  const avg=units.map(v=>quat(quat(v,q),conj(v))).reduce(add);
  avg.forEach((v,i)=>near(v/4,i?0:q[0]));
  const Haar=[...units,...units.map(x=>times(x,-1))];
  same(mul(tr(Haar),Haar),scale(eye(4),2));
  const N=64,x=seq(N,i=>2*Math.PI*i/N),mean=f=>sum(x.map(f))/N;
  const f=t=>3+4*Math.cos(t)-6*Math.sin(t);
  near(mean(f),3);near(mean(t=>f(t)*Math.cos(t)),2);
  near(mean(t=>-f(t)*Math.sin(t)),3);
  near(mean(t=>sq(f(t))),9+2*(4+9));
  const trial=t=>-f(t);
  for(const r of [2,3,7]){
   const m=3,DF=r*9+2*m*13;
   const K=(s,t)=>r+2*m*Math.cos(s-t);
   const pair=(a,b)=>mean(s=>mean(t=>a(s)*K(s,t)*b(t)));
   near(pair(trial,trial),DF);near(2*pair(f,trial),-2*DF)
  }
  for(const tau of [.01,.5,2,17,120])for(let r=2;r<=100;r++){
   const H=1+2*tau,e=1/(4096*r**4*H**4),L=Math.max(1,16/tau);
   const t=r**3*e/(r-1);
   near(r/(r*r-(r-1)*t)-1/r,(r-1)*t/(r*(r*r-(r-1)*t)));
   ok(t<=2*r*r*e && 2*r*e<1/8 && 4*r*e<25/72);
   ok(H*H*(r*e+4*Math.sqrt(e))<=1/4096+1/16 && 1/4096+1/16<1/9);
   ok(2/(tau*L)<=1/8+1e-12);
   near(1-1/8-1/3-1/8,5/12);near(2*sq(5/12),25/72);
   const X=-L,Y=-2*L;
   const abs=Math.hypot(Math.cos(tau*X)-Math.cos(tau*Y),
                        Math.sin(tau*X)-Math.sin(tau*Y))/(tau*L);
   ok(abs<=2/(tau*L)+1e-12);
   const radii=[.01,.4,1,3];
   for(const a of radii)for(const b of radii)
    ok(Math.hypot(a*Math.cos(2*tau*Math.log(a))-b*Math.cos(2*tau*Math.log(b)),
                  a*Math.sin(2*tau*Math.log(a))-b*Math.sin(2*tau*Math.log(b)))
       <=H*Math.abs(a-b)+1e-10);
  }
  console.log('PASS Fourier normalization, high-frequency gap constants');
  console.log('PASS local checks =',checks);
}
verifyWaveAndMatrixTests();

// Exact integer identities supplement the real-valued regressions.
function verifyCostIdentities() {
  const dot = (x,y) => x.reduce((s,a,i)=>s+a*y[i],0n);
  for (let r=2n; r<=32n; r++) {
    const q=[r,-3n,2n,1n], eta=[-2n,r,0n,-1n];
    const sum=q.map((a,i)=>a+eta[i]);
    const shift=(a,b)=>r*(dot(b,b)+2n*dot(a,b));
    assert.equal(shift(q,eta),r*(dot(sum,sum)-dot(q,q)));
    assert.equal(shift(q,eta)+shift(sum,eta.map(a=>-a)),0n);
    for (let t=1n; t<=r; t++) {
      const nu=3n, u=5n, degree=-7n*t, energy=r*r+1n;
      const quotientDegree=-r*nu-energy-degree;
      const cost=-quotientDegree-nu*(r-t);
      assert.equal(degree+(nu+u)*t,cost-u*(r-t)+u*r-energy);
      assert.equal(t+r*(r-t),r*r-(r-1n)*t);
    }
    for (const H of [1n,3n,21n,2001n]) {
      const root=64n*r*r*H*H, den=root*root;
      assert.equal(den,4096n*r**4n*H**4n);
      assert.ok(16n*r<den && 4n*r*72n<25n*den);
      assert.ok(9n*H*H*(r+4n*root)<den);
    }
  }
  assert.equal(2n*5n**2n*72n,25n*12n**2n);
  console.log('PASS BigInt energy shift, quotient duality and strict margin');
}
verifyCostIdentities();

// Round 12. Keep the audited suite's group counts separate.
{
  const count={}, abs=Math.abs, sq=x=>x*x, pos=x=>Math.max(x,0);
  function ok(g,p){if(!p)throw Error(g+' @ '+(count[g]||0));count[g]=(count[g]||0)+1}
  const near=(a,b)=>abs(a-b)<2e-10*(1+abs(a)+abs(b));
  for(let b=1;b<=40;b++)for(let y=1;y<=b;y++)for(let x=1;x<=y;x++){
   const a=x+y-Math.max(x+y-b,0);
   if(x+y>=b){ok('overlap',a===b);continue}
   const s=x/(b-y),t=b-x,l=1-t*(1-s)/b,m=1-t*s/y;
   ok('weights',s>0&&s<1&&near(t,b*(1-s)+s*y)&&l>=-1e-13&&m>=-1e-13&&
   near(l*b+m*y,a)&&near(1-l-m,x*(b-a)/(b*y))&&near(m*y,(y-x)*(b-a)/(b-y))&&
   near(l*b,x*(2*b-a)/(b-y))&&near(l*b/a+m*y/a,1));
  }
  function sharp(a,b,A){
   const k=1-b,y=a>=2*A-k*A*A?A:a/(1+Math.sqrt(1-k*a));
   return [(A-y)/(1-k*y),2*A*y-y*y]
  }
  const C=(9*Math.sqrt(3)-14)/4;
  ok('constant',near(C,sharp(.5,.5,.875)[1])&&C>.375&&972>961);
  for(const r of [2,3,8,31])for(const tau of [.01,.1,.3,1,5])
  for(const m of [1,2,9])for(const A of [.875,.94,1]){
   const H2=1+4*tau*tau,a=(1-1/r)*H2,b=1/(2*m*H2);
   const [z,v]=sharp(a,b,A),f=x=>a*x+sq(pos(A-x))/(1-(1-b)*x);
   ok('minimum',z>=0&&z<=A&&near(v,f(z))&&v>=C-1e-12);
   for(let j=0;j<=200;j++)ok('grid',f(j/200)>=v-1e-11);
  }
  function mix(t,u,w){
   const H=(1-w)*Math.hypot(1,2*t)+w*Math.hypot(1,2*u),h=H*H;
   const [z,v]=sharp(.5*h,(sq(w)+sq(1-w))/(2*h),.875);
   return [z,v/h]
  }
  for(const [t,u] of [[.1,.11],[.1,.8],[1,2],[.01,.02]]){
   const [z,v]=mix(t,u,0),H=Math.hypot(1,2*t),G=Math.hypot(1,2*u);
   const D=H*H*(1-z)+z/2,R=(.875-z)*(1-G*H*(1-z)/D);
   ok('boostTest',v>=mix(t,u,1)[1]&&((R>0)===(mix(t,u,1e-5)[1]>v)));
   for(let j=1;j<=100;j++)if(R<=0)ok('noBoost',mix(t,u,j/100)[1]<=v+1e-12)
  }
  ok('boost',mix(.1,.11,.5)[1]>Math.max(mix(.1,.11,0)[1],mix(.1,.11,1)[1]));
  const sum=a=>a.reduce((x,y)=>x+y,0),dot=(a,b)=>sum(a.map((v,i)=>v*b[i]));
  const norm2=a=>dot(a,a),add=(a,b,k=1)=>a.map((v,i)=>v+k*b[i]);
  const e=[Math.SQRT1_2,0,Math.SQRT1_2,0];
  for(const tau of [.1,.68,2]){
   const H=Math.hypot(1,2*tau);
   function phi(v){let a=norm2(v)?-tau*Math.log(norm2(v)):0;
   return [...v.map(x=>x*Math.cos(a)),...v.map(x=>x*Math.sin(a))]}
   const vs=[[0,0,0,0],[1,0,0,0],[-2,0,0,0],e,[1e-9,0,1,2],[1.00001,0,0,0]];
   for(const v of vs)for(const w of vs)
   ok('chord',norm2(add(phi(v),phi(w),-1))<=H*H*norm2(add(v,w,-1))+1e-13);
   for(const r of [2,3,7])for(let j=0;j<50;j++)for(let k=1;k<=12;k++){
   const M=r*j/50,t=r-M,L=16/tau+k,p=abs(2*Math.sin(tau*L/2)/(tau*L));
   const v=[-k/13,j/45,0,0],w=[0,0,-k/15,-j/37],m=M*k/13,n=M-m;
   const q=v.map((x,i)=>m*x+n*w[i]),Q=add(e,q),V=m*norm2(v)+n*norm2(w);
   const D=m*norm2(add(v,e,1/r))+n*norm2(add(w,e,1/r));
   const U=phi(v).map((x,i)=>m*x+n*phi(w)[i]),u=pos(Math.sqrt(norm2(U))-p);
   const c=V+(r*norm2(Q)+2*u*u)/t;
   ok('square',near(c-1/r,D+(r-1)*t/r**3+r/t*norm2(add(Q,e,-t/r**2))+2*u*u/t));
   ok('margin',p<=.125+1e-14&&c-1/r+1e-11>=(r-1)*t/r**3+sq(pos(M/r-p))/(H*H*M+t/2));
   if(r===2){
   const B=m*norm2(add(v,[e[0],0,0,0]))+n*norm2(add(w,[0,0,e[2],0]));
   ok('CM',near(c-1,B+2/t*norm2(add(q,e,M/2))+2*u*u/t)&&
   c-1+1e-11>=sq(pos(M/2-p))/(H*H*M+t/2))}
   }}
  function prod(a,b){const [w,x,y,z]=a,[s,t,u,v]=b;
   return [w*s-x*t-y*u-z*v,w*t+x*s+y*v-z*u,w*u-x*v+y*s+z*t,w*v+x*u-y*t+z*s]}
  const seq=n=>Array.from({length:n},(_,i)=>i),unit=i=>seq(4).map(j=>+(i===j));
  for(let i=0;i<40;i++){
   const q=[i-4,3*i,5-i,2*i-1],v=[1,2,-3,4];
   const rot=seq(4).map(j=>prod(prod(unit(j),q),unit(j).map((x,k)=>k?-x:x)));
   ok('quaternion',seq(4).every(k=>sum(rot.map(x=>x[k]))===(k?0:4*q[0]))&&
   sum(seq(4).map(j=>sq(dot(prod(unit(j),v),q))))===norm2(v)*norm2(q));
  }
  for(const N of [1,5,19])for(const a of [0,.43])for(const l of [0,1,-1,3,-3])
  for(const m of [0,1,-1,3,-3]){
   const x=seq(257).map(k=>(l+m)*(a+2*Math.PI*N*k/257));
   ok('finiteFourier',near(sum(x.map(Math.cos))/257,+(l===-m))&&near(sum(x.map(Math.sin)),0))
  }
  const P=101,mod=x=>((x%P)+P)%P;
  function rank(rows){
   const a=rows.map(v=>v.slice());let r=0;
   for(let j=0;r<a.length&&j<a[0].length;j++){
   let k=r;while(k<a.length&&!a[k][j])k++;if(k===a.length)continue;
   [a[r],a[k]]=[a[k],a[r]];
   for(let i=r+1;i<a.length;i++)if(a[i][j]){
   const b=a[i][j];for(let h=j;h<a[i].length;h++)a[i][h]=mod(a[i][h]*a[r][j]-b*a[r][h])}
   r++}
   return r
  }
  const G=(y,d)=>7*(y+d)**2+12*pos(y-2)*pos(2-d);
  for(let y=0;y<=16;y++)for(let d=0;d<=16;d++){
   ok('supermod',G(y+2,d)+G(y,d)>=2*G(y+1,d)&&G(y,d+2)+G(y,d)>=2*G(y,d+1)&&
   G(y+1,d+1)+G(y,d)>=G(y+1,d)+G(y,d+1)&&G(y+1,d)>=G(y,d+1))
  }
  for(const n of [1,2]){
   const N=8*n;
   function K(a,b,p){
   let v=seq(N).map(j=>+(j===a));
   for(let i=0;i<b;i++)v=v.map((x,j)=>mod((j?v[j-1]:0)-x));
   return seq(pos(N-a-b-p)).map(k=>seq(N).map(j=>j<k?0:v[j-k]))
   }
   const A=[K(0,0,6*n),K(6*n,0,0),K(0,6*n,0)],S=A.flat();
   function score(X){
   const l=rank(X),d=rank([...S,...X])-6*n,y=l-d;
   return -7*l*(N-l)+12*pos(y-2*n)*pos(2*n-d)
   }
   ok('flag',rank(S)===6*n&&score(K(0,0,0))===0);
   for(let mask=0;mask<8;mask++){
   const Y=A.filter((_,i)=>mask>>i&1),X=Y.flat();
   ok('table',rank(X)===2*n*Y.length&&score(X)===4*n*n*[0,-21,-16,3][Y.length])
   }
   ok('triple',score(S)*24===4*n*n*48*(rank(S)/(4*n)));
   const cases=[];
   for(let a=0;a<=N;a++)for(let b=0;b<=N-a;b++)for(let p=0;p<=N-a-b;p++){
   const X=K(a,b,p),l=N-a-b-p;
   ok('profile',rank(X)===l&&score(X)===-7*l*(N-l));
   if(n===1)cases.push({X,a,b,p,l})
   }
   for(const X of cases)for(const Y of cases){
   const Z=[...X.X,...Y.X],j=pos(N-Math.max(X.a,Y.a)-Math.max(X.b,Y.b)-Math.max(X.p,Y.p));
   ok('flagPair',rank(Z)===X.l+Y.l-j&&score(Z)<=0&&score(Z)-7*j*(N-j)>=score(X.X)+score(Y.X))
   }
  }
  for(let a=0;a<10;a++)for(let b=0;b<10;b++)for(let t=1;t<12;t++){
   const E=(p,k)=>p*k/2;
   ok('scaling',E(a+b,t+5)/(t+5)===E(a,t)/t+E(b,5)/5&&E(t*a,t*5)===t*t*E(a,5))
  }
  for(let i=1;i<=4;i++)for(let j=1;j<=5-i;j++){
   const k=6-i-j,a=Math.min(i,k),m=Math.max(i,k,j);
   const bound=a===1?(m===3?-7/3:-63/8):j===1?-4:0;
   ok('twoFlags',bound<=0&&(a===1?m===3||m===4:a===2&&j<=2))
  }
  for(let a=0;a<=8;a++)for(let b=0;b<=8;b++)for(let h=Math.max(0,a+b-8);h<=Math.min(a,b);h++){
   const u=.63,r=2,q=(8-b)/4,k=(8-a-b+h)/4;
   ok('dualRank',near(q-k,(a-h)/4)&&near((r-u)*k-(1-u)*q,(r-1)*q-(r-u)*(a-h)/4))
  }
  const round12 = sum(Object.values(count));
  strict.equal(round12, 90787, 'Round 12 assertion count');
  console.log('Round 12', JSON.stringify(count));
  console.log('PASS Round 12 assertions =', round12);
  console.log('PASS total certificate assertions =', assertions + round12, '(0 failures)');
}
