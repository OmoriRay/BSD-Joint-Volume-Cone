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
