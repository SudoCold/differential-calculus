import katex from "katex";

export function MathText({ value, block = false }: { value: string; block?: boolean }) {
  const html = katex.renderToString(value, {
    displayMode: block, throwOnError: false, strict: "ignore",
    trust: false, output: "htmlAndMathml", maxExpand: 100,
  });
  return <span className={block ? "math-block" : "math-inline"} dangerouslySetInnerHTML={{ __html: html }} />;
}
