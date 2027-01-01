# Joint Volume Outside the Positive Semidefinite Cone: Slope Spectral Gaps, Exact Forest Formulas, and Obstructions

[Read the v8.1.0 draft (PDF)](paper/main.pdf) | [Submission PDF](paper/tlms-submission.pdf)

[![Preprint source](https://img.shields.io/badge/source-v8.1.0-blue)](paper/main.tex)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25589661.svg)](https://doi.org/10.5281/zenodo.25589661)
[![Submission template](https://img.shields.io/badge/submission-human%20byline-465e73)](paper/tlms-submission.tex)
[![Verification](https://img.shields.io/badge/checks-Node%20%2B%20Tectonic-28765a)](.github/workflows/ci.yml)

**Version 8.1.0, January 1, 2027** | Paper 4 | OpenAI, Gemini, and omoriray

**Independent review pending.** This main-branch draft has no new release
or DOI. The [v8.0.1 release](https://github.com/OmoriRay/BSD-Joint-Volume-Cone/releases/tag/v8.0.1)
remains the published version.

**2020 MSC** Primary 11G40; Secondary 14G10, 15B48, 05C05

## Results and assumptions

All results on the arithmetic volume $V$ assume zero background and the
same strong extension in the December 19, 2026 OpenAI preprints.
Section 2 of the [paper](paper/main.tex) specifies the inputs, with
one-based line numbers and source digests. These include proof steps.

- [BSD, Theorem 8.1](https://github.com/openai/math/blob/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/build/main.tex#L44651-L44747)
  gives variation, probe limits and the determinant law on the PSD cone.
  The [short-edge comparison (8.28)](https://github.com/openai/math/blob/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/build/main.tex#L46431-L46453)
  retains the full distribution before Jensen's inequality.
  The [three-point comparison (8.45)](https://github.com/openai/math/blob/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/build/main.tex#L47517-L47539)
  allows a closed triangle.
- [RH, Chapter 5](https://github.com/openai/math/blob/main/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/build/main.tex#L31245-L31304)
  supplies the saturation and product grid rules. The
  [capacity formula (10.40)](https://github.com/openai/math/blob/main/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/build/main.tex#L46547-L46551)
  and [phase calculation](https://github.com/openai/math/blob/main/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/build/main.tex#L46912-L46948)
  enter the leaf and slope arguments.

Neither upstream preprint is independently certified here.

| Theorem | Result |
| --- | --- |
| A | Each single-edge curve determines a unique probability law of mean $1/r$. Leaf attachment integrates the old volume against this law. |
| B | For each fixed unit quaternion phase, including CM, the slope lies in $[1/r^2,1]$ almost surely. The square root of the least supported cost is a norm. |
| C | A four-vertex repeated pivot gives the rank-two envelope. Section 7 proves the strict bound for every unit phase. |
| D | Forests admit an exact expectation of the determinant on positive definite samples. Branch measures convolve at a cut vertex, including branches of zero mass. |
| E | The division-free PSD derivative bound is sharp. The ratio is formed only for a positive denominator. Finite splittings from PSD zeros cannot reach positive-volume PSD or forest endpoints. |
| F | Two unconditional random compression models have distinct slope laws. Every spanning i.i.d. real-vector compression fails the mean width comparison for $r$ at least two. |
| G | Hadamard matrices witness non-openness in each rank. A compact test has an open passing set and admits continuous values with the PSD, forest and repeated pivot formulas. |
| H | Regular kernels and their two-kernel sums have positive limiting lower excess precisely for $0<u<rC_\theta^2$. The full zero spectrum gives a uniform strict cost gap for both classes. |

### Uniform spectral branches in v8.1.0

Fix a non-CM curve, a unit phase and rank $r\ge2$ under Tier 2.
Set $a=1/r^2$, $b=1-(r-1)a$ and $\delta_t=g_\theta(t)-t+1/r$.
The best maximum error at $a,b$ for a common mixture of uniformly sampled
normalized branch energies is $\delta_b/2$ in odd rank and $\delta_b$
in even rank. Both are positive. Even rank already fails at $1/2$.
These are errors for $g_\theta$. Multiply by $r^2$ for the two volumes.

The qualitative support test is classical complete mixability. The paper
gives the exact errors and limiting witnesses at one fixed marking.
The branch interpretation assumes rank agreement and the projection
statement of [XVIII, Theorem 1.1](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XVIII/paper.pdf).
The separate height and Haar comparisons use XIV and XV. None of those
preprints is certified here. The calculation leaves other sampling rules,
CM curves and other arithmetic systems open.

### Version 8 results

- Tier 2+ adds higher symmetric-power or primitive CM Hecke inputs.
  Equation (29) sums signed zero ordinates with weight $d_n/2$.
  Higher background moments vanish identically at each $L\ge1$.
- For every such width the rank-two CM score supremum is
  $O_E(\delta^3/\log(1/\delta))$. Equimodular single kernels satisfy
  $2-|A|\ll_E\varepsilon^{2/3}/\log^{1/3}(1/\varepsilon)$.
  Non-CM sums of two have a strict cost margin for any selected
  higher zero. High-gain increments have mass
  $O_{E,r}(\eta^3/\log(1/\eta))$ with the finite-width correction retained.
- Two interpolations control arithmetic triples when $a_D\ge c_D$
  under the rank hypotheses in Section 16. Fixed nonzero shifts eventually
  separate the backgrounds. Low-frequency projection bounds leave
  high-gain positions open. The two degree-preserving lattice models
  violate arithmetic degree scaling.

All endpoint, shifted-pivot and wave results below assume $r\ge2$.
Rank one has the point mass at one. Write $d=1/r$, $a=\sqrt{m(\theta)}$,
$e=\sqrt{m(1)}$ and $p_\omega=\Pr(Z_\omega<1)$.

- For every unit factorization $\theta=\beta\alpha$,
  $m(\theta)p_\alpha p_\beta\ge d^2$. Matching the double cosets gives
  $p_\theta\ge d/a$. If $a=d$, no phase has an atom at one.
- At rank two the four-vertex comparison on a finite interval and
  the optimal tangent ODE give $f_{2,\theta}(1/2)<M<0.493763501050$.
  The tangent extremal law attains $0.493763501049512<M<0.493763501049513$.
  At $w=1/10$ the defect satisfies $0.0000554488<\Delta<0.0000554490$.
  The increment in (8) satisfies $0.0000462135<B\Delta<0.0000462137$.
  The former equality law is impossible. If $m=1/4$, the upper bound
  drops to 6 - 4 sqrt(2) and the matched triangle is positive exactly
  for $Y>1/(2t-1)$ when $1/2<t\le1$.
- Shifted pivots give $f_{3,\theta}(1/3)<1.432614$ in general and
  $<1.357314$ for equal costs. For $e=a$ and $r\ge3$ the improvement
  over Proposition 6.2 is $4/r^2+O(r^{-3})$. Section 8 derives the
  exact CM ratio threshold and lower endpoint rigidity when $a=e=d$.
- Section 15 additionally assumes restriction costs, wave energy,
  short interval bounds and both [rectangle estimates (11.8) and (11.9)](https://github.com/openai/math/blob/main/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/build/main.tex#L47137-L47147),
  including prime deletions and the elliptic critical-line hypothesis.
  With $C_\theta=\max_{\gamma\in G}\langle\theta,\gamma\rangle$,
  the essential supremum is at least $C_\theta^2$. Critical positivity
  follows for all non-CM curves, CM curves of rank at least three,
  and non-equimodular phases at CM rank two.
- Rank-two variance is below $1/12$. At $m=1/4$ it is at most
  $1/24$, with equality only for density $1/(2s^{3/2})$ on $[1/4,1]$.
  Equimodular CM concentration would imply a linear upper tail at
  every intermediate phase.
- Section 16 proves the energy shift and shows that arbitrary two-kernel
  sums preserve the optimal score and average cost infimum at finite width.
  One interpolation tests larger sums. Three pairwise opposite flags
  give score 1/10000 under the stated two-point family (8.26)--(8.27). A
  separate atomless product reaches 1/4 with quotient gap $2qx^2$.
- The complex test preserves leaf and repeated-pivot positivity. One
  labeled mixed triangle passes all six integrated increment tests.
- At CM rank two the central relaxation gives $4H(u/2,\omega)$.
  The elliptic spectrum caps regular critical scores at
  $O_E(\delta^{5/2}/\log(1/\delta))$ for $\delta=2C^2-1$ near zero.
  Disjoint bands merge and improve the CDF near one when $h>1$.
- Section 17 uses the full zero spectrum. For each positive ordinate
  $\tau$ and $L\ge\max(1,16/\tau)$, every positive-rank two-kernel sum has
  average cost strictly above $1/r+(9\sqrt{3}-14)/(4r(1+4\tau^2))$.
  We characterize strict gains from mixing frequencies and quantify
  rank rigidity for equimodular CM phases in rank two.
- The short-band intersection test for (28) uses ranks alone. Its
  arithmetic hypotheses for general slope prefixes remain open, as do
  positivity of $T(3/4,2)$, equimodular CM critical positivity in rank
  two, general non-tree formulas and the exact slope law.
- The continuous matrix model realizes selected identities only.
  It does not establish independence from the full arithmetic hypotheses.

## Editions and attribution

The [public preprint](paper/main.tex) and [human-byline template](paper/tlms-submission.tex)
are self-contained. They differ only in the PDF author field and the
byline block. Each contains its own proofs, bibliography and disclosure.
The public byline records project credits. omoriray directed the project
with AI assistance from OpenAI and Gemini. OpenAI Codex prepared both
editions from research drafts and internal adversarial reviews.
The review was internal and provides no formal verification.

Before submission, human authors should verify the mathematics, references
and attribution, replace both placeholder fields, complete the contact
details and check the journal's current policies. See [CITATION.cff](CITATION.cff)
for citation metadata and [LICENSE](LICENSE) for the rights notice.

## Verification

Run the source checks from the repository root with Node.js 22 or later.
No package installation is required.

```sh
node scripts/verify_certificates.mjs
node scripts/test_branch_mutations.mjs
node .github/check.mjs
```

The checker scans ASCII source bytes, TeX structure, cross-references,
bibliography order, release metadata, the two permitted edition changes,
BigInt scalar certificates, the 101/376 square completion, the strict
comparison at ranks 2 through 1000, triangle arithmetic and the simultaneous quadratic
formula by permutation expansion at ranks two through six. These checks
also cover the rank-three brackets, CM thresholds, the Appendix B directed
intervals, 744 derivative intervals, the atomless polynomial signs, variance factorization,
Hadamard projections in ranks 2 through 4, all 255 rank-two subsets,
pivot lifts, quaternion identities, energy shifts, quotient signs and
frequency constants. Round 12 adds 90,787 assertions on interpolation,
spectral bounds, frequency mixing, CM balance, flags and intersection
ranks. The older 0.494 polynomial checks remain as regressions.
Round 15 checks translation mass, spectral weights, zero counting,
angular speeds, the cost margin, triple weights and both defect intervals.
The branch tests add 83,358 exact checks on simplex grids, extremizers,
polarization and lattice indices. A separate test rejects eight mutations.
Floating-point regressions are separate from integer certificates. These checks do not verify proofs.

Build the PDFs from the repository root with Tectonic.

```sh
cd paper
tectonic --keep-logs main.tex
tectonic --keep-logs tlms-submission.tex
```

[CI](.github/workflows/ci.yml) runs the source checks, builds both
editions and rejects overfull horizontal boxes. Both reading PDFs are tracked.
Build logs stay local.
