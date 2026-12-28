'use strict';
const { Plugin, EditorSuggest, Modal, PluginSettingTab, Setting, Notice, MarkdownView, prepareFuzzySearch, renderMath, finishRenderMath } = require('obsidian');
const { StateField } = require('@codemirror/state');
const { showTooltip } = require('@codemirror/view');

// Format: symbol | name | LaTeX | search keywords
const RAW = {
  'Logic': `
∴|therefore|\\therefore|hence so
∵|because|\\because|since
⇒|implies|\\Rightarrow|then
⇔|if and only if|\\Leftrightarrow|iff equivalent
¬|not|\\neg|negation
∧|and|\\land|conjunction
∨|or|\\lor|disjunction
⊕|xor|\\oplus|exclusive
∀|for all|\\forall|forall every
∃|there exists|\\exists|exist
∄|does not exist|\\nexists|
∎|end of proof|\\blacksquare|qed`,
  'Relations': `
≈|approximately|\\approx|approx almost equal
≠|not equal|\\neq|unequal
≡|identical|\\equiv|congruent equivalent
≅|congruent|\\cong|isomorphic
∼|similar|\\sim|tilde
∝|proportional|\\propto|varies
≤|less than or equal|\\leq|lte <=
≥|greater than or equal|\\geq|gte >=
≪|much less than|\\ll|
≫|much greater than|\\gg|
≜|defined as|\\triangleq|definition`,
  'Operators': `
±|plus minus|\\pm|
∓|minus plus|\\mp|
×|times|\\times|multiply cross
÷|divide|\\div|division
·|dot|\\cdot|multiply
√|square root|\\sqrt{}|sqrt root radical
∛|cube root|\\sqrt[3]{}|
∑|summation|\\sum|sum sigma
∏|product|\\prod|
∫|integral|\\int|integration
∬|double integral|\\iint|
∮|contour integral|\\oint|
∂|partial derivative|\\partial|
∇|nabla|\\nabla|del gradient
∞|infinity|\\infty|infinite
°|degree|^\\circ|
′|prime|'|derivative
‰|per mille|\\permil|thousand
%|percent|\\%|
|𝑥|absolute value|\\lvert x \\rvert|modulus
∘|compose|\\circ|composition`,
  'Sets': `
∈|element of|\\in|belongs
∉|not element of|\\notin|
⊂|proper subset|\\subset|
⊆|subset or equal|\\subseteq|
⊃|superset|\\supset|
⊇|superset or equal|\\supseteq|
∪|union|\\cup|eventunion
∩|intersection|\\cap|eventintersection
∅|empty set|\\emptyset|null impossibleevent
∖|set difference|\\setminus|
ℕ|natural numbers|\\mathbb{N}|
ℤ|integers|\\mathbb{Z}|
ℚ|rationals|\\mathbb{Q}|
ℝ|real numbers|\\mathbb{R}|
ℂ|complex numbers|\\mathbb{C}|`,
  'Greek': `
α|alpha|\\alpha|
β|beta|\\beta|
γ|gamma|\\gamma|
δ|delta small|\\delta|
Δ|delta|\\Delta|change capital
ε|epsilon|\\epsilon|
ζ|zeta|\\zeta|
η|eta|\\eta|
θ|theta|\\theta|
Θ|theta capital|\\Theta|
κ|kappa|\\kappa|
λ|lambda|\\lambda|
Λ|lambda capital|\\Lambda|
μ|mu|\\mu|mean micro
ν|nu|\\nu|
ξ|xi|\\xi|
π|pi|\\pi|
Π|pi capital|\\Pi|
ρ|rho|\\rho|correlation
σ|sigma small|\\sigma|standard deviation
Σ|sigma capital|\\Sigma|
τ|tau|\\tau|
φ|phi|\\phi|
Φ|phi capital|\\Phi|
χ|chi|\\chi|
ψ|psi|\\psi|
ω|omega small|\\omega|outcome
Ω|omega|\\Omega|ohm capital sample samplespace`,
  'Arrows': `
→|right arrow|\\rightarrow|to
←|left arrow|\\leftarrow|
↔|left right arrow|\\leftrightarrow|
↑|up arrow|\\uparrow|increase
↓|down arrow|\\downarrow|decrease
↦|maps to|\\mapsto|
⟶|long right arrow|\\longrightarrow|
⇐|implied by|\\Leftarrow|`,
  'Geometry': `
∠|angle|\\angle|
⊥|perpendicular|\\perp|orthogonal
∥|parallel|\\parallel|
△|triangle|\\triangle|
□|square|\\square|`,
  'Fractions and powers': `
½|one half|\\frac{1}{2}|
⅓|one third|\\frac{1}{3}|
¼|one quarter|\\frac{1}{4}|
¾|three quarters|\\frac{3}{4}|
²|squared|^2|superscript
³|cubed|^3|superscript
ⁿ|power n|^n|superscript
₁|subscript one|_1|
₂|subscript two|_2|`,
  'Statistics': `
x̄|x bar|\\bar{x}|xbar x-bar sample mean average meanx xwithbar xbarlowercase
ȳ|y bar|\\bar{y}|ybar y-bar sample mean average meany ywithbar ybarlowercase
μ₀|hypothesized population mean|\\mu_{0}|mu0 nullmean
μ₁|population mean one|\\mu_{1}|mu1 mean1 firstmean
μ₂|population mean two|\\mu_{2}|mu2 mean2 secondmean
s|sample standard deviation|s|samplestdev samplestandarddeviation
s²|sample variance|s^{2}|samplevariance s2
σ²|population variance|\\sigma^{2}|populationvariance sigmasquared
n|sample size|n|samplecount numberofobservations
N|population size|N|populationcount
xᵢ|observation x sub i|x_{i}|xi x-i ithx
yᵢ|observation y sub i|y_{i}|yi y-i ithy
x̃|median x|\\tilde{x}|xmedian median
x₍ₖ₎|order statistic|x_{(k)}|orderstatistic kthobservation
Q₁|first quartile|Q_{1}|q1 lowerquartile
Q₂|second quartile|Q_{2}|q2 medianquartile
Q₃|third quartile|Q_{3}|q3 upperquartile
IQR|interquartile range|\\mathrm{IQR}|iqr
Pₖ|percentile k|P_{k}|percentile kthpercentile
MAD|mean absolute deviation|\\mathrm{MAD}|mad
CV|coefficient of variation|\\mathrm{CV}|cv
s_T|target downside deviation|s_{T}|targetsemideviation downsidesd downsidevolatility
sₓᵧ|sample covariance|s_{xy}|sxy samplecov regressioncovariance
rₓᵧ|sample Pearson correlation|r_{xy}|rxy pearson linearcorrelation linearassociation regressioncorrelation
rₛ|Spearman rank correlation|r_{s}|rs spearman rankcorrelation
ρₓᵧ|population correlation|\\rho_{xy}|rhoxy populationcorrelation
σₓᵧ|population covariance|\\sigma_{xy}|sigmaxy populationcovariance
wᵢ|observation weight|w_{i}|wi weight ithweight
x̄ₐ|arithmetic mean|\\bar{x}_{A}|arithmeticmean
x̄_G|geometric mean|\\bar{x}_{G}|geometricmean
x̄ₕ|harmonic mean|\\bar{x}_{H}|harmonicmean
x̄w|weighted mean|\\bar{x}_{w}|weightedmean
x̄₁|first sample mean|\\bar{x}_{1}|xbar1 meanone
x̄₂|second sample mean|\\bar{x}_{2}|xbar2 meantwo
s₁²|first sample variance|s_{1}^{2}|s1squared varianceone
s₂²|second sample variance|s_{2}^{2}|s2squared variancetwo
ln(x)|natural logarithm|\\ln(x)|ln natural loge
log(x)|logarithm|\\log(x)|log logarithm
eˣ|exponential function|e^{x}|exponential exponent
skew|skewness|\\operatorname{Skew}|skewness
kurt|kurtosis|\\operatorname{Kurt}|kurtosis
excess kurt|excess kurtosis|\\operatorname{Kurt}-3|excesskurtosis
μ|population mean|\\mu|populationmean popmean
σ|population standard deviation|\\sigma|populationstandarddeviation standarddeviation popstdev sigma
x̂|hat accent|\\hat{x}|hat circumflex accent estimated
x̄|bar accent|\\bar{x}|bar overbar meanaccent`,
  'Probability': `
P(A)|probability|\\Pr(A)|event chance probability notation
P(A∣B)|conditional probability|\\Pr(A\\mid B)|conditional given pconditional
∣|given|\\mid|condition conditioning conditionalbar
Aᶜ|event complement|A^{\\mathrm{c}}|complement not inverseevent
A ⫫ B|independent events|A\\perp\\!\\!\\perp B|independence independent mutuallyindependent
𝟙(A)|event indicator|\\mathbf{1}_{A}|indicator eventindicator indicatorfunction
𝔼[X]|expectation|\\mathbb{E}[X]|mean expectedvalue expected value
𝔼[X∣Y]|conditional expectation|\\mathbb{E}[X\\mid Y]|conditionalexpectation conditionalmean
Var(X)|variance|\\operatorname{Var}(X)|var dispersion
Cov(X,Y)|covariance|\\operatorname{Cov}(X,Y)|cov comovement
p(x)|probability mass function|p(x)|pmf discrete mass
f(x)|probability density function|f(x)|pdf continuous density
F(x)|cumulative distribution function|F(x)|cdf cumulative distribution
X ∼ 𝒩(μ,σ²)|normal distribution|X\\sim\\mathcal{N}(\\mu,\\sigma^{2})|normal gaussian distribution
X ∼ Bin(n,p)|binomial distribution|X\\sim\\operatorname{Bin}(n,p)|binomial bernoullitrials distribution
nCr|combinations|\\binom{n}{r}|choose combination ncr binomialcoefficient
C(n,k)|Binomial Coefficient|\\binom{n}{k}|nchoosek choosek
nPr|permutations|{}_{n}P_{r}|permutation arrange npr
n!|factorial|n!|factorial counting factorialnotation
P(Aᶜ)|probability of complement|\\Pr(A^{\\mathrm{c}})|pcomplement complementrule
P(A∩B)|joint probability|\\Pr(A\\cap B)|joint both pand intersectionprobability
P(A∪B)|union probability|\\Pr(A\\cup B)|unionprob por either
P(A∩B) = 0|mutually exclusive events|\\Pr(A\\cap B)=0|disjoint exclusive impossibleintersection
P(A∩B) = P(A)P(B)|independence condition|\\Pr(A\\cap B)=\\Pr(A)\\Pr(B)|independencerule independentproduct
P(X = x)|exact probability|\\Pr(X=x)|pointprobability discreteexact
P(X ≤ x)|at or below probability|\\Pr(X\\leq x)|atmost lefttail lowerprobability cumulativeprobability
P(X ≥ x)|at or above probability|\\Pr(X\\geq x)|atleast righttail upperprobability
P(a ≤ X ≤ b)|interval probability|\\Pr(a\\leq X\\leq b)|between probabilityrange
X ∼ Poi(λ)|Poisson distribution|X\\sim\\operatorname{Poi}(\\lambda)|poisson countdistribution
X ∼ Bern(p)|Bernoulli distribution|X\\sim\\operatorname{Bern}(p)|bernoulli binarytrial
X ∼ U(a,b)|uniform distribution|X\\sim\\operatorname{U}(a,b)|uniform continuousuniform
Z ∼ N(0,1)|standard normal distribution|Z\\sim\\mathcal{N}(0,1)|standardnormal zdistribution
X ∼ Lognormal(μ,σ²)|lognormal distribution|X\\sim\\operatorname{Lognormal}(\\mu,\\sigma^{2})|lognormal lognormaldistribution
Φ(z)|standard normal CDF|\\Phi(z)|normalcdf ztable
φ(z)|standard normal PDF|\\phi(z)|normalpdf zdensity
ρ(X,Y)|correlation coefficient|\\rho(X,Y)|correlation rho xycorrelation
#A|event cardinality|\\lvert A\\rvert|cardinality countoutcomes eventcount
nʳ|ordered selections with repetition|n^{r}|orderedrepeat repetitionpermutation withreplacementpermutation
C(n+r−1,r)|combinations with repetition|\\binom{n+r-1}{r}|multichoose starsandbars combinationwithrepetition nchr
n!/(n₁!⋯nₖ!)|multinomial coefficient|\\frac{n!}{n_{1}!\\cdots n_{k}!}|multinomial repeateditems distinguishablepermutations
(n−1)!|circular permutations|\\left(n-1\\right)!|circularpermutation roundtable rotations`,
  'Finance': `
₹|rupee|\\text{₹}|inr
$|dollar|\\$|usd
€|euro|\\text{€}|eur
£|pound|\\pounds|gbp
¥|yen|\\yen|jpy yuan`,
  'Hypothesis tests': `
H₀|null hypothesis|H_{0}|h0 h-zero nullhypothesis
Hₐ|alternative hypothesis|H_{a}|ha h1 alternativehypothesis
H₁|alternative hypothesis one|H_{1}|hone alternative1
α|significance level|\\alpha|significance typeone typei
β|Type II error probability|\\beta|typeii typetwo
1−β|statistical power|1-\\beta|power testpower
p-value|p value|p\\text{-value}|pvalue significancep
CI|confidence interval|\\mathrm{CI}|ci confidenceinterval
1−α|confidence level|1-\\alpha|confidencelevel confidencecoefficient
SE|standard error|\\mathrm{SE}|se standarderror
SE(x̄)|standard error of sample mean|\\operatorname{SE}(\\bar{x})|sexbar meanstandarderror
SE(p̂)|standard error of sample proportion|\\operatorname{SE}(\\hat{p})|sephat proportionstandarderror
df|degrees of freedom|\\mathrm{df}|df dof degreesfreedom
n−1|single sample degrees of freedom|n-1|dfonesample totaldf anovatotaldf
n₁+n₂−2|pooled degrees of freedom|n_{1}+n_{2}-2|dfpooled
n₁|first sample size|n_{1}|n1 firstsample
n₂|second sample size|n_{2}|n2 secondsample
dᵢ|paired difference|d_{i}|di pairedobservation difference
d̄|paired mean difference|\\bar{d}|dbar pairedmean meandifference
μ_d|population paired mean difference|\\mu_{d}|mud populationdifference
s_d|paired difference standard deviation|s_{d}|sd-d sdd pairedstdev
s_d²|paired difference variance|s_{d}^{2}|sdvariance sd-squared
SE(d̄)|standard error of paired differences|\\operatorname{SE}(\\bar{d})|sedbar pairedse
d₀|hypothesized difference|d_{0}|d0 nulldifference
sₚ²|pooled sample variance|s_{p}^{2}|sp2 pooledvariance
sₚ|pooled standard deviation|s_{p}|sp pooledstdev
p̂|sample proportion|\\hat{p}|phat sampleproportion
p₀|hypothesized proportion|p_{0}|p0 nullproportion
p̂₁|first sample proportion|\\hat{p}_{1}|phat1 proportionone
p̂₂|second sample proportion|\\hat{p}_{2}|phat2 proportiontwo
p̂ₚ|pooled proportion|\\hat{p}_{p}|phatp pooledproportion
z_stat|z test statistic|z_{\\mathrm{stat}}|zstat zscore z-stat
z_crit|z critical value|z_{\\mathrm{crit}}|zcrit z-critical
z_(1−α)|one sided z critical value|z_{1-\\alpha}|zonecritical criticalz
z_(1−α/2)|two sided z critical value|z_{1-\\alpha/2}|ztwocritical
t_stat|t test statistic|t_{\\mathrm{stat}}|tstat t-score t-stat regressionttest regressiontstatistic
t_crit|t critical value|t_{\\mathrm{crit}}|tcrit t-critical regressiontcritical slopecriticalt
t_(1−α,df)|one sided t critical value|t_{1-\\alpha,\\mathrm{df}}|tonecritical
t_(1−α/2,df)|two sided t critical value|t_{1-\\alpha/2,\\mathrm{df}}|ttwocritical
χ²|chi squared statistic|\\chi^{2}|chisquared chisquare chi-square
χ²_crit|chi squared critical value|\\chi^{2}_{\\mathrm{crit}}|chi2crit chisquarecritical
F_stat|F test statistic|F_{\\mathrm{stat}}|fstat f-test regressionftest regressionfstatistic anovafstatistic
F_crit|F critical value|F_{\\mathrm{crit}}|fcrit fcritical regressionfcritical anovafcritical
Oᵢ|observed frequency|O_{i}|oi observedcount
Eᵢ|expected frequency|E_{i}|ei expectedcount
Rᵢ|rank i|R_{i}|ri rankstatistic
dᵢ²|squared rank difference|d_{i}^{2}|di2 rankdifference
W|Wilcoxon statistic|W|wilcoxon signedrank
U|Mann Whitney statistic|U|mannwhitney ranksum
θ̂|parameter estimate|\\hat{\\theta}|thetahat estimator
θ₀|hypothesized parameter|\\theta_{0}|theta0 nullparameter
ME|margin of error|\\mathrm{ME}|marginoferror
Oᵢⱼ|observed contingency frequency|O_{ij}|oij observedfrequency contingency
Eᵢⱼ|expected contingency frequency|E_{ij}|eij expectedfrequency contingency
(R−1)(C−1)|contingency degrees of freedom|(R-1)(C-1)|dfindependence contingencydf
s²_d|variance of paired differences|s_{d}^{2}|paireddifferencevariance
r̂|estimated sample correlation|\\hat{r}|rhat
β(θ)|Type II error function|\\beta(\\theta)|betaofparameter typeiierrorfunction
π(θ)|power function|\\pi(\\theta)|powerfunction`,
  'Distributions': `
T ∼ t(df)|Student t distribution|T\\sim t_{\\mathrm{df}}|studentt tdistribution
X ∼ χ²(df)|chi squared distribution|X\\sim\\chi^{2}_{\\mathrm{df}}|chisquaredistribution chi-square-distribution
X ∼ F(df₁,df₂)|F distribution|X\\sim F_{\\mathrm{df}_{1},\\mathrm{df}_{2}}|fdist fdistribution
X ∼ Logistic(μ,s)|logistic distribution|X\\sim\\operatorname{Logistic}(\\mu,s)|logistic logisticdistribution
q|failure probability|q|failureprobability
πᵢ|scenario probability|\\pi_{i}|scenario scenario probabilityweight
P(A₁)|prior probability|\\Pr(A_{1})|prior bayesprior
P(A₁∣B)|posterior probability|\\Pr(A_{1}\\mid B)|posterior bayesposterior
P(B∣A₁)|likelihood|\\Pr(B\\mid A_{1})|likelihood conditional likelihood
P(B)|evidence probability|\\Pr(B)|evidence marginalprobability
F⁻¹(p)|inverse CDF|F^{-1}(p)|inversecdf quantile percentilefunction
Φ⁻¹(p)|inverse standard normal CDF|\\Phi^{-1}(p)|inversephi normalquantile
λt|Poisson period mean|\\lambda t|poissonmean
log X|log transformed value|\\log X|logtransform
δᵢ|simulation draw|\\delta_{i}|simulationdraw
X*|resampled observation|X^{*}|bootstrap resampling
E(X∣Y)|conditional mean|\\mathbb{E}(X\\mid Y)|conditionalmean
Var(X∣Y)|conditional variance|\\operatorname{Var}(X\\mid Y)|conditionalvariance
Cov(X,Y∣Z)|conditional covariance|\\operatorname{Cov}(X,Y\\mid Z)|conditionalcovariance
p(x,y)|joint mass function|p(x,y)|jointpmf
f(x,y)|joint density function|f(x,y)|jointpdf
F(x,y)|joint distribution function|F(x,y)|jointcdf
F_XY|joint CDF notation|F_{XY}|fxycdf jointcdfnotation
f_XY|joint PDF notation|f_{XY}|fxypdf jointpdfnotation`,
  'Regression': `
ŷ|predicted dependent variable|\\hat{y}|yhat y-hat predictedvalue fittedvalue predictedy fittedy regressionprediction yhatlowercase yhataccent ywithhat y-hat-symbol
ŷᵢ|fitted observation|\\hat{y}_{i}|yhati fittedobservation fittedobs predictedi yhat_i yhatlowercasei
Xᵢ|independent variable|X_{i}|independentvariable explanatoryvariable predictor regressionpredictor regressor
Yᵢ|dependent variable|Y_{i}|dependentvariable responsevariable regressionresponse outcomevariable
b₀|regression intercept estimate|b_{0}|b0 intercept constant sampleintercept olsintercept populationb0 unaccentedb0
b₁|regression slope estimate|b_{1}|b1 slope slopeestimate sampleslope olsslope populationb1 unaccentedb1
β₀|population regression intercept|\\beta_{0}|beta0 populationintercept
β₁|population regression slope|\\beta_{1}|beta1 populationslope
β̂|estimated beta|\\hat{\\beta}|betahat coefficientestimate
β̂₀|estimated intercept beta|\\hat{\\beta}_{0}|betahat0 beta0hat hatbeta0
β̂₁|estimated slope beta|\\hat{\\beta}_{1}|betahat1 beta1hat hatbeta1
εᵢ|regression error term|\\epsilon_{i}|epsiloni regressionerror disturbance errorterm regressiondisturbance
eᵢ|regression residual|e_{i}|residual ei regressionresidual actualresidual fittedresidual
ε̂ᵢ|estimated regression error|\\hat{\\epsilon}_{i}|epsilonhati
Sₓₓ|centered x sum of squares|S_{xx}|sxx predictorsumsquares xss
Sᵧᵧ|centered y sum of squares|S_{yy}|syy responsesumsquares yss
Sₓᵧ|centered cross products|S_{xy}|crossproducts centeredcrossproducts
SST|total sum of squares|\\mathrm{SST}|sst tss totalss totalsumsquares
SSR|regression sum of squares|\\mathrm{SSR}|ssr explainedss explainedsumsquares explainedsumofsquares modelsumsquares
SSE|error sum of squares|\\mathrm{SSE}|sse rss residualss residualsumsquares residualsumofsquares sumofsquarederrors
MSR|mean square regression|\\mathrm{MSR}|msr regressionmeansquare explainedmeansquare
MSE|mean square error|\\mathrm{MSE}|mse residualmeansquare meansquareresidual errormeansquare
R²|coefficient of determination|R^{2}|rsquared r2 determination goodnessoffit coefficientdetermination
R̄²|adjusted coefficient of determination|\\bar{R}^{2}|adjustedrsquared adjustedr2
SEE|standard error of estimate|\\mathrm{SEE}|see residualstdev regressionstandarderror residualstandarderror standarderrorofregression
SE(b₀)|standard error of intercept|\\operatorname{SE}(b_{0})|seb0 interceptse interceptstandarderror
SE(b₁)|standard error of slope|\\operatorname{SE}(b_{1})|seb1 slopese slopestandarderror
t_b₁|slope t statistic|t_{b_{1}}|tb1 slopetest slopetstat tstatisticforslope regressionslopetest
X_f|forecast independent variable|X_{f}|xf forecastx forecastpredictor forecastxvalue forecastxnotation
ŷ_f|predicted response forecast|\\hat{y}_{f}|yhatf predictedresponse forecastvalue forecasty forecastprediction forecast
PI|prediction interval|\\mathrm{PI}|piinterval predictioninterval forecastinterval predictionband
s_f|forecast standard error|s_{f}|sf forecastse predictionstandarderror standarderrorofforecast
ANOVA|analysis of variance|\\mathrm{ANOVA}|anova
OLS|ordinary least squares|\\mathrm{OLS}|ols leastsquares olsregression leastsquaresestimator
Xᵀ|matrix transpose|X^{\\mathsf{T}}|transpose xt
X⁻¹|matrix inverse|X^{-1}|matrixinverse xinverse
β⃗|coefficient vector|\\boldsymbol{\\beta}|betavector boldbeta regressioncoefficientvector
b̂₀|intercept estimate with hat|\\hat{b}_{0}|bhat0 hatb0 cfainterceptestimate
b̂₁|slope estimate with hat|\\hat{b}_{1}|bhat1 hatb1 cfaslopeestimate
Ŷ|predicted uppercase dependent variable|\\hat{Y}|uppercaseyhat capitalyhat yhatcapital yhatuppercase
n−2|regression degrees of freedom|n-2|dfregression residualdf errordf regressiondenominatordf
sₑ|residual standard deviation|s_{e}|residualsd residualstandarddeviation residualstandarderrornotation
σ_ε²|error variance|\\sigma_{\\epsilon}^{2}|errorvariance sigmaepsilon2 sigmaepsilonsquared
Yᵢ = β₀ + β₁Xᵢ + εᵢ|simple linear regression model|Y_{i}=\\beta_{0}+\\beta_{1}X_{i}+\\epsilon_{i}|regressionmodel populationregression populationmodel linearregression regression
ŷᵢ = b₀ + b₁Xᵢ|fitted regression equation|\\hat{y}_{i}=b_{0}+b_{1}X_{i}|regressionequation fittedline estimatedregression fittedregression regressionequationformula
eᵢ = Yᵢ − ŷᵢ|residual calculation|e_{i}=Y_{i}-\\hat{y}_{i}|residualformula residualcalculation actualminusfitted
s_b₀|intercept standard error subscript notation|s_{b_{0}}|sb0 interceptstderrnotation
s_b₁|slope standard error subscript notation|s_{b_{1}}|sb1 slopestderrnotation
t_b₀|intercept t statistic|t_{b_{0}}|tb0 intercepttest tintercept
F(1,n−2)|simple regression F distribution|F_{1,n-2}|regressionfdistribution anovafdistribution regressionfdf
SST = SSR + SSE|ANOVA sum of squares identity|\\mathrm{SST}=\\mathrm{SSR}+\\mathrm{SSE}|sstidentity anovaidentity sumsquaresdecomposition
F = MSR/MSE|regression F ratio|F=\\frac{\\mathrm{MSR}}{\\mathrm{MSE}}|regressionfratio anovafratio fstatformula
R² = SSR/SST|regression R squared identity|R^{2}=\\frac{\\mathrm{SSR}}{\\mathrm{SST}}|r2formula rsquaredformula determinationformula
SEE = √(SSE/(n−2))|standard error of estimate formula|\\mathrm{SEE}=\\sqrt{\\frac{\\mathrm{SSE}}{n-2}}|seeformula regressionstandarderrorformula
ŷ_f = b₀ + b₁X_f|regression forecast equation|\\hat{y}_{f}=b_{0}+b_{1}X_{f}|forecastformula predictresponse forecastresponseformula
ŷ_f ± t_crit·s_f|regression prediction interval formula|\\hat{y}_{f}\\pm t_{\\mathrm{crit}}s_{f}|forecastintervalformula predictionintervalformula predictionlimits
bⱼ ± t_crit·SE(bⱼ)|regression coefficient confidence interval|b_{j}\\pm t_{\\mathrm{crit}}\\operatorname{SE}(b_{j})|coefficientinterval regressioncoefficientci slopeconfidenceinterval interceptconfidenceinterval
ln Yᵢ = β₀ + β₁Xᵢ + εᵢ|log-linear regression model|\\ln Y_{i}=\\beta_{0}+\\beta_{1}X_{i}+\\epsilon_{i}|loglinear semilogresponse logdependentvariable loglin
Yᵢ = β₀ + β₁ ln Xᵢ + εᵢ|linear-log regression model|Y_{i}=\\beta_{0}+\\beta_{1}\\ln X_{i}+\\epsilon_{i}|linearlog semilogpredictor logindependentvariable linlog
ln Yᵢ = β₀ + β₁ ln Xᵢ + εᵢ|log-log regression model|\\ln Y_{i}=\\beta_{0}+\\beta_{1}\\ln X_{i}+\\epsilon_{i}|loglog doublelog elasticitymodel
E(εᵢ∣Xᵢ) = 0|regression zero conditional error mean|\\mathbb{E}(\\epsilon_{i}\\mid X_{i})=0|zeroconditionalmean regressionzeromean exogeneity
Var(εᵢ∣Xᵢ) = σ_ε²|constant conditional error variance|\\operatorname{Var}(\\epsilon_{i}\\mid X_{i})=\\sigma_{\\epsilon}^{2}|homoskedasticity homoscedasticity constantvariance homoskedasticity
Cov(εᵢ,εⱼ) = 0, i ≠ j|uncorrelated regression errors|\\operatorname{Cov}(\\epsilon_{i},\\epsilon_{j})=0,\\quad i\\ne j|uncorrelatederrors noautocorrelation serialuncorrelated regressionerrorcovariance
εᵢ ∼ N(0,σ_ε²)|normal regression error distribution|\\epsilon_{i}\\sim\\mathcal{N}(0,\\sigma_{\\epsilon}^{2})|normalerrors regressionnormality normalresiduals
Rᵢ = αᵢ + βᵢRₘ + εᵢ|market model regression|R_{i}=\\alpha_{i}+\\beta_{i}R_{m}+\\epsilon_{i}|marketmodel singleindexmodel marketregression
Rᵢ − R_f = αᵢ + βᵢ(Rₘ − R_f) + εᵢ|excess-return market regression|R_{i}-R_{f}=\\alpha_{i}+\\beta_{i}(R_{m}-R_{f})+\\epsilon_{i}|capmregression jensenregression excessreturnmodel
X̄|uppercase x bar|\\bar{X}|capitalxbar uppercasexbar meanpredictor
Ȳ|uppercase y bar|\\bar{Y}|capitalybar uppercaseybar meanresponse
Ŷᵢ|uppercase fitted observation|\\hat{Y}_{i}|capitalyhati uppercaseyhati fittedyi
Ŷ_f|uppercase response forecast|\\hat{Y}_{f}|capitalyhatf uppercaseyhatf cfaforecasty
eᵢ²|squared regression residual|e_{i}^{2}|eisquared squaredresidual esquaredi
∑ᵢ₌₁ⁿ|regression bounded summation|\\sum_{i=1}^{n}|sumifrom1ton summationlimits boundedsum
σ_X,Y|CFA covariance X Y|\\sigma_{X,Y}|sigmaxcomma sigmaxycomma cfacovariance
σ_X²|CFA variance of X|\\sigma_{X}^{2}|sigmaxsquared predictorvariance cfavariancex
s_X²|sample predictor variance|s_{X}^{2}|sxsquared sx2 samplevariancex
sₑ²|residual variance estimate|s_{e}^{2}|sesquared se2 residualvariance estimatederrorvariance
s_f²|forecast error variance|s_{f}^{2}|sfsquared sf2 predictionerrorvariance forecastvariance
s_b̂₀|CFA intercept standard error|s_{\\hat{b}_{0}}|sbhat0 interceptstderrhat
s_b̂₁|CFA slope standard error|s_{\\hat{b}_{1}}|sbhat1 slopestderrhat
B₀|hypothesized intercept value|B_{0}|capitalb0 hypothesizedintercept nullintercept
B₁|hypothesized slope value|B_{1}|capitalb1 hypothesizedslope nullslope
ϵ|lunate epsilon|\\epsilon|epsilonvariant lunateepsilon variantepsilon
ϵᵢ|CFA epsilon error term|\\epsilon_{i}|lunatesubiepsilon cfaepsilonerror
ϵᵢ²|squared regression error term|\\epsilon_{i}^{2}|epsiloni2 squarederror epsilonsquaredi
k|number of predictors|k|predictorcount regressork explanatoryvariablecount
n−k−1|general regression residual degrees of freedom|n-k-1|dfregressiongeneral generalresidualdf
r²|squared sample correlation|r^{2}|pearsonrsquared correlationrsquared lowercasersquared
t|regression t statistic variable|t|regressiontvariable slopetvariable
F|regression F statistic variable|F|regressionfvariable anovafvariable
t_crit,α/2|two-sided regression t critical notation|t_{\\mathrm{crit},\\alpha/2}|regressioncriticaltalphaover2 tcriticalalphaover2
ln|natural log operator|\\ln|lnoperator naturallogoperator bareln
ΔŶ|forecast log response change|\\Delta\\hat{Y}|deltayhat logresponsechange
e^(ΔŶ)−1|log response percentage change|e^{\\Delta\\hat{Y}}-1|logresponsepercentchange exponentialchange backtransformchange
I(A)|CFA dummy indicator function|I(A)|dummyindicator indicatoria eventindicatoria
X_f,i|indexed forecast predictor|X_{f,i}|xfi indexedpredictorforecast
r_i,t|asset return at time t|r_{i,t}|rit assetreturnattime assetreturnindexed
r_m,t|market return at time t|r_{m,t}|rmt marketreturnattime marketreturnindexed
r_f,t|risk free rate at time t|r_{f,t}|rft riskfreerateattime riskfreeindexed
Z_i,t|asset excess return at time t|Z_{i,t}|zit assetexcessreturnindexed
Z_m,t|market excess return at time t|Z_{m,t}|zmt marketexcessreturnindexed
E[r_i,t]|expected asset return at time t|\\mathbb{E}[r_{i,t}]|erit expectedassetreturnattime
E[r_m,t]|expected market return at time t|\\mathbb{E}[r_{m,t}]|ermt expectedmarketreturnattime
𝛃̂|estimated coefficient vector|\\hat{\\boldsymbol{\\beta}}|betahatvector coefficientestimatevector
𝐲|response vector|\\mathbf{y}|yvector responsecolumnvector
𝐲̂|fitted response vector|\\hat{\\mathbf{y}}|yhatvector fittedvector
𝛜|regression error vector|\\boldsymbol{\\epsilon}|epsilonvector disturbancevector
(XᵀX)⁻¹|inverse regression crossproduct matrix|(\\mathbf{X}^{\\mathsf{T}}\\mathbf{X})^{-1}|inversextx xtxinverse
ₙ|subscript n|_{n}|subscriptn
ₜ|subscript t|_{t}|subscriptt
ₖ|subscript k|_{k}|subscriptk
ₑ|subscript e|_{e}|subscripte
ₓ|subscript x|_{x}|subscriptx
ᵧ|subscript y|_{y}|subscripty
ₘ|subscript m|_{m}|subscriptm
⁻¹|inverse superscript|^{-1}|powernegativeone inversesuperscript
_{f}|subscript f|_{f}|subscriptf
_{i,t}|time indexed subscript|_{i,t}|subscriptit timeindexedsubscript
−|minus sign|-|minus subtraction negativesign
=|mathematical equality sign|=|equals equality
ϵ₁|first regression error|\\epsilon_{1}|epsilon1 firsterror
ϵ₂|second regression error|\\epsilon_{2}|epsilon2 seconderror
ϵ₃|third regression error|\\epsilon_{3}|epsilon3 thirderror
ϵₙ|last regression error|\\epsilon_{n}|epsilonn lasterror
b̂₀ = Ȳ − b̂₁X̄|CFA regression intercept equation|\\hat{b}_{0}=\\bar{Y}-\\hat{b}_{1}\\bar{X}|cfainterceptformula olsinterceptformula
b̂₁ = σ_X,Y/σ_X²|CFA regression slope equation|\\hat{b}_{1}=\\frac{\\sigma_{X,Y}}{\\sigma_{X}^{2}}|cfaslopeformula olsslopeformula
Ŷᵢ = b̂₀ + b̂₁Xᵢ|CFA fitted regression equation|\\hat{Y}_{i}=\\hat{b}_{0}+\\hat{b}_{1}X_{i}|cfafittedline cfafittedregression
Ŷ_f = b̂₀ + b̂₁X_f|CFA forecast regression equation|\\hat{Y}_{f}=\\hat{b}_{0}+\\hat{b}_{1}X_{f}|cfaforecastformula
∑eᵢ = 0|OLS residual sum zero|\\sum_{i=1}^{n}e_i=0|residualsumzero
H₀: b₁ = 0|regression slope null hypothesis|H_0:b_1=0|slopenullhypothesis
Hₐ: b₁ ≠ 0|regression slope alternative hypothesis|H_a:b_1\\ne0|slopealternativehypothesis
F = t²|simple regression F t identity|F=t^2|ftsquared ftidentity
r² = R²|simple regression correlation squared identity|r^2=R^2|correlationsquaredidentity
s_e = √MSE|CFA standard error of estimate identity|s_e=\\sqrt{\\mathrm{MSE}}|cfaseeformula
E[r_i,t] = r_f,t + βᵢ(E[r_m,t]−r_f,t)|CAPM expected return equation|\\mathbb{E}[r_{i,t}]=r_{f,t}+\\beta_i(\\mathbb{E}[r_{m,t}]-r_{f,t})|capmreturnformula capmexpectation
E[r_i,t]−r_f,t = βᵢ(E[r_m,t]−r_f,t)|CAPM excess expected return equation|\\mathbb{E}[r_{i,t}]-r_{f,t}=\\beta_i(\\mathbb{E}[r_{m,t}]-r_{f,t})|capmexcessformula capmexcessexpectedreturn
Z_i,t = b₀ + b₁Z_m,t + εᵢ|CFA empirical excess return regression|Z_{i,t}=b_0+b_1Z_{m,t}+\\epsilon_i|cfaempiricalcapm empiricalexcessreturnmodel
𝛃̂ = (XᵀX)⁻¹Xᵀ𝐲|matrix OLS coefficient estimator|\\hat{\\boldsymbol{\\beta}}=(\\mathbf{X}^{\\mathsf{T}}\\mathbf{X})^{-1}\\mathbf{X}^{\\mathsf{T}}\\mathbf{y}|matrixols normalequation matrixolsestimator
H_A|uppercase alternative hypothesis|H_{A}|capitalha uppercaseha cfaalternativehypothesis
ᵀ|transpose superscript|^{\\mathsf{T}}|superscriptt transposepower`,
  'Returns and TVM': `
PV|present value|\\mathrm{PV}|pv presentvalue
FV|future value|\\mathrm{FV}|fv futurevalue
PMT|periodic payment|\\mathrm{PMT}|pmt annuity cashpayment
CFₜ|cash flow at time t|CF_{t}|cft cashflow
r|periodic interest rate|r|interestrate discountrate
m|compounding periods per year|m|compoundingfrequency
EAR|effective annual rate|\\mathrm{EAR}|ear effectiverate
APR|annual percentage rate|\\mathrm{APR}|apr nominalrate
N|number of periods|N|numberofperiods periods
DFₜ|discount factor|DF_{t}|dft discountfactor
NPV|net present value|\\mathrm{NPV}|npv
IRR|internal rate of return|\\mathrm{IRR}|irr moneyweightedreturn
HPR|holding period return|\\mathrm{HPR}|hpr
TWR|time weighted return|\\mathrm{TWR}|twr timeweighted
MWR|money weighted return|\\mathrm{MWR}|mwr dollarweighted
Rₜ|period return|R_{t}|rt periodreturn
Rₐ|annualized return|R_{A}|annualizedreturn
R_G|geometric return|R_{G}|geometricreturn
R̄|arithmetic average return|\\bar{R}|arithmeticreturn rbar
r_cc|continuously compounded return|r_{\\mathrm{cc}}|rcc continuousreturn logreturn
R_nom|nominal return|R_{\\mathrm{nom}}|nominalreturn
R_real|real return|R_{\\mathrm{real}}|realreturn
π|inflation rate|\\pi|inflationrate inflation
P₀|initial price|P_{0}|pstart price0
Pₜ|ending price|P_{t}|pt priceend
Dₜ|dividend at time t|D_{t}|dividend dt
Sₜ|spot rate t|S_{t}|spotrate spot
f_(t,T)|implied forward rate|f_{t,T}|forwardrate impliedforward
F₀|forward price|F_{0}|forwardprice
g|growth rate|g|growthrate
Rₑ|required return on equity|R_{e}|re requiredreturn costofequity
R_gross|gross return|R_{\\mathrm{gross}}|grossreturn
R_net|net return|R_{\\mathrm{net}}|netreturn
R_AT|after tax return|R_{\\mathrm{AT}}|aftertaxreturn
R_excess|excess return|R_{\\mathrm{excess}}|excessreturn
R_Lvg|leveraged return|R_{\\mathrm{Lvg}}|leveragedreturn leverage
τ_tax|tax rate|\\tau_{\\mathrm{tax}}|taxrate
V₀|initial investment value|V_{0}|value0 initialinvestment
Vₜ|investment value at time t|V_{t}|valuet investmentvalue
I₀|base index value|I_{0}|indexbase
Iₜ|index level at time t|I_{t}|indexlevel indext
D_idx|index divisor|D_{\\mathrm{idx}}|indexdivisor divisor
Qᵢ|index security quantity|Q_{i}|qi indexshares
Pᵢ|security price|P_{i}|securityprice indexprice
Mᵢ|security market capitalization|M_{i}|marketcapitalization
FFᵢ|free float factor|FF_{i}|freefloat floatadjustment
R_idx|index return|R_{\\mathrm{idx}}|indexreturn
PR|price return|\\mathrm{PR}|pricereturn
TR_idx|total return index|\\mathrm{TR}_{\\mathrm{idx}}|totalreturnindex
R_active|active return|R_{\\mathrm{active}}|activereturn
D₀|current dividend|D_{0}|d0div currentdividend
D₁|next dividend|D_{1}|d1div nextdividend
Vₙ|terminal value|V_{n}|terminalvalue
C|coupon payment|C|coupon bondcoupon
FV_b|bond principal|\\mathrm{FV}_{b}|bondprincipal facevalue parvalue
YTM|yield to maturity|\\mathrm{YTM}|ytm yield
r_p|periodic discount rate|r_{p}|periodicrate
S₀|current spot price|S_{0}|s0 spotprice
R_lev|return on levered equity|R_{\\mathrm{lev}}|returnonleveredequity
D/E|debt to equity|\\mathrm{D/E}|debttoequity gearing
Cᵤ|up state option value|C_{u}|cu optionup
C_d|down state option value|C_{d}|cd optiondown
Sᵤ|up state underlying price|S_{u}|su stockup
S_d|down state underlying price|S_{d}|sd stockdown
q*|risk neutral probability|q^{*}|riskneutral probabilityq
u|binomial up factor|u|upfactor binomialup
d|binomial down factor|d|downfactor binomialdown
Δ_option|option delta|\\Delta_{\\mathrm{option}}|optiondelta hedgeratio
zₘ|zero rate at maturity m|z_{m}|zm zeroratem
zₙ|zero rate at maturity n|z_{n}|zn zeroraten
f_(m,n)|forward rate between maturities|f_{m,n}|fmn forwardratemn
S_(d/f)|domestic per foreign spot quote|S_{d/f}|sdf fxspot exchangerate
F_(d/f)|domestic per foreign forward quote|F_{d/f}|fdf fxforward
r_d|domestic interest rate|r_{d}|rd domesticrate
r_f|foreign interest rate|r_{f}|foreignrate rf
P/L|profit or loss|\\mathrm{P/L}|profitloss pnl
fᵢ|free float fraction|f_{i}|fi freefloatfraction
σ√t|volatility scaled by time|\\sigma\\sqrt{t}|volatilityscaling`,
  'Portfolio and risk': `
Rₚ|portfolio return|R_{p}|rp portfolioreturn
E(Rₚ)|expected portfolio return|\\mathbb{E}(R_{p})|erport expectedportfolio
R_f|risk free rate|R_{f}|rf riskfree
Rₘ|market return|R_{m}|rm marketreturn
E(Rₘ)|expected market return|\\mathbb{E}(R_{m})|erm expectedmarket
Rᵢ|individual asset return|R_{i}|assetreturn individualreturn
R_b|benchmark return|R_{b}|benchmarkreturn benchmark
σₚ|portfolio standard deviation|\\sigma_{p}|sigmap portfoliorisk
σₚ²|portfolio variance|\\sigma_{p}^{2}|portfolio varianceport
σₘ|market standard deviation|\\sigma_{m}|sigmam marketrisk
σᵢ|asset standard deviation|\\sigma_{i}|sigmai assetstdev
σᵢ²|asset variance|\\sigma_{i}^{2}|sigmai2 assetvariance
σᵢⱼ|asset covariance|\\sigma_{ij}|sigmaij assetcovariance covij
ρᵢⱼ|asset correlation|\\rho_{ij}|rhoij assetcorrelation
Σ|covariance matrix|\\boldsymbol{\\Sigma}|covariancematrix
wₚ|portfolio weight|w_{p}|wp portfolioweight
w_A|asset A weight|w_{A}|wa assetaweight
w_B|asset B weight|w_{B}|wb assetbweight
w⃗|weight vector|\\boldsymbol{w}|weightvector
w_MVP|minimum variance portfolio weight|w_{\\mathrm{MVP}}|mvp minimumvariance
MVP|minimum variance portfolio|\\mathrm{MVP}|minimumvarianceportfolio
CAL|capital allocation line|\\mathrm{CAL}|cal capitalallocationline
CML|capital market line|\\mathrm{CML}|cml capitalmarketline
SML|security market line|\\mathrm{SML}|sml securitymarketline
CAPM|capital asset pricing model|\\mathrm{CAPM}|capm
βᵢ|asset market beta|\\beta_{i}|betai assetbeta marketmodelbeta capmbeta
βₚ|portfolio beta|\\beta_{p}|betap portfoliobeta
αₚ|portfolio alpha|\\alpha_{p}|alphap jensenalpha
SR|Sharpe ratio|\\mathrm{SR}|sharperatio sharpe
SF|safety first ratio|\\mathrm{SF}|safetyfirst roy
R_L|minimum acceptable return|R_{L}|mar minimumreturn
TE|tracking error|\\mathrm{TE}|trackingerror
IR|information ratio|\\mathrm{IR}|informationratio
TR|Treynor ratio|\\mathrm{TR}|treynor
VaR|value at risk|\\mathrm{VaR}|varrisk valueatrisk
ES|expected shortfall|\\mathrm{ES}|expectedshortfall cvar
A|risk aversion coefficient|A|riskaversion
Uₚ|portfolio utility|U_{p}|portfolioutility utility
y|risky portfolio allocation|y|riskyallocation allocation
1−y|risk free allocation|1-y|riskfreeallocation
E(Rᵢ)|expected asset return|\\mathbb{E}(R_{i})|expectedassetreturn
RPₘ|market risk premium|RP_{m}|riskpremium marketriskpremium
w_rf|risk free asset weight|w_{\\mathrm{rf}}|riskfreeweight
V(Rₚ)|portfolio variance operator|\\operatorname{Var}(R_{p})|varportfolio
σ_R|return volatility|\\sigma_{R}|returnvolatility
CVaR|conditional value at risk|\\mathrm{CVaR}|conditionalvar
r|Pearson r|r|correlationr regressionr pairwisecorrelation`,
  'Simulation and data': `
B|number of bootstrap replicates|B|replicates bootstrapcount
M|number of simulations|M|simulations montecarlo
x̄*|bootstrap sample mean|\\bar{x}^{*}|bootstrapmean
RNG|random number generator|\\mathrm{RNG}|rng randomdraw
U(0,1)|uniform random draw|\\operatorname{U}(0,1)|uniformdraw
xₜ|time series observation|x_{t}|xt time-series
Δx|change in variable|\\Delta x|deltax firstdifference
Δ ln x|log difference|\\Delta\\ln x|logdifference
X|data matrix|\\mathbf{X}|datamatrix designmatrix regressormatrix
D|dataset|\\mathcal{D}|dataset
I|identity matrix|\\mathbf{I}|identitymatrix
⋯|horizontal ellipsis|\\cdots|cdots ellipsis
⋮|vertical ellipsis|\\vdots|vdots
₀|subscript zero|_{0}|subscript0
₃|subscript three|_{3}|subscript3
₄|subscript four|_{4}|subscript4
ᵢ|subscript i|_{i}|subscripti
ⱼ|subscript j|_{j}|subscriptj
Δt|simulation time step|\\Delta t|deltat timestep
Wₜ|Wiener process|W_{t}|wt brownian
dWₜ|Brownian increment|dW_{t}|dwt wienerincrement
dSₜ|asset price increment|dS_{t}|dst priceincrement
μΔt|mean scaled by time|\\mu\\Delta t|meandrift timescale
σ√Δt|volatility of time step|\\sigma\\sqrt{\\Delta t}|diffusion
Zᵢ|standard normal random draw|Z_{i}|zi standardnormalsimulation
GBM|geometric Brownian motion|\\mathrm{GBM}|gbm brownianmotion`
};

