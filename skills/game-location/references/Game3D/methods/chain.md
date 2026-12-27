# A03. Dimension chains, tolerances and uncertainty

**Working reference.** The conditions and limitations below apply to each method.

Use this when clearance between parts, platform height, support position, passage width or assembly fit depends on several dimensions. The project sets design tolerances. Follow its specified standard or acceptance rule if one exists.

When dimensions control placement on a map or drawing, follow [sequence C](combined.md) from datums through the dimensional relationship and layout to implementation and measurement. This chapter covers the calculation.

## 1. Define the question

The **closing dimension** is the result you want. The **contributing dimensions** determine it. Consider the space left in a housing after fitting a bushing and two shims.

```text
Housing H   | shim s1 | bushing B | shim s2 | gap g |
g = H - B - s1 - s2
```

Larger H increases the gap. Larger B, s1 or s2 reduces it. Specify the allowed gap, datums, units, measurement direction and assembly state separately. Include temperature, loading and deformation when they affect the conclusion. For inclined or moving parts account for projections, angles and actual geometry.

Keep these three questions separate.

| Question | Inputs | What the answer establishes |
|---|---|---|
| Does the nominal geometry fit? | Nominal dimensions and relationships | Result for an ideal model |
| Will the assembly fit throughout the allowed part deviations? | Dimensional limits and dependencies | Range in the tolerance model |
| Was this particular assembly measured accurately enough? | Measurements, corrections and uncertainties | Basis for applying the selected acceptance rule |

## 2. A simple maximum and minimum calculation

The training data below specify **dimensional tolerances**. Measurement errors are a separate issue. All values are in mm. Each dimension can vary independently within its limits. Assume the contacts and axial arrangement shown above.

| Term | Nominal and limits of deviation | Minimum | Maximum | Sign |
|---|---:|---:|---:|---:|
| Housing H | 100 ± 0.20 | 99.80 | 100.20 | + |
| Bushing B | 95 ± 0.10 | 94.90 | 95.10 | − |
| Shim s1 | 2 ± 0.05 | 1.95 | 2.05 | − |
| Shim s2 | 2 ± 0.05 | 1.95 | 2.05 | − |

```text
g_nom = 100 - 95 - 2 - 2 = 1.00
g_min = 99.80 - 95.10 - 2.05 - 2.05 = 0.60
g_max = 100.20 - 94.90 - 1.95 - 1.95 = 1.40
```

For `0.50 ≤ g ≤ 1.50` the entire range is acceptable. The lower margin is `0.60 − 0.50 = 0.10` and the upper one is `1.50 − 1.40 = 0.10`. For `g ≥ 0.80` the nominal assembly fits, yet a permitted combination gives only 0.60 clearance. Fit is no longer guaranteed.

The notation ±0.20 gives half the width of a symmetric tolerance zone. Its full width is 0.40. For asymmetric deviations write down the actual lower and upper limits first. Preserve the asymmetry.

For a linear chain `y = b + Σ a_i*x_i` where `x_i ∈ [l_i,h_i]`, the bounds are

```text
y_min = b + Σ min(a_i*l_i, a_i*h_i)
y_max = b + Σ max(a_i*l_i, a_i*h_i)
```

Coefficients ±1 suit a simple axial chain. Projections may require other coefficients. Variable angles require the full nonlinear expression. Combine repeated uses of a single input first. In `x − x = 0` the two terms cannot vary independently. For other dependencies, combining extremes independently can produce an overly wide range. If this bound exceeds tolerance, check whether that combination can actually occur before reporting a bad assembly. A correct outer bound that lies wholly within tolerance is sufficient within the model.

## 3. When to use statistics

A statistical calculation describes the distribution of results. It cannot guarantee every assembly. Justify the input distributions, means, spread, dependencies and acceptable probability of nonconformity.

For a linear chain the variance is

```text
σ_y² = Σ a_i²*σ_i² + 2 Σ(i<j) a_i*a_j*cov(x_i,x_j)
```

