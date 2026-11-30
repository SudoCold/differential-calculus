import bank0 from "./problems/power.json";
import bank1 from "./problems/constant.json";
import bank2 from "./problems/linearity.json";
import bank3 from "./problems/product.json";
import bank4 from "./problems/quotient.json";
import bank5 from "./problems/chain.json";
import bank6 from "./problems/exponential.json";
import bank7 from "./problems/logarithmic.json";
import bank8 from "./problems/trig.json";
import bank9 from "./problems/inverse-trig.json";
import bank10 from "./problems/hyperbolic.json";
import bank11 from "./problems/inverse-hyperbolic.json";
import bank12 from "./problems/implicit.json";
import bank13 from "./problems/log-diff.json";
import bank14 from "./problems/parametric.json";
import bank15 from "./problems/inverse-function.json";
import bank16 from "./problems/higher-order.json";
import bank17 from "./problems/definition.json";
import bank18 from "./problems/related-rates.json";
import bank19 from "./problems/curve-sketching.json";
export type Topic = "differentiation" | "related-rates" | "curve-sketching";
export type Difficulty = "easy" | "medium" | "hard";
export type Step = {title:string; explanation:string; math:string};
export type Solution = {steps:Step[]; answer:string; takeaway:string};
export type Problem = {id:string; topic:Topic; difficulty:Difficulty; rule:string; title:string; prompt:string; math:string; hint:string; answer:string; note:string; steps:Step[]};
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
export const problems: Problem[] = [...bank0,...bank1,...bank2,...bank3,...bank4,...bank5,...bank6,...bank7,...bank8,...bank9,...bank10,...bank11,...bank12,...bank13,...bank14,...bank15,...bank16,...bank17,...bank18,...bank19] as Problem[];
export function workedSolution(problem: Problem): Solution {
 const rule = rules.find(r=>r.id === problem.rule);
 return {steps:problem.steps,answer:problem.answer,takeaway:problem.topic === "related-rates" ? "Differentiate before substituting values. Keep the units and interpret the sign." : problem.topic === "curve-sketching" ? "The first derivative gives direction; the second gives shape. A point outside the domain cannot be an inflection." : rule?.description ?? problem.hint};
}