function parseBuiltins() {
  const out = [];
  for (const [category, block] of Object.entries(RAW)) {
    for (const line of block.trim().split('\n')) {
      // the absolute value row starts with a pipe, so strip it first
      const [symbol, name, latex, keywords] = line.replace(/^\|/, '').split('|');
      out.push({ symbol: symbol === '𝑥' ? '|x|' : symbol, name, latex, keywords: keywords || '', category });
    }
  }
  return out;
}
const BUILTINS = parseBuiltins();
const QUANT_CATEGORIES = new Set(['Statistics', 'Hypothesis tests', 'Distributions', 'Regression', 'Returns and TVM', 'Portfolio and risk', 'Simulation and data']);

const DEFAULTS = {
  trigger: '/',
  slashEnabled: true,
  mergeEnabled: true,
  symbolsFirst: true,
  maxResults: 8,
  latexInMath: true,
  registerCommands: false,
  popupArrow: true,
  custom: [],
  recent: []
};

// Cache normalized lookup fields for built-in and custom entry objects.
const searchIndex = new WeakMap();
function normalizeSearch(value) {
  return String(value || '').normalize('NFKC').toLowerCase().replace(/\\/g, '')
    .replace(/[^\p{L}\p{N}\p{M}]+/gu, ' ').trim();
}
const compact = value => value.replace(/\s+/g, '');
function indexed(item) {
  let entry = searchIndex.get(item);
  const signature = [item.name, item.keywords, item.latex, item.symbol].join('\u0000');
  if (!entry || entry.signature !== signature) {
    const name = normalizeSearch(item.name);
    const aliases = (item.keywords || '').split(/\s+/).filter(Boolean).map(normalizeSearch).filter(Boolean);
    const latex = normalizeSearch(item.latex);
    entry = { signature, name, nameCompact: compact(name), aliases, latex,
      latexCompact: compact(latex), tokens: [...name.split(' '), ...aliases, ...latex.split(' ')].filter(Boolean) };
    searchIndex.set(item, entry);
  }
  return entry;
}
function score(item, query, fuzzy, prepared) {
  const raw = prepared ? prepared.raw : query.trim();
  if (!raw) return 1;
  const q = prepared ? prepared.q : normalizeSearch(raw), c = prepared ? prepared.c : compact(q);
  const i = indexed(item);
  if (q && i.name === q) return 130;
  // Keep the legacy /ln shortcut (ln(x)); /lnoperator inserts just the operator.
  if (raw.toLowerCase() === 'ln' && item.name === 'natural logarithm') return 126;
  if (item.symbol.normalize('NFC') === raw.normalize('NFC')) return 125;
  if (!q) return 0;
  if (i.latex && i.latex === q) return 120;
  if (i.nameCompact === c) return 115;
  const exactAlias = i.aliases.some(word => compact(word) === c);
  if (exactAlias && QUANT_CATEGORIES.has(item.category)) return 108;
  if (i.name.startsWith(q) || i.nameCompact.startsWith(c)) return 100;
  if (exactAlias) return 94;
  if (i.latexCompact && i.latexCompact === c) return 92;
  if (i.aliases.some(word => compact(word).startsWith(c))) return 88;
  if (i.latex.startsWith(q) || i.latexCompact.startsWith(c)) return 82;
  const words = q.split(' ');
  if (words.length > 1 && words.every(word => i.tokens.some(token => token.startsWith(word)))) return 76;
  if (c.length >= 3 && (i.name.includes(q) || i.nameCompact.includes(c))) return 60;
  if (fuzzy && c.length >= 4 && fuzzy(item.name.toLowerCase())) return 10;
  return 0;
}