With uncorrelated inputs the standard deviation reduces to the root sum of weighted squares (RSS). A drawing tolerance alone establishes neither σ nor a normal distribution. Avoid assuming that the stated ± tolerance equals ±3σ. Keep worst-case checks when required. Selection, matched machining and adjustment change the joint distribution of dimensions. For a nonlinear chain assess whether linearization is valid. In a Monte Carlo simulation preserve dependencies and check stability of the estimate of interest. A finite sample cannot prove absolute limits.

## 4. Uncertainty of a measured chain

For a particular assembly define the measurand and model `y = f(x₁,…,xₙ)`. Record method, instrument and resolution, corrections, datum setup, repeatability and relevant conditions. Apply a known significant correction in the model and account separately for its uncertainty. Never substitute zero for unknown uncertainty.

When linearization is justified, use the following expression for the squared combined standard uncertainty. Here c_i is the sensitivity of the result to the input.

```text
c_i = ∂f/∂x_i
u_c²(y) = Σ c_i²*u_i² + 2 Σ(i<j) c_i*c_j*cov(x_i,x_j)
```

The u_i terms describe knowledge of the measured inputs. Manufacturing variation across batches is a different quantity. A common datum, correction or instrument may introduce correlation. Use consistent angular units such as radians for derivatives and uncertainties. The formula is a first-order approximation for nonlinear models. See [NIST on combining uncertainties](https://physics.nist.gov/cuu/Uncertainty/combination.html).

Consider `x₁ = L₁ + b + e₁` and `x₂ = L₂ + b + e₂`, with a shared additive datum error b and independent e₁ and e₂. The difference `x₂ − x₁` cancels b. With `u(b) = 0.10` and `u(e₁) = u(e₂) = 0.02` mm, the uncertainty of that difference is `sqrt(0.02² + 0.02²) ≈ 0.0283` mm. Incorrectly treating the two full uncertainties as independent gives about 0.1442 mm. In a sum the shared b doubles, so ignoring correlation underestimates uncertainty. Cancellation here depends on the shared additive error model. It does not apply to arbitrary instrument errors.

Report expanded uncertainty as `U = k*u_c`. Explain the choice of k and give the coverage probability when established. The choice `k = 2` does not always imply 95%. A coverage interval offers no guarantee of physical limits. See [NIST on expanded uncertainty](https://physics.nist.gov/cuu/Uncertainty/coverage.html).

## 5. Decisions near tolerance limits

Set the decision rule before assessing a borderline result. Use the applicable project rule, contract or referenced standard. Otherwise show the result, uncertainty and limits and identify any proposed rule as a proposal.

Suppose the chosen rule accepts only if `[y−U, y+U]` lies wholly inside the allowed range. With limits `[0.50, 1.50]`, a measurement of `0.55 ± 0.08` gives `[0.47, 0.63]`. That interval fails to establish acceptance under the rule. Crossing the boundary alone leaves conformity uncertain. A measurement of `0.60 ± 0.08` gives `[0.52, 0.68]` and passes at the stated coverage. This illustrative rule still carries risk. See [JCGM 106 on uncertainty in conformity assessment](https://doi.org/10.59161/JCGM106-2012).

Distinguish margin from deviation. The margin to a lower limit is `y−L` and to an upper limit is `H−y`. For a range use the smaller margin. If the rule uses interval endpoints, compare each appropriate endpoint with its limit. State whether the reported margin includes uncertainty.

## 6. Independent check and concise record

If possible, measure the closing dimension directly and compare it with the chain. The residual `r = y_direct − f(x)` needs its own uncertainty estimate, including shared datums and instruments. Two results with a common systematic error can agree without independent confirmation. A significant discrepancy calls for checking the model, setup, corrections and measurements before any averaging.

Record the required gap or dimension, revision and state, diagram and input owners, equation, tolerances **or** measurements with uncertainty, dependencies, method, range or result, decision rule, margin and test limitations. A value computed from nominal dimensions remains `CALCULATED` even in a measurement table.

For a spatial chain, also check orientation, surface form, assembly branch and contact transitions. A small angular deviation on a long arm can have a large linear effect. State the limits of any stepped sampling or local derivative.

Further primary sources include [JCGM publications on models, propagation of distributions and conformity assessment](https://www.bipm.org/en/committees/jc/jcgm/publications) and [JCGM 101 on Monte Carlo methods](https://doi.org/10.59161/JCGM101-2008).
