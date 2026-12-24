# Joint Volume Outside the Positive Semidefinite Cone: Slope Spectral Gaps, Exact Forest Formulas, and Obstructions

[![Preprint source](https://img.shields.io/badge/source-v2.0.0-blue)](paper/main.tex)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25589661.svg)](https://doi.org/10.5281/zenodo.25589661)
[![Submission template](https://img.shields.io/badge/submission-human%20byline-465e73)](paper/tlms-submission.tex)
[![Verification](https://img.shields.io/badge/checks-Node%20%2B%20Tectonic-28765a)](.github/workflows/ci.yml)

**Version 2.0.0, December 24, 2026** | Paper 4 | OpenAI, Gemini, and omoriray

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
| C | At rank two the critical value is at most $391/602 < 13/20$. Every realization of the two-endpoint marginal is excluded. Support down to $1/4$ rules out an atom at one. |
| D | Forests admit an exact expectation of the determinant on positive definite samples. Branch measures convolve at a cut vertex, including branches of zero mass. |
| E | The division-free PSD derivative bound is sharp. The ratio is formed only for a positive denominator. Finite splittings from PSD zeros cannot reach positive-volume PSD or forest endpoints. |
| F | Two unconditional random compression models have distinct slope laws. Every spanning i.i.d. real-vector compression fails the mean width comparison for $r$ at least two. |

### Version 2 results

For every unit phase, including CM, let $d=1/r$, $h=d^2/2$ and
$m$ be the essential infimum of the slope. Extending (8.45) to
arbitrary finite probe blocks gives, for $r \ge 2$,

$$
m\Pr(Z<1)\ge d^2,\qquad
0\le f_{r,\theta}(d)\le (r-1)\frac{1-d-h(d-h)}{1-d^2-hd}
<\frac{r(r-1)}{r+1}.
$$

Thus $m=d^2$ excludes an atom at one. Weakening two triangle
edges uses only the original three-vertex (8.45) and the other
stated arithmetic inputs. It strengthens Theorem C to
$0\le f_{2,\theta}(1/2)<0.556239149$, with upper bound
$2\sqrt{5}-4<0.472136$ if $m=1/4$.

The one-edge scalar maximum is a fixed-point constant in
[0.646849384240, 0.646849384270). The common-marginal two-edge
scalar supremum lies in [0.556239148, 0.556239149]. Neither
test establishes arithmetic attainment. We also prove
$\operatorname{Var}(Z)\le(1-m)g(d)$, a lower bound for two
adjacent probes and exact reductions for indefinite complete graphs.

The polynomial and matrix parts of E and all of F are unconditional.
The examples in F only separate the listed numerical properties.
Strict improvement of the support gap, positivity at the critical point,
the optimal constant and uniqueness across arithmetic systems remain open
for ranks at least two.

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
node --check .github/check.mjs
node .github/check.mjs
```

The checker scans ASCII source bytes, TeX structure, cross-references,
bibliography order, release metadata, the two permitted edition changes,
BigInt scalar certificates, 50,000 Bernstein subintervals, the strict
comparison at ranks 2 through 1000, triangle arithmetic and the simultaneous quadratic
formula by permutation expansion at ranks two through six. These checks
do not verify proofs.

Build the PDFs from the repository root with Tectonic.

```sh
cd paper
tectonic --keep-logs main.tex
tectonic --keep-logs tlms-submission.tex
```

[CI](.github/workflows/ci.yml) runs the source checks, builds both
editions and rejects overfull horizontal boxes. PDFs and build logs are
local build products.