// True when the cursor sits inside $...$ or a $$ block
function inMath(textBefore) {
  const t = textBefore
    .replace(/```[\s\S]*?(```|$)/g, '')
    .replace(/`[^`\n]*`/g, '')
    .replace(/\\\$/g, '');
  const blocks = t.split('$$');
  if (blocks.length % 2 === 0) return true;
  const line = blocks[blocks.length - 1].split('\n').pop();
  return (line.split('$').length - 1) % 2 === 1;
}

const COMPARISONS = new Map([['<', '≤'], ['<=', '≤'], ['≤', '≤'], ['>', '≥'], ['>=', '≥'], ['≥', '≥']]);

const ROOT_ALIASES = new Set(['sqrt', 'root', '√']);

function matchTrigger(before, trigger) {
  if (!trigger) return null;
  const startCh = before.lastIndexOf(trigger);
  if (startCh < 0 || (startCh > 0 && !/[\s$]/.test(before[startCh - 1]))) return null;
  const query = before.slice(startCh + trigger.length);
  if (query.length > 80 || query.includes('\n')) return null;
  // A leading LaTeX backslash is optional in the search, not an additional
  // trigger. Only recognized literal glyphs and word queries are accepted.
  const word = /^(?:\\?[\p{L}\p{N}\p{M}][\p{L}\p{N}\p{M} _-]{0,79}|\\)?$/u;
  const literal = COMPARISONS.has(query) || ROOT_ALIASES.has(query.toLowerCase()) ||
    BUILTINS.some(item => item.symbol.normalize('NFC') === query.normalize('NFC'));
  if (!word.test(query) && !literal) return null;
  return { query, startCh };
}

// ---------- Equation blocks ----------

const QUOTE = /^\s*(?:>\s*)*/;
const LIST = /^(?:[-*+]|\d+[.)])\s+(?:\[.\]\s+)?/;
const HEADING = /^#{1,6}\s+/;

// first: what stays before the opening $$, rest: what every following line needs
function parsePrefix(line) {
  const quote = line.match(QUOTE)[0];
  let after = line.slice(quote.length);
  const list = after.match(LIST);
  if (list) return { first: quote + list[0], rest: quote + ' '.repeat(list[0].length), body: after.slice(list[0].length) };
  after = after.replace(HEADING, '');
  return { first: quote, rest: quote, body: after };
}

function toLatex(text, symbols) {
  let t = text.trim().replace(/Ŷ/g, 'Y\u0302');
  const wrapped = t.match(/^\$([^$]+)\$$/);
  if (wrapped) t = wrapped[1].trim();
  const map = new Map();
  for (const i of symbols) {
    if (i.latex && !i.latex.includes('{}') && Array.from(i.symbol).length === 1 && i.symbol.charCodeAt(0) > 127 && !map.has(i.symbol)) map.set(i.symbol, i.latex);
  }
  // % starts a comment in LaTeX and a lone $ would break the block
  t = t.replace(/(?<!\\)([%$])/g, '\\$1');
  // Marked Latin and Greek letters have no single-codepoint representation in many fonts.
  t = t.replace(/([A-Za-zα-ωΑ-Ω])\u0304/g, (_, variable) => '\\bar{' + variable + '}');
  t = t.replace(/([A-Za-zα-ωΑ-Ω])\u0302/g, (_, variable) => '\\hat{' + variable + '}');
  const chars = Array.from(t);
  return chars.map((c, n) => {
    const latex = map.get(c);
    if (!latex) return c;
    return latex + (/[A-Za-z]$/.test(latex) && /[A-Za-z0-9]/.test(chars[n + 1] || '') ? ' ' : '');
  }).join('');
}

function buildBlock(sources, prefix, symbols) {
  let body = sources.map(l => toLatex(l, symbols)).filter(Boolean);
  let cursorLine = 0;
  if (body.length > 1) {
    body = body.map((l, n) => l.replace('=', '&=') + (n < body.length - 1 ? ' \\\\' : ''));
    cursorLine = body.length;
    body = ['\\begin{aligned}', ...body, '\\end{aligned}'];
  }
  if (!body.length) body = [''];
  const lines = [prefix.first + '$$', ...body.map(l => prefix.rest + l), prefix.rest + '$$'];
  return { lines, cursor: { line: cursorLine + 1, ch: prefix.rest.length + body[cursorLine].length } };
}

function inCode(textBefore) {
  const fences = textBefore.match(/^\s*(?:>\s*)*(```|~~~)/gm);
  return !!fences && fences.length % 2 === 1;
}

