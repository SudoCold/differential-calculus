export type Topic = "differentiation" | "related-rates" | "curve-sketching";
export type Difficulty = "easy" | "medium" | "hard";
export type Step = {title:string; explanation:string; math:string};
export type Solution = {steps:Step[]; answer:string; takeaway:string};
export type Problem = {id:string; topic:Topic; difficulty:Difficulty; rule:string; title:string; prompt:string; math:string; hint:string; answer:string; note:string; steps?:Step[]};
export const topics = [
  {
    "id": "differentiation",
    "number": "01",
    "title": "Differentiation",
    "description": "From the power rule to the chain rule. Get comfortable with every derivative.",
    "eyebrow": "THE BUILDING BLOCKS",
    "symbol": "f′",
    "color": "purple"
  },
  {
    "id": "related-rates",
    "number": "02",
    "title": "Related Rates",
    "description": "Connect changing quantities and turn real-world motion into mathematics.",
    "eyebrow": "CHANGE IN THE REAL WORLD",
    "symbol": "dt",
    "color": "orange"
  },
  {
    "id": "curve-sketching",
    "number": "03",
    "title": "Curve Sketching",
    "description": "Find the turning points, follow the concavity, and see the bigger picture.",
    "eyebrow": "LET THE FUNCTION TAKE SHAPE",
    "symbol": "∿",
    "color": "green"
  }
] as const;
export const difficulties: Difficulty[] = ["easy","medium","hard"];
export const difficultyInfo = {
 easy:{label:"Easy",description:"Build your foundation",time:"2–4 min",bars:1},
 medium:{label:"Medium",description:"Connect the concepts",time:"4–7 min",bars:2},
 hard:{label:"Hard",description:"Stretch your thinking",time:"7–12 min",bars:3}
};
export const rules = [
  {
    "id": "power",
    "name": "Power rule",
    "formula": "\\frac{d}{dx}x^n=nx^{n-1}",
    "description": "Bring the exponent down, then subtract one. This works for real powers wherever the function is differentiable."
  },
  {
    "id": "constant",
    "name": "Constant rule",
    "formula": "\\frac{d}{dx}c=0",
    "description": "A fixed value has no rate of change."
  },
  {
    "id": "linearity",
    "name": "Sum, difference & constant multiple",
    "formula": "(af\\pm bg)'=af'\\pm bg'",
    "description": "Differentiate each term separately and keep its constant coefficient."
  },
  {
    "id": "product",
    "name": "Product rule",
    "formula": "(uv)'=u'v+uv'",
    "description": "Differentiate one factor at a time, keeping the other unchanged."
  },
  {
    "id": "quotient",
    "name": "Quotient rule",
    "formula": "\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}",
    "description": "Bottom times derivative of top, minus top times derivative of bottom, over bottom squared. Requires v ≠ 0."
  },
  {
    "id": "chain",
    "name": "Chain rule",
    "formula": "[f(g(x))]'=f'(g(x))g'(x)",
    "description": "Differentiate the outside, keep the inside, and multiply by the derivative of the inside."
  },
  {
    "id": "exponential",
    "name": "Exponential rules",
    "formula": "(e^u)'=e^uu',\\quad(a^u)'=a^u\\ln(a)u'",
    "description": "Keep the exponential and multiply by the inner derivative. For a fixed base a > 0, a ≠ 1, also multiply by ln(a)."
  },
  {
    "id": "logarithmic",
    "name": "Logarithmic rules",
    "formula": "(\\ln|u|)'=\\frac{u'}u,\\quad(\\log_a u)'=\\frac{u'}{u\\ln a}",
    "description": "Divide the inner derivative by the argument. Real logarithms need a positive argument; ln|u| needs u ≠ 0. Bases satisfy a > 0, a ≠ 1."
  },
  {
    "id": "trig",
    "name": "Trigonometric rules",
    "formula": "\\begin{aligned}(\\sin x)'&=\\cos x&(\\cos x)'&=-\\sin x\\\\(\\tan x)'&=\\sec^2x&(\\cot x)'&=-\\csc^2x\\\\(\\sec x)'&=\\sec x\\tan x&(\\csc x)'&=-\\csc x\\cot x\\end{aligned}",
    "description": "All six basic trig derivatives. Angles are in radians. Use the chain rule for a nontrivial argument."
  },
  {
    "id": "inverse-trig",
    "name": "Inverse trigonometric rules",
    "formula": "\\begin{aligned}(\\arcsin x)'&=\\frac1{\\sqrt{1-x^2}}\\\\(\\arccos x)'&=-\\frac1{\\sqrt{1-x^2}}\\\\(\\arctan x)'&=\\frac1{1+x^2}\\\\(\\operatorname{arccot}x)'&=-\\frac1{1+x^2}\\\\(\\operatorname{arcsec}x)'&=\\frac1{|x|\\sqrt{x^2-1}}\\\\(\\operatorname{arccsc}x)'&=-\\frac1{|x|\\sqrt{x^2-1}}\\end{aligned}",
    "description": "Standard principal branches; arccot takes values in (0, π). Arcsin/arccos derivatives need |x| < 1; arcsec/arccsc need |x| > 1."
  },
  {
    "id": "hyperbolic",
    "name": "Hyperbolic rules",
    "formula": "\\begin{aligned}(\\sinh x)'&=\\cosh x&(\\cosh x)'&=\\sinh x\\\\(\\tanh x)'&=\\operatorname{sech}^2x&(\\coth x)'&=-\\operatorname{csch}^2x\\\\(\\operatorname{sech}x)'&=-\\operatorname{sech}x\\tanh x\\\\(\\operatorname{csch}x)'&=-\\operatorname{csch}x\\coth x\\end{aligned}",
    "description": "All six hyperbolic derivatives. Cosh has a positive derivative; sech has a negative derivative."
  },
  {
    "id": "inverse-hyperbolic",
    "name": "Inverse hyperbolic rules",
    "formula": "\\begin{aligned}(\\operatorname{arsinh}x)'&=\\frac1{\\sqrt{1+x^2}}\\\\(\\operatorname{arcosh}x)'&=\\frac1{\\sqrt{x^2-1}}\\\\(\\operatorname{artanh}x)'&=\\frac1{1-x^2}\\\\(\\operatorname{arcoth}x)'&=\\frac1{1-x^2}\\\\(\\operatorname{arsech}x)'&=-\\frac1{x\\sqrt{1-x^2}}\\\\(\\operatorname{arcsch}x)'&=-\\frac1{|x|\\sqrt{1+x^2}}\\end{aligned}",
    "description": "Real derivative domains: arsinh on ℝ; arcosh for x > 1; artanh for |x| < 1; arcoth for |x| > 1; arsech for 0 < x < 1; arcsch for x ≠ 0."
  },
  {
    "id": "implicit",
    "name": "Implicit differentiation",
    "formula": "F_x+F_y y'=0\\Rightarrow y'=-\\frac{F_x}{F_y}",
    "description": "Treat y as a function of x. Differentiated y terms need a y′ factor. Requires Fᵧ ≠ 0."
  },
  {
    "id": "log-diff",
    "name": "Logarithmic differentiation",
    "formula": "(u^v)'=u^v\\left(v'\\ln u+v\\frac{u'}u\\right)",
    "description": "For u > 0, take logarithms to handle a variable in both the base and exponent."
  },
  {
    "id": "parametric",
    "name": "Parametric differentiation",
    "formula": "\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}",
    "description": "Differentiate x and y with respect to the parameter, then divide. Requires dx/dt ≠ 0."
  },
  {
    "id": "inverse-function",
    "name": "Inverse function rule",
    "formula": "(f^{-1})'(a)=\\frac1{f'(f^{-1}(a))}",
    "description": "An inverse slope is the reciprocal of the original slope at the corresponding point, provided that slope is nonzero."
  },
  {
    "id": "higher-order",
    "name": "Higher derivatives",
    "formula": "f''(x)=\\frac{d}{dx}f'(x),\\quad f^{(n)}=\\frac{d}{dx}f^{(n-1)}",
    "description": "Differentiate again. The second derivative describes how the slope itself changes."
  },
  {
    "id": "definition",
    "name": "Limit definition",
    "formula": "f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}h",
    "description": "A derivative is the limiting slope of secant lines, if the two-sided limit exists."
  }
];
export const problems: Problem[] = [
  {
    "id": "diff-power-easy",
    "topic": "differentiation",
    "difficulty": "easy",
    "rule": "power",
    "title": "Power rule",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=x^4",
    "answer": "f'(x)=4x^3",
    "note": "Multiply by 4 and reduce the exponent to 3.",
    "hint": "Bring the exponent down, then subtract one. This works for real powers wherever the function is differentiable."
  },
  {
    "id": "diff-power-medium",
    "topic": "differentiation",
    "difficulty": "medium",
    "rule": "power",
    "title": "Power rule",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=3\\sqrt{x}+\\frac2{x^2}",
    "answer": "f'(x)=\\frac3{2\\sqrt{x}}-\\frac4{x^3}",
    "note": "Rewrite as 3x^(1/2) + 2x^(−2), then differentiate each power; x > 0.",
    "hint": "Bring the exponent down, then subtract one. This works for real powers wherever the function is differentiable."
  },
  {
    "id": "diff-power-hard",
    "topic": "differentiation",
    "difficulty": "hard",
    "rule": "power",
    "title": "Power rule",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=(x^{2/3}+x^{-1/2})^3",
    "answer": "f'(x)=3(x^{2/3}+x^{-1/2})^2\\left(\\frac23x^{-1/3}-\\frac12x^{-3/2}\\right)",
    "note": "Use the chain rule outside and the power rule inside; x > 0.",
    "hint": "Bring the exponent down, then subtract one. This works for real powers wherever the function is differentiable."
  },
  {
    "id": "diff-constant-easy",
    "topic": "differentiation",
    "difficulty": "easy",
    "rule": "constant",
    "title": "Constant rule",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=7",
    "answer": "f'(x)=0",
    "note": "A horizontal line has zero slope.",
    "hint": "A fixed value has no rate of change."
  },
  {
    "id": "diff-constant-medium",
    "topic": "differentiation",
    "difficulty": "medium",
    "rule": "constant",
    "title": "Constant rule",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=\\pi^2+e^3-\\sqrt7",
    "answer": "f'(x)=0",
    "note": "Every term is constant with respect to x.",
    "hint": "A fixed value has no rate of change."
  },
  {
    "id": "diff-constant-hard",
    "topic": "differentiation",
    "difficulty": "hard",
    "rule": "constant",
    "title": "Constant rule",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=(\\ln5)x^3+e^2",
    "answer": "f'(x)=3(\\ln5)x^2",
    "note": "ln(5) is a constant coefficient, and e² has derivative zero.",
    "hint": "A fixed value has no rate of change."
  },
  {
    "id": "diff-linearity-easy",
    "topic": "differentiation",
    "difficulty": "easy",
    "rule": "linearity",
    "title": "Sum, difference & constant multiple",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=3x^2-4x+5",
    "answer": "f'(x)=6x-4",
    "note": "Differentiate each term: 6x − 4 + 0.",
    "hint": "Differentiate each term separately and keep its constant coefficient."
  },
  {
    "id": "diff-linearity-medium",
    "topic": "differentiation",
    "difficulty": "medium",
    "rule": "linearity",
    "title": "Sum, difference & constant multiple",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=2x^5-3x^{-2}+4\\sqrt{x}",
    "answer": "f'(x)=10x^4+6x^{-3}+2x^{-1/2}",
    "note": "Keep the coefficients and differentiate each power; x > 0.",
    "hint": "Differentiate each term separately and keep its constant coefficient."
  },
  {
    "id": "diff-linearity-hard",
    "topic": "differentiation",
    "difficulty": "hard",
    "rule": "linearity",
    "title": "Sum, difference & constant multiple",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=3\\sin(2x)-2e^{x^2}+5\\ln x",
    "answer": "f'(x)=6\\cos(2x)-4xe^{x^2}+\\frac5x",
    "note": "Use linearity and the chain rule; x > 0.",
    "hint": "Differentiate each term separately and keep its constant coefficient."
  },
  {
    "id": "diff-product-easy",
    "topic": "differentiation",
    "difficulty": "easy",
    "rule": "product",
    "title": "Product rule",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=x^2(x+3)",
    "answer": "f'(x)=3x^2+6x",
    "note": "Use 2x(x + 3) + x², then expand.",
    "hint": "Differentiate one factor at a time, keeping the other unchanged."
  },
  {
    "id": "diff-product-medium",
    "topic": "differentiation",
    "difficulty": "medium",
    "rule": "product",
    "title": "Product rule",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=x^2\\sin x",
    "answer": "f'(x)=2x\\sin x+x^2\\cos x",
    "note": "Set u = x² and v = sin x, then apply u′v + uv′.",
    "hint": "Differentiate one factor at a time, keeping the other unchanged."
  },
  {
    "id": "diff-product-hard",
    "topic": "differentiation",
    "difficulty": "hard",
    "rule": "product",
    "title": "Product rule",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=e^{x^2}\\ln(1+x^2)",
    "answer": "f'(x)=2xe^{x^2}\\left(\\ln(1+x^2)+\\frac1{1+x^2}\\right)",
    "note": "Both factors need the chain rule. Factor out 2x exp(x²).",
    "hint": "Differentiate one factor at a time, keeping the other unchanged."
  },
  {
    "id": "diff-quotient-easy",
    "topic": "differentiation",
    "difficulty": "easy",
    "rule": "quotient",
    "title": "Quotient rule",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=\\frac{x}{x+1}",
    "answer": "f'(x)=\\frac1{(x+1)^2}",
    "note": "The numerator is (x + 1) − x = 1; exclude x = −1.",
    "hint": "Bottom times derivative of top, minus top times derivative of bottom, over bottom squared. Requires v ≠ 0."
  },
  {
    "id": "diff-quotient-medium",
    "topic": "differentiation",
    "difficulty": "medium",
    "rule": "quotient",
    "title": "Quotient rule",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=\\frac{\\sin x}x",
    "answer": "f'(x)=\\frac{x\\cos x-\\sin x}{x^2}",
    "note": "Set u = sin x and v = x; x ≠ 0.",
    "hint": "Bottom times derivative of top, minus top times derivative of bottom, over bottom squared. Requires v ≠ 0."
  },
  {
    "id": "diff-quotient-hard",
    "topic": "differentiation",
    "difficulty": "hard",
    "rule": "quotient",
    "title": "Quotient rule",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=\\frac{\\ln x}{1+x^2}",
    "answer": "f'(x)=\\frac{(1+x^2)/x-2x\\ln x}{(1+x^2)^2}",
    "note": "Retain the quotient-rule subtraction order; x > 0.",
    "hint": "Bottom times derivative of top, minus top times derivative of bottom, over bottom squared. Requires v ≠ 0."
  },
  {
    "id": "diff-chain-easy",
    "topic": "differentiation",
    "difficulty": "easy",
    "rule": "chain",
    "title": "Chain rule",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=(2x+1)^4",
    "answer": "f'(x)=8(2x+1)^3",
    "note": "Differentiate the fourth power, then multiply by 2.",
    "hint": "Differentiate the outside, keep the inside, and multiply by the derivative of the inside."
  },
  {
    "id": "diff-chain-medium",
    "topic": "differentiation",
    "difficulty": "medium",
    "rule": "chain",
    "title": "Chain rule",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=\\sqrt{1+3x^2}",
    "answer": "f'(x)=\\frac{3x}{\\sqrt{1+3x^2}}",
    "note": "The outer derivative is 1/(2√u); the inner derivative is 6x.",
    "hint": "Differentiate the outside, keep the inside, and multiply by the derivative of the inside."
  },
  {
    "id": "diff-chain-hard",
    "topic": "differentiation",
    "difficulty": "hard",
    "rule": "chain",
    "title": "Chain rule",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=\\sin^3(e^{2x})",
    "answer": "f'(x)=6e^{2x}\\sin^2(e^{2x})\\cos(e^{2x})",
    "note": "Work through three layers: the cube, the sine, and the exponential.",
    "hint": "Differentiate the outside, keep the inside, and multiply by the derivative of the inside."
  },
  {
    "id": "diff-exponential-easy",
    "topic": "differentiation",
    "difficulty": "easy",
    "rule": "exponential",
    "title": "Exponential rules",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=e^{3x}",
    "answer": "f'(x)=3e^{3x}",
    "note": "Keep exp(3x) and multiply by 3.",
    "hint": "Keep the exponential and multiply by the inner derivative. For a fixed base a > 0, a ≠ 1, also multiply by ln(a)."
  },
  {
    "id": "diff-exponential-medium",
    "topic": "differentiation",
    "difficulty": "medium",
    "rule": "exponential",
    "title": "Exponential rules",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=2^{x^2}",
    "answer": "f'(x)=2x(\\ln2)2^{x^2}",
    "note": "Multiply by ln 2 for the base and by 2x for the exponent.",
    "hint": "Keep the exponential and multiply by the inner derivative. For a fixed base a > 0, a ≠ 1, also multiply by ln(a)."
  },
  {
    "id": "diff-exponential-hard",
    "topic": "differentiation",
    "difficulty": "hard",
    "rule": "exponential",
    "title": "Exponential rules",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=e^{\\sin(x^2)}",
    "answer": "f'(x)=2x\\cos(x^2)e^{\\sin(x^2)}",
    "note": "Keep the exponential and differentiate sin(x²) with the chain rule.",
    "hint": "Keep the exponential and multiply by the inner derivative. For a fixed base a > 0, a ≠ 1, also multiply by ln(a)."
  },
  {
    "id": "diff-logarithmic-easy",
    "topic": "differentiation",
    "difficulty": "easy",
    "rule": "logarithmic",
    "title": "Logarithmic rules",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=\\ln x",
    "answer": "f'(x)=\\frac1x",
    "note": "Apply the natural logarithm rule; x > 0.",
    "hint": "Divide the inner derivative by the argument. Real logarithms need a positive argument; ln|u| needs u ≠ 0. Bases satisfy a > 0, a ≠ 1."
  },
  {
    "id": "diff-logarithmic-medium",
    "topic": "differentiation",
    "difficulty": "medium",
    "rule": "logarithmic",
    "title": "Logarithmic rules",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=\\log_3(1+x^2)",
    "answer": "f'(x)=\\frac{2x}{(1+x^2)\\ln3}",
    "note": "Divide 2x by the argument and ln 3.",
    "hint": "Divide the inner derivative by the argument. Real logarithms need a positive argument; ln|u| needs u ≠ 0. Bases satisfy a > 0, a ≠ 1."
  },
  {
    "id": "diff-logarithmic-hard",
    "topic": "differentiation",
    "difficulty": "hard",
    "rule": "logarithmic",
    "title": "Logarithmic rules",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=\\ln\\left(\\frac{x^2+1}{\\sqrt{x-1}}\\right)",
    "answer": "f'(x)=\\frac{2x}{x^2+1}-\\frac1{2(x-1)}",
    "note": "First expand as ln(x² + 1) − (1/2)ln(x − 1); x > 1.",
    "hint": "Divide the inner derivative by the argument. Real logarithms need a positive argument; ln|u| needs u ≠ 0. Bases satisfy a > 0, a ≠ 1."
  },
  {
    "id": "diff-trig-easy",
    "topic": "differentiation",
    "difficulty": "easy",
    "rule": "trig",
    "title": "Trigonometric rules",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=\\sin x+\\cos x",
    "answer": "f'(x)=\\cos x-\\sin x",
    "note": "Use radians. The cosine derivative has a minus sign.",
    "hint": "All six basic trig derivatives. Angles are in radians. Use the chain rule for a nontrivial argument."
  },
  {
    "id": "diff-trig-medium",
    "topic": "differentiation",
    "difficulty": "medium",
    "rule": "trig",
    "title": "Trigonometric rules",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=\\tan(3x)+\\sec x",
    "answer": "f'(x)=3\\sec^2(3x)+\\sec x\\tan x",
    "note": "Include the inner factor 3; work wherever both original terms are defined.",
    "hint": "All six basic trig derivatives. Angles are in radians. Use the chain rule for a nontrivial argument."
  },
  {
    "id": "diff-trig-hard",
    "topic": "differentiation",
    "difficulty": "hard",
    "rule": "trig",
    "title": "Trigonometric rules",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=\\csc(x^2)\\cot(x^2)",
    "answer": "f'(x)=-2x\\csc(x^2)\\left(\\cot^2(x^2)+\\csc^2(x^2)\\right)",
    "note": "Use product and chain rules. Both differentiated factors are negative; exclude sin(x²) = 0.",
    "hint": "All six basic trig derivatives. Angles are in radians. Use the chain rule for a nontrivial argument."
  },
  {
    "id": "diff-inverse-trig-easy",
    "topic": "differentiation",
    "difficulty": "easy",
    "rule": "inverse-trig",
    "title": "Inverse trigonometric rules",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=\\arctan x",
    "answer": "f'(x)=\\frac1{1+x^2}",
    "note": "Apply the inverse tangent derivative.",
    "hint": "Standard principal branches; arccot takes values in (0, π). Arcsin/arccos derivatives need |x| < 1; arcsec/arccsc need |x| > 1."
  },
  {
    "id": "diff-inverse-trig-medium",
    "topic": "differentiation",
    "difficulty": "medium",
    "rule": "inverse-trig",
    "title": "Inverse trigonometric rules",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=\\arcsin(2x)",
    "answer": "f'(x)=\\frac2{\\sqrt{1-4x^2}}",
    "note": "Multiply by 2; |x| < 1/2.",
    "hint": "Standard principal branches; arccot takes values in (0, π). Arcsin/arccos derivatives need |x| < 1; arcsec/arccsc need |x| > 1."
  },
  {
    "id": "diff-inverse-trig-hard",
    "topic": "differentiation",
    "difficulty": "hard",
    "rule": "inverse-trig",
    "title": "Inverse trigonometric rules",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=\\arctan\\left(\\frac{1-x}{1+x}\\right)",
    "answer": "f'(x)=-\\frac1{1+x^2}\\quad(x\\ne-1)",
    "note": "The inner quotient derivative is −2/(1+x)². Simplify without restoring x = −1.",
    "hint": "Standard principal branches; arccot takes values in (0, π). Arcsin/arccos derivatives need |x| < 1; arcsec/arccsc need |x| > 1."
  },
  {
    "id": "diff-hyperbolic-easy",
    "topic": "differentiation",
    "difficulty": "easy",
    "rule": "hyperbolic",
    "title": "Hyperbolic rules",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=\\sinh(2x)",
    "answer": "f'(x)=2\\cosh(2x)",
    "note": "Differentiate sinh to cosh and multiply by 2.",
    "hint": "All six hyperbolic derivatives. Cosh has a positive derivative; sech has a negative derivative."
  },
  {
    "id": "diff-hyperbolic-medium",
    "topic": "differentiation",
    "difficulty": "medium",
    "rule": "hyperbolic",
    "title": "Hyperbolic rules",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=x\\tanh x",
    "answer": "f'(x)=\\tanh x+x\\operatorname{sech}^2x",
    "note": "Use the product rule and the derivative of tanh.",
    "hint": "All six hyperbolic derivatives. Cosh has a positive derivative; sech has a negative derivative."
  },
  {
    "id": "diff-hyperbolic-hard",
    "topic": "differentiation",
    "difficulty": "hard",
    "rule": "hyperbolic",
    "title": "Hyperbolic rules",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=\\operatorname{sech}(x^2)\\coth x",
    "answer": "f'(x)=-2x\\operatorname{sech}(x^2)\\tanh(x^2)\\coth x-\\operatorname{sech}(x^2)\\operatorname{csch}^2x",
    "note": "Both differentiated factors are negative; x ≠ 0.",
    "hint": "All six hyperbolic derivatives. Cosh has a positive derivative; sech has a negative derivative."
  },
  {
    "id": "diff-inverse-hyperbolic-easy",
    "topic": "differentiation",
    "difficulty": "easy",
    "rule": "inverse-hyperbolic",
    "title": "Inverse hyperbolic rules",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=\\operatorname{arsinh}x",
    "answer": "f'(x)=\\frac1{\\sqrt{1+x^2}}",
    "note": "This derivative is defined on all real x.",
    "hint": "Real derivative domains: arsinh on ℝ; arcosh for x > 1; artanh for |x| < 1; arcoth for |x| > 1; arsech for 0 < x < 1; arcsch for x ≠ 0."
  },
  {
    "id": "diff-inverse-hyperbolic-medium",
    "topic": "differentiation",
    "difficulty": "medium",
    "rule": "inverse-hyperbolic",
    "title": "Inverse hyperbolic rules",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=\\operatorname{artanh}(2x)",
    "answer": "f'(x)=\\frac2{1-4x^2}",
    "note": "Use the chain rule with inner derivative 2; |x| < 1/2.",
    "hint": "Real derivative domains: arsinh on ℝ; arcosh for x > 1; artanh for |x| < 1; arcoth for |x| > 1; arsech for 0 < x < 1; arcsch for x ≠ 0."
  },
  {
    "id": "diff-inverse-hyperbolic-hard",
    "topic": "differentiation",
    "difficulty": "hard",
    "rule": "inverse-hyperbolic",
    "title": "Inverse hyperbolic rules",
    "prompt": "Find the derivative with respect to x.",
    "math": "f(x)=\\operatorname{arcosh}(x^2)",
    "answer": "f'(x)=\\frac{2x}{\\sqrt{x^4-1}}\\quad(|x|>1)",
    "note": "Multiply by the inner derivative 2x. The derivative is not finite at ±1.",
    "hint": "Real derivative domains: arsinh on ℝ; arcosh for x > 1; artanh for |x| < 1; arcoth for |x| > 1; arsech for 0 < x < 1; arcsch for x ≠ 0."
  },
  {
    "id": "diff-implicit-easy",
    "topic": "differentiation",
    "difficulty": "easy",
    "rule": "implicit",
    "title": "Implicit differentiation",
    "prompt": "Find dy/dx by differentiating implicitly.",
    "math": "x^2+y^2=25",
    "answer": "\\frac{dy}{dx}=-\\frac xy\\quad(y\\ne0)",
    "note": "2x + 2yy′ = 0; isolate y′.",
    "hint": "Treat y as a function of x. Differentiated y terms need a y′ factor. Requires Fᵧ ≠ 0."
  },
  {
    "id": "diff-implicit-medium",
    "topic": "differentiation",
    "difficulty": "medium",
    "rule": "implicit",
    "title": "Implicit differentiation",
    "prompt": "Find dy/dx by differentiating implicitly.",
    "math": "x^2+xy+y^2=7",
    "answer": "\\frac{dy}{dx}=-\\frac{2x+y}{x+2y}",
    "note": "Use (xy)′ = y + xy′; collect y′ terms. Requires x + 2y ≠ 0.",
    "hint": "Treat y as a function of x. Differentiated y terms need a y′ factor. Requires Fᵧ ≠ 0."
  },
  {
    "id": "diff-implicit-hard",
    "topic": "differentiation",
    "difficulty": "hard",
    "rule": "implicit",
    "title": "Implicit differentiation",
    "prompt": "Find dy/dx by differentiating implicitly.",
    "math": "e^{xy}+x^2-y=0",
    "answer": "\\frac{dy}{dx}=-\\frac{ye^{xy}+2x}{xe^{xy}-1}",
    "note": "Differentiate exp(xy) as exp(xy)(y + xy′). Requires x exp(xy) − 1 ≠ 0.",
    "hint": "Treat y as a function of x. Differentiated y terms need a y′ factor. Requires Fᵧ ≠ 0."
  },
  {
    "id": "diff-log-diff-easy",
    "topic": "differentiation",
    "difficulty": "easy",
    "rule": "log-diff",
    "title": "Logarithmic differentiation",
    "prompt": "Find the derivative with respect to x.",
    "math": "y=x^x\\quad(x>0)",
    "answer": "y'=x^x(\\ln x+1)",
    "note": "ln y = x ln x, so y′/y = ln x + 1.",
    "hint": "For u > 0, take logarithms to handle a variable in both the base and exponent."
  },
  {
    "id": "diff-log-diff-medium",
    "topic": "differentiation",
    "difficulty": "medium",
    "rule": "log-diff",
    "title": "Logarithmic differentiation",
    "prompt": "Find the derivative with respect to x.",
    "math": "y=(\\sin x)^x\\quad(0<x<\\pi)",
    "answer": "y'=(\\sin x)^x\\left(\\ln(\\sin x)+x\\cot x\\right)",
    "note": "Take ln y = x ln(sin x) and apply the product rule.",
    "hint": "For u > 0, take logarithms to handle a variable in both the base and exponent."
  },
  {
    "id": "diff-log-diff-hard",
    "topic": "differentiation",
    "difficulty": "hard",
    "rule": "log-diff",
    "title": "Logarithmic differentiation",
    "prompt": "Find the derivative with respect to x.",
    "math": "y=x^{\\sin x}(\\ln x)^{\\cos x}\\quad(x>1)",
    "answer": "y'=y\\left[\\cos x\\ln x+\\frac{\\sin x}x-\\sin x\\ln(\\ln x)+\\frac{\\cos x}{x\\ln x}\\right]",
    "note": "Take logarithms of both factors and differentiate each product. Here y is the original function.",
    "hint": "For u > 0, take logarithms to handle a variable in both the base and exponent."
  },
  {
    "id": "diff-parametric-easy",
    "topic": "differentiation",
    "difficulty": "easy",
    "rule": "parametric",
    "title": "Parametric differentiation",
    "prompt": "Find dy/dx for the parametric curve.",
    "math": "x=t^2,\\quad y=t^3\\quad(t\\ne0)",
    "answer": "\\frac{dy}{dx}=\\frac{3t}2",
    "note": "Divide 3t² by 2t.",
    "hint": "Differentiate x and y with respect to the parameter, then divide. Requires dx/dt ≠ 0."
  },
  {
    "id": "diff-parametric-medium",
    "topic": "differentiation",
    "difficulty": "medium",
    "rule": "parametric",
    "title": "Parametric differentiation",
    "prompt": "Find dy/dx for the parametric curve.",
    "math": "x=\\cos t,\\quad y=\\sin t\\quad(\\sin t\\ne0)",
    "answer": "\\frac{dy}{dx}=-\\cot t",
    "note": "Divide cos t by −sin t.",
    "hint": "Differentiate x and y with respect to the parameter, then divide. Requires dx/dt ≠ 0."
  },
  {
    "id": "diff-parametric-hard",
    "topic": "differentiation",
    "difficulty": "hard",
    "rule": "parametric",
    "title": "Parametric differentiation",
    "prompt": "Find dy/dx for the parametric curve.",
    "math": "x=t-\\sin t,\\quad y=1-\\cos t\\quad(t\\notin2\\pi\\mathbb Z)",
    "answer": "\\frac{dy}{dx}=\\frac{\\sin t}{1-\\cos t}=\\cot(t/2)",
    "note": "Differentiate the coordinates and use the half-angle identity.",
    "hint": "Differentiate x and y with respect to the parameter, then divide. Requires dx/dt ≠ 0."
  },
  {
    "id": "diff-inverse-function-easy",
    "topic": "differentiation",
    "difficulty": "easy",
    "rule": "inverse-function",
    "title": "Inverse function rule",
    "prompt": "Find the requested derivative. Show the rule or definition you use.",
    "math": "f(x)=3x+2.\\quad\\text{Find }(f^{-1})'(8).",
    "answer": "(f^{-1})'(8)=\\frac13",
    "note": "f(2) = 8 and f′(2) = 3, so take the reciprocal.",
    "hint": "An inverse slope is the reciprocal of the original slope at the corresponding point, provided that slope is nonzero."
  },
  {
    "id": "diff-inverse-function-medium",
    "topic": "differentiation",
    "difficulty": "medium",
    "rule": "inverse-function",
    "title": "Inverse function rule",
    "prompt": "Find the requested derivative. Show the rule or definition you use.",
    "math": "f(x)=x^3+x.\\quad\\text{Find }(f^{-1})'(2).",
    "answer": "(f^{-1})'(2)=\\frac14",
    "note": "f(1) = 2 and f′(1) = 4. The function is strictly increasing.",
    "hint": "An inverse slope is the reciprocal of the original slope at the corresponding point, provided that slope is nonzero."
  },
  {
    "id": "diff-inverse-function-hard",
    "topic": "differentiation",
    "difficulty": "hard",
    "rule": "inverse-function",
    "title": "Inverse function rule",
    "prompt": "Find the requested derivative. Show the rule or definition you use.",
    "math": "f(x)=e^x+x.\\quad\\text{Find }(f^{-1})'(1).",
    "answer": "(f^{-1})'(1)=\\frac12",
    "note": "f(0) = 1 and f′(0) = 2. The function is strictly increasing.",
    "hint": "An inverse slope is the reciprocal of the original slope at the corresponding point, provided that slope is nonzero."
  },
  {
    "id": "diff-higher-order-easy",
    "topic": "differentiation",
    "difficulty": "easy",
    "rule": "higher-order",
    "title": "Higher derivatives",
    "prompt": "Find the requested derivative. Show the rule or definition you use.",
    "math": "f(x)=x^4.\\quad\\text{Find }f''(x).",
    "answer": "f''(x)=12x^2",
    "note": "Differentiate twice: 4x³, then 12x².",
    "hint": "Differentiate again. The second derivative describes how the slope itself changes."
  },
  {
    "id": "diff-higher-order-medium",
    "topic": "differentiation",
    "difficulty": "medium",
    "rule": "higher-order",
    "title": "Higher derivatives",
    "prompt": "Find the requested derivative. Show the rule or definition you use.",
    "math": "f(x)=xe^x.\\quad\\text{Find }f''(x).",
    "answer": "f''(x)=(x+2)e^x",
    "note": "f′ = (x + 1)eˣ. Use the product rule again.",
    "hint": "Differentiate again. The second derivative describes how the slope itself changes."
  },
  {
    "id": "diff-higher-order-hard",
    "topic": "differentiation",
    "difficulty": "hard",
    "rule": "higher-order",
    "title": "Higher derivatives",
    "prompt": "Find the requested derivative. Show the rule or definition you use.",
    "math": "f(x)=\\ln x.\\quad\\text{Find }f^{(4)}(x).",
    "answer": "f^{(4)}(x)=-\\frac6{x^4}\\quad(x>0)",
    "note": "Successive derivatives: 1/x, −1/x², 2/x³, −6/x⁴.",
    "hint": "Differentiate again. The second derivative describes how the slope itself changes."
  },
  {
    "id": "diff-definition-easy",
    "topic": "differentiation",
    "difficulty": "easy",
    "rule": "definition",
    "title": "Limit definition",
    "prompt": "Find the requested derivative. Show the rule or definition you use.",
    "math": "f(x)=2x+1.\\quad\\text{Use the limit definition.}",
    "answer": "f'(x)=2",
    "note": "The difference quotient [2(x+h)+1−(2x+1)]/h equals 2 for h ≠ 0; its limit is 2.",
    "hint": "A derivative is the limiting slope of secant lines, if the two-sided limit exists."
  },
  {
    "id": "diff-definition-medium",
    "topic": "differentiation",
    "difficulty": "medium",
    "rule": "definition",
    "title": "Limit definition",
    "prompt": "Find the requested derivative. Show the rule or definition you use.",
    "math": "f(x)=x^2.\\quad\\text{Use the limit definition.}",
    "answer": "f'(x)=2x",
    "note": "Expand (x+h)² − x² = 2xh + h², divide by h to get 2x + h, then let h approach zero.",
    "hint": "A derivative is the limiting slope of secant lines, if the two-sided limit exists."
  },
  {
    "id": "diff-definition-hard",
    "topic": "differentiation",
    "difficulty": "hard",
    "rule": "definition",
    "title": "Limit definition",
    "prompt": "Find the requested derivative. Show the rule or definition you use.",
    "math": "f(x)=\\frac1x.\\quad\\text{Use the limit definition.}",
    "answer": "f'(x)=-\\frac1{x^2}\\quad(x\\ne0)",
    "note": "Combine [1/(x+h)−1/x]/h as −1/[x(x+h)], then take the limit.",
    "hint": "A derivative is the limiting slope of secant lines, if the two-sided limit exists."
  },
  {
    "id": "related-rates-circle",
    "topic": "related-rates",
    "difficulty": "easy",
    "rule": "related-rates",
    "title": "A growing circle",
    "prompt": "A circle’s radius increases at 2 cm/s. How fast is its area increasing when the radius is 5 cm?",
    "math": "A=\\pi r^2,\\qquad\\frac{dr}{dt}=2\\text{ cm/s}",
    "hint": "Differentiate the area formula with respect to time. The radius depends on time.",
    "answer": "\\frac{dA}{dt}=20\\pi\\text{ cm}^2/\\text{s}",
    "steps": [
      {
        "title": "Connect area and radius",
        "explanation": "Area depends on the changing radius.",
        "math": "A=\\pi r^2"
      },
      {
        "title": "Differentiate in time",
        "explanation": "The chain rule introduces dr/dt.",
        "math": "\\frac{dA}{dt}=2\\pi r\\frac{dr}{dt}"
      },
      {
        "title": "Evaluate",
        "explanation": "The area increases, so the rate is positive.",
        "math": "\\frac{dA}{dt}=2\\pi(5)(2)=20\\pi\\text{ cm}^2/\\text{s}"
      }
    ],
    "note": "The area increases, so the rate is positive."
  },
  {
    "id": "related-rates-sphere",
    "topic": "related-rates",
    "difficulty": "easy",
    "rule": "related-rates",
    "title": "An inflating balloon",
    "prompt": "A spherical balloon’s radius grows at 0.5 cm/s. How fast does its volume increase at radius 4 cm?",
    "math": "V=\\frac43\\pi r^3",
    "hint": "Differentiate first, then substitute the radius.",
    "answer": "\\frac{dV}{dt}=32\\pi\\text{ cm}^3/\\text{s}",
    "steps": [
      {
        "title": "Model the volume",
        "explanation": "Radius depends on time.",
        "math": "V=\\frac43\\pi r^3"
      },
      {
        "title": "Differentiate",
        "explanation": "Apply the chain rule.",
        "math": "\\frac{dV}{dt}=4\\pi r^2\\frac{dr}{dt}"
      },
      {
        "title": "Substitute",
        "explanation": "Use r = 4 and dr/dt = 0.5.",
        "math": "\\frac{dV}{dt}=4\\pi(4)^2(0.5)=32\\pi\\text{ cm}^3/\\text{s}"
      }
    ],
    "note": "Use r = 4 and dr/dt = 0.5."
  },
  {
    "id": "related-rates-square",
    "topic": "related-rates",
    "difficulty": "easy",
    "rule": "related-rates",
    "title": "An expanding square",
    "prompt": "A square’s side increases at 3 m/s. How fast does its perimeter increase?",
    "math": "P=4s,\\qquad\\frac{ds}{dt}=3\\text{ m/s}",
    "hint": "Differentiate P = 4s with respect to time.",
    "answer": "\\frac{dP}{dt}=12\\text{ m/s}",
    "steps": [
      {
        "title": "Relate the quantities",
        "explanation": "Perimeter is four times the side.",
        "math": "P=4s"
      },
      {
        "title": "Differentiate and substitute",
        "explanation": "This rate does not depend on the side length.",
        "math": "\\frac{dP}{dt}=4\\frac{ds}{dt}=4(3)=12\\text{ m/s}"
      }
    ],
    "note": "This rate does not depend on the side length."
  },
  {
    "id": "related-rates-ladder",
    "topic": "related-rates",
    "difficulty": "medium",
    "rule": "related-rates",
    "title": "The sliding ladder",
    "prompt": "A 10 m ladder leans against a wall. Its foot moves away at 1 m/s. How fast is the top moving when the foot is 6 m from the wall?",
    "math": "x^2+y^2=100",
    "hint": "The length stays constant. First find the height at this instant.",
    "answer": "\\frac{dy}{dt}=-\\frac34\\text{ m/s}",
    "steps": [
      {
        "title": "Find the height",
        "explanation": "Use the fixed ladder length.",
        "math": "y=\\sqrt{100-6^2}=8"
      },
      {
        "title": "Differentiate the constraint",
        "explanation": "Both x and y depend on time.",
        "math": "2x\\frac{dx}{dt}+2y\\frac{dy}{dt}=0"
      },
      {
        "title": "Solve for the rate",
        "explanation": "The negative sign means the top moves downward.",
        "math": "\\frac{dy}{dt}=-\\frac xy\\frac{dx}{dt}=-\\frac68=-\\frac34\\text{ m/s}"
      }
    ],
    "note": "The negative sign means the top moves downward."
  },
  {
    "id": "related-rates-shadow",
    "topic": "related-rates",
    "difficulty": "medium",
    "rule": "related-rates",
    "title": "A moving shadow",
    "prompt": "A 1.8 m tall person walks away from a 6 m lamp at 1.4 m/s. How fast does the tip of their shadow move away from the lamp?",
    "math": "\\frac6{x+s}=\\frac{1.8}s",
    "hint": "Let x be the person’s distance and s the shadow length. The tip is at x + s.",
    "answer": "\\frac{d(x+s)}{dt}=2\\text{ m/s}",
    "steps": [
      {
        "title": "Use similar triangles",
        "explanation": "Cross multiply and solve for shadow length.",
        "math": "6s=1.8(x+s)\\Rightarrow s=\\frac37x"
      },
      {
        "title": "Differentiate",
        "explanation": "The shadow grows at 0.6 m/s.",
        "math": "\\frac{ds}{dt}=\\frac37(1.4)=0.6"
      },
      {
        "title": "Track the tip",
        "explanation": "Add the person’s speed and the shadow growth rate.",
        "math": "\\frac{d(x+s)}{dt}=1.4+0.6=2\\text{ m/s}"
      }
    ],
    "note": "Add the person’s speed and the shadow growth rate."
  },
  {
    "id": "related-rates-ships",
    "topic": "related-rates",
    "difficulty": "medium",
    "rule": "related-rates",
    "title": "Two departing ships",
    "prompt": "At noon two ships leave one port, sailing east at 12 km/h and north at 5 km/h. How fast is their separation growing at 2 p.m.?",
    "math": "z^2=x^2+y^2",
    "hint": "After two hours, the distances from port are 24 km east and 10 km north.",
    "answer": "\\frac{dz}{dt}=13\\text{ km/h}",
    "steps": [
      {
        "title": "Find the distances",
        "explanation": "Use two hours of travel.",
        "math": "x=24,\\quad y=10,\\quad z=\\sqrt{24^2+10^2}=26"
      },
      {
        "title": "Differentiate",
        "explanation": "Apply the chain rule and divide by 2.",
        "math": "z\\frac{dz}{dt}=x\\frac{dx}{dt}+y\\frac{dy}{dt}"
      },
      {
        "title": "Evaluate",
        "explanation": "The separation increases at 13 km/h.",
        "math": "\\frac{dz}{dt}=\\frac{24(12)+10(5)}{26}=13\\text{ km/h}"
      }
    ],
    "note": "The separation increases at 13 km/h."
  },
  {
    "id": "related-rates-cone",
    "topic": "related-rates",
    "difficulty": "hard",
    "rule": "related-rates",
    "title": "Filling a conical tank",
    "prompt": "Water enters a cone-shaped tank (vertex down) at 3 m³/min. The tank is 6 m high with top radius 2 m. How fast does the water rise when it is 3 m deep?",
    "math": "V=\\frac13\\pi r^2h",
    "hint": "Use similar triangles to replace r with h/3 before differentiating.",
    "answer": "\\frac{dh}{dt}=\\frac3\\pi\\text{ m/min}",
    "steps": [
      {
        "title": "Relate radius and depth",
        "explanation": "The water cone and tank are similar.",
        "math": "r/h=2/6\\Rightarrow r=h/3"
      },
      {
        "title": "Use one variable",
        "explanation": "Substitute for the radius.",
        "math": "V=\\frac13\\pi(h/3)^2h=\\frac{\\pi h^3}{27}"
      },
      {
        "title": "Differentiate",
        "explanation": "The inflow rate is known.",
        "math": "\\frac{dV}{dt}=\\frac{\\pi h^2}9\\frac{dh}{dt}"
      },
      {
        "title": "Evaluate",
        "explanation": "At h = 3, the depth increases at about 0.955 m/min.",
        "math": "3=\\pi\\frac{dh}{dt}\\Rightarrow\\frac{dh}{dt}=\\frac3\\pi\\text{ m/min}"
      }
    ],
    "note": "At h = 3, the depth increases at about 0.955 m/min."
  },
  {
    "id": "related-rates-radar",
    "topic": "related-rates",
    "difficulty": "hard",
    "rule": "related-rates",
    "title": "Tracking an aircraft",
    "prompt": "An aircraft flies horizontally away from ground radar at 200 m/s and constant altitude 3,000 m. How fast does its distance from the radar grow at horizontal distance 4,000 m?",
    "math": "s^2=x^2+3000^2",
    "hint": "Altitude is constant. Its time derivative is zero.",
    "answer": "\\frac{ds}{dt}=160\\text{ m/s}",
    "steps": [
      {
        "title": "Find the slant distance",
        "explanation": "Use the right triangle.",
        "math": "s=\\sqrt{4000^2+3000^2}=5000\\text{ m}"
      },
      {
        "title": "Differentiate",
        "explanation": "The fixed altitude contributes zero.",
        "math": "2s\\frac{ds}{dt}=2x\\frac{dx}{dt}"
      },
      {
        "title": "Substitute",
        "explanation": "Slant distance grows more slowly than horizontal distance.",
        "math": "\\frac{ds}{dt}=\\frac{4000}{5000}(200)=160\\text{ m/s}"
      }
    ],
    "note": "Slant distance grows more slowly than horizontal distance."
  },
  {
    "id": "related-rates-trough",
    "topic": "related-rates",
    "difficulty": "hard",
    "rule": "related-rates",
    "title": "Water in a triangular trough",
    "prompt": "A 10 m long trough has triangular cross section 3 m wide at the top and 2 m deep. Water enters at 2 m³/min. How fast does the water rise at depth 1 m?",
    "math": "V=\\frac12wh(10)",
    "hint": "The water width and depth satisfy w/h = 3/2.",
    "answer": "\\frac{dh}{dt}=\\frac2{15}\\text{ m/min}",
    "steps": [
      {
        "title": "Use similar triangles",
        "explanation": "Express width using depth.",
        "math": "w=\\frac32h"
      },
      {
        "title": "Write the volume",
        "explanation": "Multiply triangular area by length.",
        "math": "V=5wh=\\frac{15}2h^2"
      },
      {
        "title": "Differentiate and evaluate",
        "explanation": "At depth 1 m, solve for the rate.",
        "math": "2=15h\\frac{dh}{dt}\\Rightarrow\\frac{dh}{dt}=\\frac2{15}\\text{ m/min}"
      }
    ],
    "note": "At depth 1 m, solve for the rate."
  },
  {
    "id": "curve-sketching-parabola",
    "topic": "curve-sketching",
    "difficulty": "easy",
    "rule": "curve-sketching",
    "title": "Meet the turning point",
    "prompt": "Find the intercepts, vertex, intervals of increase and decrease, and concavity. Use them to sketch the curve.",
    "math": "f(x)=x^2-4x+3",
    "hint": "Solve f′ = 0, then inspect the sign of f″.",
    "answer": "\\text{Minimum }(2,-1);\\quad\\text{concave up on }\\mathbb R",
    "steps": [
      {
        "title": "Find intercepts",
        "explanation": "Domain ℝ. Intercepts: (1,0), (3,0), (0,3).",
        "math": "f=(x-1)(x-3)"
      },
      {
        "title": "Find the vertex",
        "explanation": "Decreasing on (−∞,2), increasing on (2,∞).",
        "math": "f'=2x-4=0\\Rightarrow x=2,\\quad f(2)=-1"
      },
      {
        "title": "Describe the shape",
        "explanation": "Concave up everywhere. No inflection points or asymptotes; both ends tend to +∞.",
        "math": "f''=2>0"
      }
    ],
    "note": "Concave up everywhere. No inflection points or asymptotes; both ends tend to +∞."
  },
  {
    "id": "curve-sketching-cubic",
    "topic": "curve-sketching",
    "difficulty": "easy",
    "rule": "curve-sketching",
    "title": "A cubic at the origin",
    "prompt": "Find intercepts, monotonicity, concavity, and inflection points, then describe the sketch.",
    "math": "f(x)=x^3",
    "hint": "A zero derivative need not indicate an extremum.",
    "answer": "\\text{Inflection }(0,0);\\quad\\text{increasing on }\\mathbb R",
    "steps": [
      {
        "title": "Differentiate twice",
        "explanation": "Domain ℝ; the only intercept is (0,0).",
        "math": "f'=3x^2,\\quad f''=6x"
      },
      {
        "title": "Check monotonicity",
        "explanation": "Positive slope on both sides of zero: no local extremum.",
        "math": "f'>0\\text{ for }x\\ne0"
      },
      {
        "title": "Read concavity",
        "explanation": "Concave down for x < 0 and up for x > 0. No asymptotes; left end falls to −∞, right end rises to +∞.",
        "math": "f''(0)=0,\\quad f(0)=0"
      }
    ],
    "note": "Concave down for x < 0 and up for x > 0. No asymptotes; left end falls to −∞, right end rises to +∞."
  },
  {
    "id": "curve-sketching-negative-parabola",
    "topic": "curve-sketching",
    "difficulty": "easy",
    "rule": "curve-sketching",
    "title": "An upside-down parabola",
    "prompt": "Find intercepts and the maximum, then describe monotonicity, concavity, and end behavior.",
    "math": "f(x)=4-x^2",
    "hint": "At a maximum, the slope changes from positive to negative.",
    "answer": "\\text{Maximum }(0,4);\\quad\\text{concave down on }\\mathbb R",
    "steps": [
      {
        "title": "Find intercepts",
        "explanation": "Domain ℝ. Intercepts: (−2,0), (2,0), (0,4).",
        "math": "4-x^2=0\\Rightarrow x=\\pm2"
      },
      {
        "title": "Find the maximum",
        "explanation": "Increasing for x < 0, decreasing for x > 0.",
        "math": "f'=-2x=0\\Rightarrow x=0"
      },
      {
        "title": "Describe the shape",
        "explanation": "Concave down everywhere, with no inflections or asymptotes. Both ends tend to −∞.",
        "math": "f''=-2<0"
      }
    ],
    "note": "Concave down everywhere, with no inflections or asymptotes. Both ends tend to −∞."
  },
  {
    "id": "curve-sketching-turning-cubic",
    "topic": "curve-sketching",
    "difficulty": "medium",
    "rule": "curve-sketching",
    "title": "Two turns, one curve",
    "prompt": "Analyze domain, intercepts, extrema, monotonicity, concavity, and end behavior.",
    "math": "f(x)=x^3-3x",
    "hint": "Factor f′ and inspect its signs around −1 and 1.",
    "answer": "\\text{Local max }(-1,2),\\quad\\text{local min }(1,-2),\\quad\\text{inflection }(0,0)",
    "steps": [
      {
        "title": "Find the basics",
        "explanation": "Domain ℝ; x-intercepts at 0 and ±√3, y-intercept at zero.",
        "math": "f=x(x^2-3),\\quad f'=3x^2-3,\\quad f''=6x"
      },
      {
        "title": "Classify critical points",
        "explanation": "Increasing on (−∞,−1) and (1,∞), decreasing on (−1,1).",
        "math": "f(-1)=2,\\quad f(1)=-2"
      },
      {
        "title": "Complete the sketch",
        "explanation": "Concave down for x < 0, up for x > 0. No asymptotes; left end falls to −∞ and right end rises to +∞.",
        "math": "f''(0)=0,\\quad f(0)=0"
      }
    ],
    "note": "Concave down for x < 0, up for x > 0. No asymptotes; left end falls to −∞ and right end rises to +∞."
  },
  {
    "id": "curve-sketching-rational",
    "topic": "curve-sketching",
    "difficulty": "medium",
    "rule": "curve-sketching",
    "title": "A curve with a gap",
    "prompt": "Analyze domain, intercepts, asymptotes, extrema, monotonicity, and concavity.",
    "math": "f(x)=x+\\frac1x",
    "hint": "Split both sign charts at the excluded point x = 0.",
    "answer": "\\text{Local max }(-1,-2),\\quad\\text{local min }(1,2);\\quad x=0,\\ y=x\\text{ asymptotes}",
    "steps": [
      {
        "title": "Domain and asymptotes",
        "explanation": "x ≠ 0. No real intercepts. At zero the left branch tends to −∞ and the right to +∞. At infinity the graph follows y = x.",
        "math": "f-x=1/x\\to0\\quad(|x|\\to\\infty)"
      },
      {
        "title": "Find turning points",
        "explanation": "Increasing on (−∞,−1) and (1,∞); decreasing on (−1,0) and (0,1).",
        "math": "f'=1-1/x^2=0\\Rightarrow x=\\pm1"
      },
      {
        "title": "Read concavity",
        "explanation": "Concave down for x < 0 and up for x > 0. Zero is excluded, so it is not an inflection.",
        "math": "f''=2/x^3"
      }
    ],
    "note": "Concave down for x < 0 and up for x > 0. Zero is excluded, so it is not an inflection."
  },
  {
    "id": "curve-sketching-gaussian",
    "topic": "curve-sketching",
    "difficulty": "medium",
    "rule": "curve-sketching",
    "title": "The bell-shaped curve",
    "prompt": "Find domain, intercepts, extrema, monotonicity, concavity, and asymptotes.",
    "math": "f(x)=e^{-x^2}",
    "hint": "The exponential is positive, so polynomial factors determine derivative signs.",
    "answer": "\\text{Maximum }(0,1);\\quad\\text{inflections }(\\pm1/\\sqrt2,e^{-1/2})",
    "steps": [
      {
        "title": "Basic features",
        "explanation": "Domain ℝ, range (0,1]. Only y-intercept (0,1). Horizontal asymptote y = 0 at both ends.",
        "math": "f'=-2xe^{-x^2}"
      },
      {
        "title": "Find the maximum",
        "explanation": "Increasing on (−∞,0), decreasing on (0,∞).",
        "math": "f'=0\\Rightarrow x=0,\\quad f(0)=1"
      },
      {
        "title": "Find inflections",
        "explanation": "Concave down between ±1/√2, up outside.",
        "math": "f''=(4x^2-2)e^{-x^2}=0\\Rightarrow x=\\pm1/\\sqrt2"
      }
    ],
    "note": "Concave down between ±1/√2, up outside."
  },
  {
    "id": "curve-sketching-log-over-x",
    "topic": "curve-sketching",
    "difficulty": "hard",
    "rule": "curve-sketching",
    "title": "When a logarithm turns",
    "prompt": "Give a complete analysis: domain, intercepts, limits, extrema, monotonicity, concavity, and inflection points.",
    "math": "f(x)=\\frac{\\ln x}x",
    "hint": "Use the quotient rule twice. Roots of f′ and f″ have different jobs.",
    "answer": "\\text{Maximum }(e,1/e);\\quad\\text{inflection }(e^{3/2},3/(2e^{3/2}))",
    "steps": [
      {
        "title": "Domain and limits",
        "explanation": "Domain x > 0; intercept (1,0), no y-intercept. Vertical asymptote x = 0; horizontal asymptote y = 0 as x → ∞.",
        "math": "\\lim_{x\\to0^+}f=-\\infty,\\quad\\lim_{x\\to\\infty}f=0"
      },
      {
        "title": "Find the maximum",
        "explanation": "Increasing on (0,e), decreasing on (e,∞).",
        "math": "f'=\\frac{1-\\ln x}{x^2}=0\\Rightarrow x=e,\\quad f(e)=1/e"
      },
      {
        "title": "Analyze concavity",
        "explanation": "Concave down on (0,e^(3/2)), up on (e^(3/2),∞).",
        "math": "f''=\\frac{2\\ln x-3}{x^3}=0\\Rightarrow x=e^{3/2}"
      },
      {
        "title": "Locate the inflection",
        "explanation": "The second derivative changes sign here.",
        "math": "\\left(e^{3/2},\\frac3{2e^{3/2}}\\right)"
      }
    ],
    "note": "The second derivative changes sign here."
  },
  {
    "id": "curve-sketching-quartic",
    "topic": "curve-sketching",
    "difficulty": "hard",
    "rule": "curve-sketching",
    "title": "The double-well curve",
    "prompt": "Find all intercepts, extrema, inflection points, monotonicity, concavity, and end behavior.",
    "math": "f(x)=x^4-4x^2",
    "hint": "There are three stationary points and two inflection points.",
    "answer": "\\text{Minima }(\\pm\\sqrt2,-4);\\quad\\text{local max }(0,0);\\quad\\text{inflections }(\\pm\\sqrt{2/3},-20/9)",
    "steps": [
      {
        "title": "Intercepts and critical points",
        "explanation": "Domain ℝ, even symmetry; intercepts at −2, 0, 2.",
        "math": "f=x^2(x-2)(x+2),\\quad f'=4x(x^2-2)"
      },
      {
        "title": "Classify extrema",
        "explanation": "Decreasing on (−∞,−√2) and (0,√2); increasing on (−√2,0) and (√2,∞).",
        "math": "f(\\pm\\sqrt2)=-4,\\quad f(0)=0"
      },
      {
        "title": "Find inflections",
        "explanation": "Concave down between ±√(2/3), up outside.",
        "math": "f''=12x^2-8=0\\Rightarrow x=\\pm\\sqrt{2/3},\\quad f=-20/9"
      },
      {
        "title": "End behavior",
        "explanation": "Both minima are absolute. The central maximum is local. There are no asymptotes.",
        "math": "\\lim_{x\\to\\pm\\infty}f=+\\infty"
      }
    ],
    "note": "Both minima are absolute. The central maximum is local. There are no asymptotes."
  },
  {
    "id": "curve-sketching-rational-peaks",
    "topic": "curve-sketching",
    "difficulty": "hard",
    "rule": "curve-sketching",
    "title": "Across two asymptotes",
    "prompt": "Analyze domain, intercepts, extrema, asymptotes, monotonicity, and concavity.",
    "math": "f(x)=\\frac{x^2}{x^2-1}",
    "hint": "A concavity change across an asymptote is not an inflection point.",
    "answer": "\\text{Local max }(0,0);\\quad x=\\pm1,\\ y=1\\text{ asymptotes};\\quad\\text{no inflections}",
    "steps": [
      {
        "title": "Domain and asymptotes",
        "explanation": "Exclude ±1. Only intercept (0,0). Outer sides of the vertical asymptotes tend to +∞, inner sides to −∞.",
        "math": "f=1+\\frac1{x^2-1},\\quad\\lim_{x\\to\\pm\\infty}f=1"
      },
      {
        "title": "Monotonicity",
        "explanation": "Increasing on (−∞,−1) and (−1,0); decreasing on (0,1) and (1,∞). Local maximum at (0,0).",
        "math": "f'=-\\frac{2x}{(x^2-1)^2}"
      },
      {
        "title": "Concavity",
        "explanation": "Concave up for |x| > 1, down on (−1,1). The numerator is strictly positive.",
        "math": "f''=\\frac{2(3x^2+1)}{(x^2-1)^3}"
      },
      {
        "title": "Finish the sketch",
        "explanation": "No inflections: ±1 are excluded. There are no absolute extrema.",
        "math": "\\text{No inflection points}"
      }
    ],
    "note": "No inflections: ±1 are excluded. There are no absolute extrema."
  }
];
export function workedSolution(problem:Problem):Solution {
 const rule = rules.find(r => r.id === problem.rule);
 return {
 steps:problem.steps ?? [
 {title:"Choose the rule",explanation:rule?.description ?? problem.hint,math:rule?.formula ?? ""},
 {title:"Apply it to the function",explanation:problem.note,math:problem.math},
 {title:"Write the result",explanation:"Preserve the original domain restrictions when simplifying.",math:problem.answer}
 ],
 answer:problem.answer,
 takeaway:problem.topic === "related-rates" ? "Differentiate before substituting values. Keep the units and interpret the sign."
 : problem.topic === "curve-sketching" ? "The first derivative gives direction; the second gives shape. A point outside the domain cannot be an inflection."
 : rule?.description ?? problem.hint
 };
}