function paragraphRange(editor, line) {
  const plain = n => {
    const l = editor.getLine(n);
    const after = l.slice(l.match(QUOTE)[0].length);
    return after.trim() !== '' && !LIST.test(after) && !HEADING.test(after) && !/^(\||```|~~~|\$\$|---)/.test(after);
  };
  const depth = n => editor.getLine(n).match(QUOTE)[0].replace(/\s/g, '').length;
  let a = line, b = line;
  if (plain(line)) {
    while (a > 0 && plain(a - 1) && depth(a - 1) === depth(line) && !inMath(editor.getRange({ line: 0, ch: 0 }, { line: a, ch: 0 }))) a--;
    while (b < editor.lineCount() - 1 && plain(b + 1) && depth(b + 1) === depth(line)) b++;
  }
  return [a, b];
}

// Returns the $$ block surrounding the offset, or null
function findEquation(text, pos) {
  const lines = text.split('\n');
  let offset = 0, fence = false, open = null;
  for (const line of lines) {
    const quote = line.match(QUOTE)[0];
    const list = line.slice(quote.length).match(LIST);
    const start = quote.length + (list ? list[0].length : 0);
    const after = line.slice(start);
    const trimmed = after.trimEnd();
    if (!open) {
      if (/^(```|~~~)/.test(after)) fence = !fence;
      else if (!fence && after.startsWith('$$')) {
        const from = offset + start;
        const rest = quote + ' '.repeat(start - quote.length);
        if (trimmed.length >= 4 && trimmed.endsWith('$$')) {
          const to = from + trimmed.length;
          if (pos >= from && pos <= to) return { from, to, rest, body: trimmed.slice(2, -2).trim() };
        } else open = { from, rest, parts: [after.slice(2)] };
      }
    } else {
      const inner = line.startsWith(open.rest) ? line.slice(open.rest.length) : line.slice(quote.length);
      const end = inner.trimEnd();
      if (end.endsWith('$$')) {
        const to = offset + line.trimEnd().length;
        open.parts.push(end.slice(0, -2));
        if (pos >= open.from && pos <= to) {
          return { from: open.from, to, rest: open.rest, body: open.parts.join('\n').replace(/^\s*\n|\n\s*$/g, '').trim() };
        }
        open = null;
      } else open.parts.push(inner);
    }
    offset += line.length + 1;
  }
  return null;
}

function formatEquation(body, rest) {
  // Blank lines would split the block
  const lines = body.split('\n').filter(l => l.trim() !== '');
  return ['$$', ...(lines.length ? lines : ['']).map(l => rest + l), rest + '$$'].join('\n');
}

const SNIPPETS = [
  ['a/b', '\\frac{¦}{}'], ['√', '\\sqrt{¦}'], ['xⁿ', '^{¦}'], ['xₙ', '_{¦}'],
  ['∑', '\\sum_{¦}^{}'], ['∫', '\\int_{¦}^{}'], ['lim', '\\lim_{¦ \\to }'], ['( )', '\\left( ¦ \\right)'],
  ['matrix', '\\begin{bmatrix} ¦ &  \\\\  &  \\end{bmatrix}'], ['aligned', '\\begin{aligned}\n¦ &= \n\\end{aligned}'],
  ['≈', '\\approx '], ['∴', '\\therefore '], ['Δ', '\\Delta ']
];

class EquationModal extends Modal {
  // target: { text(), replace(from, to, insert) }
  constructor(plugin, target, block) {
    super(plugin.app);
    this.target = target;
    this.block = block;
    this.original = target.text().slice(block.from, block.to);
  }

  onOpen() {
    this.modalEl.addClass('msym-modal');
    this.titleEl.setText('Equation editor');
    const el = this.contentEl;
    const bar = el.createDiv({ cls: 'msym-tabs' });
    this.input = el.createEl('textarea', { cls: 'msym-eq-input', attr: { rows: '6', placeholder: 'Type LaTeX, for example E = mc^2' } });
    this.input.value = this.block.body;
    this.preview = el.createDiv({ cls: 'msym-eq-preview' });
    for (const [label, snippet] of SNIPPETS) {
      const b = bar.createEl('button', { text: label });
      b.onclick = () => this.addSnippet(snippet);
    }
    const footer = el.createDiv({ cls: 'msym-footer' });
    footer.createSpan({ cls: 'msym-hint', text: 'Ctrl/Cmd + Enter to save, Esc to cancel' });
    footer.createEl('button', { text: 'Save', cls: 'mod-cta' }).onclick = () => this.save();
    this.input.oninput = () => this.render();
    this.input.onkeydown = e => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); this.save(); }
    };
    this.render();
    this.input.focus();
  }

  addSnippet(snippet) {
    const i = this.input;
    const selected = i.value.slice(i.selectionStart, i.selectionEnd);
    const mark = snippet.indexOf('¦');
    const text = snippet.replace('¦', selected);
    const caret = i.selectionStart + (mark < 0 ? text.length : mark + selected.length);
    i.setRangeText(text, i.selectionStart, i.selectionEnd, 'end');
    i.setSelectionRange(caret, caret);
    i.focus();
    this.render();
  }

  async render() {
    this.preview.empty();
    if (!this.input.value.trim()) return;
    try {
      this.preview.appendChild(renderMath(this.input.value, true));
      await finishRenderMath();
    } catch (e) { this.preview.setText('Preview not available yet'); }
  }

  save() {
    if (this.target.text().slice(this.block.from, this.block.to) !== this.original) {
      new Notice('The note changed while the popup was open. Your LaTeX has been copied.');
      navigator.clipboard.writeText(this.input.value);
    } else {
      this.target.replace(this.block.from, this.block.to, formatEquation(this.input.value, this.block.rest));
    }
    this.close();
  }

  onClose() { this.contentEl.empty(); }
}

function equationArrow(plugin) {
  const create = view => {
    const dom = document.createElement('button');
    dom.className = 'msym-eq-arrow';
    dom.textContent = '↗';
    dom.setAttribute('aria-label', 'Open equation in popup');
    dom.onmousedown = e => e.preventDefault();
    dom.onclick = () => {
      const block = findEquation(view.state.doc.toString(), view.state.selection.main.head);
      if (!block) return;
      new EquationModal(plugin, {
        text: () => view.state.doc.toString(),
        replace: (from, to, insert) => { view.dispatch({ changes: { from, to, insert } }); view.focus(); }
      }, block).open();
    };
    return { dom };
  };
  const compute = state => {
    if (!plugin.settings.popupArrow) return null;
    const block = findEquation(state.doc.toString(), state.selection.main.head);
    return block ? { pos: block.from, above: true, create } : null;
  };
  return StateField.define({
    create: compute,
    update: (value, tr) => (tr.docChanged || tr.selection ? compute(tr.state) : value),
    provide: field => showTooltip.from(field)
  });
}

const EQUATIONS = [
  { equation: 'line', symbol: '∑=', name: 'equation', hint: 'turn this line into an equation' },
  { equation: 'block', symbol: '∑≡', name: 'equation block', hint: 'turn this paragraph into an equation' }
];

function matchEquations(query) {
  const q = query.toLowerCase().replace(/\s+/g, ' ').trim();
  return EQUATIONS.filter(e => e.name.startsWith(q));
}

class SymbolSuggest extends EditorSuggest {
  constructor(plugin) {
    super(plugin.app);
    this.plugin = plugin;
    this.host = null;
  }

  onTrigger(cursor, editor, file) {
    const s = this.plugin.settings;
    this.host = null;
    if (!s.slashEnabled || !s.trigger) return null;
    const m = matchTrigger(editor.getLine(cursor.line).slice(0, cursor.ch), s.trigger);
    if (!m) return null;

    const above = editor.getRange({ line: 0, ch: 0 }, { line: cursor.line, ch: m.startCh });
    this.canEquation = !inMath(above) && !inCode(above);

    // Exact symbol shortcuts own their dropdown, so Enter can't run another slash command.
    if (s.mergeEnabled && !COMPARISONS.has(m.query) && !ROOT_ALIASES.has(m.query.toLowerCase())) this.host = this.findHost(cursor, editor, file);
    // With no host menu and nothing to show, stay out of the way
    if (!this.host && this.plugin.search(m.query).length === 0 && !(this.canEquation && matchEquations(m.query).length)) return null;

    return { start: { line: cursor.line, ch: m.startCh }, end: cursor, query: m.query };
  }

  // Ask other editor suggesters whether they also want to open here
  findHost(cursor, editor, file) {
    for (const other of this.plugin.otherSuggests()) {
      try {
        const info = other.onTrigger(cursor, editor, file);
        if (info) return { suggest: other, context: Object.assign({}, info, { editor, file }) };
      } catch (e) { console.warn('Math Symbols: could not merge with a suggester', e); }
    }
    return null;
  }

  async getSuggestions(context) {
    const s = this.plugin.settings;
    const equations = this.canEquation ? matchEquations(context.query) : [];
    const mine = equations.concat(this.plugin.search(context.query).slice(0, s.maxResults)).map(item => ({ mine: true, item }));
    const host = this.host;
    if (!host) return mine;
    let theirs = [];
    try {
      host.suggest.context = host.context;
      const result = await host.suggest.getSuggestions(host.context);
      theirs = (result || []).map(item => ({ mine: false, item, host }));
    } catch (e) { console.warn('Math Symbols: other menu failed to load', e); }
    // An empty query keeps the other menu on top so your habits do not change
    const first = s.symbolsFirst && context.query.length > 0;
    return first ? mine.concat(theirs) : theirs.concat(mine);
  }

  renderSuggestion(entry, el) {
    if (!entry.mine) {
      entry.host.suggest.context = entry.host.context;
      entry.host.suggest.renderSuggestion(entry.item, el);
      return;
    }
    el.addClass('msym-suggestion');
    if (entry.item.equation) {
      el.createSpan({ cls: 'msym-glyph', text: entry.item.symbol });
      el.createSpan({ cls: 'msym-name', text: entry.item.name });
      el.createSpan({ cls: 'msym-latex', text: entry.item.hint });
      el.createSpan({ cls: 'msym-pop', text: '↗', attr: { 'aria-label': 'Open in popup' } });
      return;
    }
    el.createSpan({ cls: 'msym-glyph', text: entry.item.symbol });
    el.createSpan({ cls: 'msym-name', text: entry.item.name });
    el.createSpan({ cls: 'msym-latex', text: entry.item.latex || '' });
  }

  selectSuggestion(entry, evt) {
    const ctx = this.context;
    if (!ctx) return;
    if (!entry.mine) {
      entry.host.suggest.context = entry.host.context;
      entry.host.suggest.selectSuggestion(entry.item, evt);
    } else if (entry.item.equation) {
      const target = evt && evt.target;
      const popup = !!(target && target.closest && target.closest('.msym-pop'));
      this.plugin.makeEquation(ctx.editor, { mode: entry.item.equation, from: ctx.start, to: ctx.end, popup });
    } else {
      this.plugin.insert(ctx.editor, entry.item, ctx.start, ctx.end);
    }
    this.close();
  }
}

class PickerModal extends Modal {
  constructor(plugin, editor) {
    super(plugin.app);
    this.plugin = plugin;
    this.editor = editor;
    this.category = 'All';
    this.index = 0;
    this.items = [];
  }

  onOpen() {
    this.modalEl.addClass('msym-modal');
    this.titleEl.setText('Math symbols');
    const el = this.contentEl;
    this.input = el.createEl('input', { type: 'text', cls: 'msym-search', attr: { placeholder: 'Search: therefore, approx, delta...' } });
    this.tabs = el.createDiv({ cls: 'msym-tabs' });
    this.grid = el.createDiv({ cls: 'msym-grid' });
    const footer = el.createDiv({ cls: 'msym-footer' });
    this.hint = footer.createSpan({ cls: 'msym-hint' });
    const add = footer.createEl('button', { text: '+ Add symbol' });
    add.onclick = () => new EditModal(this.plugin, null, () => this.draw()).open();

    this.input.oninput = () => { this.index = 0; this.draw(); };
    this.input.onkeydown = e => {
      const cells = this.grid.children;
      if (!cells.length) return;
      const cols = Array.from(cells).filter(c => c.offsetTop === cells[0].offsetTop).length || 1;
      const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key];
      if (step) { e.preventDefault(); this.highlight(this.index + step); }
      else if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); this.choose(this.items[this.index]); }
    };
    this.draw();
    this.input.focus();
  }

  draw() {
    const all = this.plugin.allSymbols();
    const cats = ['All', 'Recent', ...new Set(all.map(i => i.category))];
    this.tabs.empty();
    for (const c of cats) {
      const b = this.tabs.createEl('button', { text: c, cls: c === this.category ? 'mod-cta' : '' });
      b.onclick = () => { this.category = c; this.index = 0; this.draw(); this.input.focus(); };
    }
    const q = this.input.value;
    let items = this.plugin.search(q);
    if (!q && this.category === 'Recent') items = this.plugin.settings.recent.map(n => all.find(i => i.name === n)).filter(Boolean);
    else if (!q && this.category !== 'All') items = items.filter(i => i.category === this.category);
    this.items = items;
    this.grid.empty();
    items.forEach((item, i) => {
      const cell = this.grid.createEl('button', { cls: 'msym-cell', text: item.symbol, attr: { 'aria-label': item.name } });
      cell.onmouseenter = () => this.highlight(i, true);
      cell.onclick = () => this.choose(item);
    });
    this.highlight(this.index);
  }

  highlight(i, noScroll) {
    const cells = this.grid.children;
    if (!cells.length) { this.hint.setText('No match. Add it with the button.'); return; }
    this.index = Math.max(0, Math.min(i, cells.length - 1));
    Array.from(cells).forEach((c, n) => c.classList.toggle('is-selected', n === this.index));
    if (!noScroll) cells[this.index].scrollIntoView({ block: 'nearest' });
    const item = this.items[this.index];
    this.hint.setText(item.symbol + '  ' + item.name + (item.latex ? '  ' + item.latex : ''));
  }

  choose(item) {
    if (!item) return;
    this.close();
    if (this.editor) {
      this.plugin.insert(this.editor, item);
      this.editor.focus();
    } else {
      navigator.clipboard.writeText(item.symbol);
      this.plugin.remember(item);
      new Notice('Copied ' + item.symbol);
    }
  }

  onClose() { this.contentEl.empty(); }
}

class EditModal extends Modal {
  constructor(plugin, existing, done) {
    super(plugin.app);
    this.plugin = plugin;
    this.existing = existing;
    this.done = done;
    this.draft = Object.assign({ symbol: '', name: '', latex: '', keywords: '', category: 'Custom' }, existing);
  }

  onOpen() {
    this.titleEl.setText(this.existing ? 'Edit symbol' : 'Add symbol');
    const field = (label, desc, key) => new Setting(this.contentEl).setName(label).setDesc(desc)
      .addText(t => t.setValue(this.draft[key]).onChange(v => { this.draft[key] = v; }));
    field('Symbol', 'The character or text to insert', 'symbol');
    field('Name', 'What you type to find it', 'name');
    field('LaTeX', 'Optional, used inside $ math $', 'latex');
    field('Keywords', 'Optional, separated by spaces', 'keywords');
    field('Category', 'Tab shown in the popup', 'category');
    new Setting(this.contentEl).addButton(b => b.setButtonText('Save').setCta().onClick(() => this.save()));
  }

  async save() {
    const d = {};
    for (const k of Object.keys(this.draft)) d[k] = String(this.draft[k]).trim();
    if (!d.symbol || !d.name) { new Notice('Symbol and name are both required'); return; }
    d.category = d.category || 'Custom';
    const clash = this.plugin.allSymbols().some(i => i.name.toLowerCase() === d.name.toLowerCase() && i !== this.existing);
    if (clash) { new Notice('A symbol with this name already exists'); return; }
    const list = this.plugin.settings.custom;
    const at = list.indexOf(this.existing);
    if (at >= 0) list[at] = d; else list.push(d);
    await this.plugin.saveSettings();
    this.plugin.syncCommands();
    this.close();
    if (this.done) this.done();
  }

  onClose() { this.contentEl.empty(); }
}

class MathSettings extends PluginSettingTab {
  constructor(plugin) { super(plugin.app, plugin); this.plugin = plugin; }

  display() {
    const el = this.containerEl;
    const s = this.plugin.settings;
    el.empty();
    const toggle = (name, desc, key, after) => new Setting(el).setName(name).setDesc(desc)
      .addToggle(t => t.setValue(s[key]).onChange(async v => { s[key] = v; await this.plugin.saveSettings(); if (after) after(); }));

    toggle('Slash dropdown', 'Show symbols as you type the trigger', 'slashEnabled');
    new Setting(el).setName('Trigger').setDesc('Default is /. You could use ;; for a separate menu.')
      .addText(t => t.setValue(s.trigger).onChange(async v => { s.trigger = v.trim() || '/'; await this.plugin.saveSettings(); }));
    toggle('Merge with other menus', 'Show symbols and the other plugin items in one list', 'mergeEnabled');
    toggle('Symbols first while searching', 'Turn off to keep the other menu items on top', 'symbolsFirst');
    new Setting(el).setName('Maximum symbols in dropdown')
      .addSlider(t => t.setLimits(3, 30, 1).setValue(s.maxResults).setDynamicTooltip().onChange(async v => { s.maxResults = v; await this.plugin.saveSettings(); }));
    toggle('Use LaTeX inside math', 'Inside $ or $$, insert \\therefore instead of ∴', 'latexInMath');
    toggle('Add every symbol as a command', 'Fallback for slash menus that cannot be merged. Leave off if merging works, or you may see duplicates.', 'registerCommands', () => this.plugin.syncCommands());

    toggle('Popup arrow in equations', 'Show a small arrow while the cursor is inside a $$ block. Reopen the note after changing this, or move the cursor.', 'popupArrow');

    new Setting(el).setName('Your symbols').setHeading();
    new Setting(el).addButton(b => b.setButtonText('Add symbol').setCta().onClick(() => new EditModal(this.plugin, null, () => this.display()).open()));
    for (const item of s.custom) {
      new Setting(el).setName(item.symbol + '  ' + item.name).setDesc(item.category)
        .addButton(b => b.setButtonText('Edit').onClick(() => new EditModal(this.plugin, item, () => this.display()).open()))
        .addButton(b => b.setButtonText('Delete').setWarning().onClick(async () => {
          s.custom.splice(s.custom.indexOf(item), 1);
          await this.plugin.saveSettings();
          this.plugin.syncCommands();
          this.display();
        }));
    }
  }
}

class MathSymbolsPlugin extends Plugin {
  async onload() {
    const saved = (await this.loadData()) || {};
    this.settings = Object.assign({}, DEFAULTS, saved);
    this.settings.custom = (saved.custom || []).slice();
    this.settings.recent = (saved.recent || []).slice();
    this.commandIds = [];

    this.suggest = new SymbolSuggest(this);
    this.registerEditorSuggest(this.suggest);
    this.addSettingTab(new MathSettings(this));

    this.addCommand({ id: 'open-picker', name: 'Open symbol picker', callback: () => this.openPicker() });
    this.addCommand({ id: 'add-symbol', name: 'Add a new symbol', callback: () => new EditModal(this, null).open() });
    this.addRibbonIcon('sigma', 'Math symbols', () => this.openPicker());
    this.syncCommands();

    this.registerEditorExtension(equationArrow(this));
    this.addCommand({ id: 'make-equation', name: 'Convert line or selection to equation', editorCallback: editor => this.makeEquation(editor, { mode: 'line' }) });
    this.addCommand({ id: 'make-equation-block', name: 'Convert paragraph to equation', editorCallback: editor => this.makeEquation(editor, { mode: 'block' }) });
    this.addCommand({ id: 'edit-equation', name: 'Open equation in popup editor', editorCallback: editor => this.editEquation(editor) });

    // Other plugins may load after this one, so keep our suggester in front
    this.app.workspace.onLayoutReady(() => this.prioritise());
    this.registerEvent(this.app.workspace.on('active-leaf-change', () => this.prioritise()));
    this.registerEvent(this.app.workspace.on('layout-change', () => this.prioritise()));
    this.registerInterval(window.setInterval(() => this.prioritise(), 5000));
  }

  suggestList() {
    // Internal Obsidian list, not part of the public API, so check it exists
    const mgr = this.app.workspace.editorSuggest;
    return mgr && Array.isArray(mgr.suggests) ? mgr.suggests : null;
  }

  otherSuggests() {
    return (this.suggestList() || []).filter(x => x !== this.suggest);
  }

  prioritise() {
    const list = this.suggestList();
    if (!list || !this.settings.mergeEnabled) return;
    const at = list.indexOf(this.suggest);
    if (at > 0) { list.splice(at, 1); list.unshift(this.suggest); }
  }

  allSymbols() {
    // New built-ins are live defaults on upgrade. A pre-existing custom shortcut
    // with the same name remains untouched and takes precedence.
    const customNames = new Set(this.settings.custom.map(item => item.name.toLowerCase()));
    return this.settings.custom.concat(BUILTINS.filter(item => !customNames.has(item.name.toLowerCase())));
  }

  search(query) {
    const comparison = COMPARISONS.get(query.trim());
    if (comparison) return BUILTINS.filter(item => item.category === 'Relations' && item.symbol === comparison);
    if (ROOT_ALIASES.has(query.trim().toLowerCase())) return BUILTINS.filter(item => item.symbol === '√');
    const all = this.allSymbols();
    const raw = query.trim(), q = normalizeSearch(raw), prepared = { raw, q, c: compact(q) };
    const recent = this.settings.recent;
    const boost = i => { const at = recent.indexOf(i.name); return at < 0 ? 0 : (20 - at) / 8; };
    let matches = all.map((item, order) => ({ item, order, s: score(item, query, null, prepared) })).filter(x => x.s > 0);
    // Fuzzy matching is a fallback, not noise mixed with relevant results.
    if (!matches.length && q.length >= 4 && prepareFuzzySearch) {
      const fuzzy = prepareFuzzySearch(query.trim());
      matches = all.map((item, order) => ({item, order, s: score(item, query, fuzzy, prepared)}))
        .filter(x => x.s > 0);
    }
    return matches.sort((a,b) => (b.s + boost(b.item)) - (a.s + boost(a.item)) || a.order - b.order)
      .map(x => x.item);
  }

  insert(editor, item, from, to) {
    const start = from || editor.getCursor('from');
    const end = to || editor.getCursor('to');
    let text = item.symbol;
    if (this.settings.latexInMath && item.latex && inMath(editor.getRange({ line: 0, ch: 0 }, start))) {
      text = item.latex + (/[A-Za-z]$/.test(item.latex) ? ' ' : '');
    }
    editor.replaceRange(text, start, end);
    const offset = editor.posToOffset(start) + text.length;
    editor.setCursor(editor.offsetToPos(offset));
    this.remember(item);
  }

  remember(item) {
    this.settings.recent = [item.name, ...this.settings.recent.filter(n => n !== item.name)].slice(0, 16);
    this.saveSettings();
  }

  // from and to mark the typed "/equation", which is removed
  makeEquation(editor, { mode, from, to, popup }) {
    const selected = !from && editor.somethingSelected();
    const cursor = from || editor.getCursor(selected ? 'from' : 'head');
    const above = editor.getRange({ line: 0, ch: 0 }, cursor);
    if (inMath(above) || inCode(above)) { new Notice('Already inside math or code'); return; }

    let first = cursor.line, last = cursor.line;
    if (selected) {
      const end = editor.getCursor('to');
      last = end.ch === 0 && end.line > first ? end.line - 1 : end.line;
    } else if (mode === 'block') [first, last] = paragraphRange(editor, cursor.line);

    const lines = [];
    for (let n = first; n <= last; n++) {
      let l = editor.getLine(n);
      if (from && n === from.line) l = (l.slice(0, from.ch).trimEnd() + ' ' + l.slice(to.ch).trimStart()).trimEnd();
      lines.push(l);
    }
    const prefix = parsePrefix(lines[0]);
    if (lines.some(l => l.includes('$$') || /^\s*(?:>\s*)*(```|~~~)/.test(l))) { new Notice('This text already has a math or code block'); return; }
    if (prefix.body.startsWith('|')) {
      // A block cannot live inside a table, so use inline math there
      const a = from || editor.getCursor('from'), b = to || editor.getCursor('to');
      editor.replaceRange('$$', a, b);
      editor.setCursor({ line: a.line, ch: a.ch + 1 });
      return;
    }
    const sources = [prefix.body, ...lines.slice(1).map(l => parsePrefix(l).body)];
    const block = buildBlock(sources, prefix, this.allSymbols());
    // Leave a line below so the cursor can get out of the block
    const tail = last === editor.lineCount() - 1 ? '\n' + prefix.rest : '';
    editor.replaceRange(block.lines.join('\n') + tail, { line: first, ch: 0 }, { line: last, ch: editor.getLine(last).length });
    editor.setCursor({ line: first + block.cursor.line, ch: block.cursor.ch });
    if (popup) this.editEquation(editor);
  }

  editEquation(editor) {
    const block = findEquation(editor.getValue(), editor.posToOffset(editor.getCursor()));
    if (!block) { new Notice('Put the cursor inside a $$ equation first'); return; }
    new EquationModal(this, {
      text: () => editor.getValue(),
      replace: (from, to, insert) => { editor.replaceRange(insert, editor.offsetToPos(from), editor.offsetToPos(to)); editor.focus(); }
    }, block).open();
  }

  openPicker() {
    const view = this.app.workspace.getActiveViewOfType(MarkdownView);
    const editor = view && view.getMode() === 'source' ? view.editor : null;
    new PickerModal(this, editor).open();
  }

  syncCommands() {
    const remove = id => { if (this.app.commands && this.app.commands.removeCommand) this.app.commands.removeCommand(this.manifest.id + ':' + id); };
    this.commandIds.forEach(remove);
    this.commandIds = [];
    if (!this.settings.registerCommands) return;
    for (const item of this.allSymbols()) {
      const id = 'insert-' + Array.from(item.name).map(c => /[a-z0-9]/i.test(c) ? c.toLowerCase() : '-').join('');
      this.addCommand({ id, name: item.symbol + ' ' + item.name, editorCallback: editor => this.insert(editor, item) });
      this.commandIds.push(id);
    }
  }

  async saveSettings() { await this.saveData(this.settings); }
}

module.exports = MathSymbolsPlugin;
module.exports._test = { BUILTINS, score, inMath, matchTrigger, SymbolSuggest, PickerModal, toLatex, findEquation, formatEquation, equationArrow };
