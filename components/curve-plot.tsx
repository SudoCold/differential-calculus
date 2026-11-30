"use client";
import { useId, useState } from "react";
import { TrendingUp } from "lucide-react";
type Curve = { f: (x:number)=>number; df:(x:number)=>number; x:[number,number]; y:[number,number]; cuts?:number[]; horizontal?:number[] };
const curves: Record<string,Curve> = {
 "curve-sketching-parabola":{f:x=>x*x-4*x+3,df:x=>2*x-4,x:[-1,5],y:[-2,8]},
 "curve-sketching-cubic":{f:x=>x*x*x,df:x=>3*x*x,x:[-2.4,2.4],y:[-8,8]},
 "curve-sketching-negative-parabola":{f:x=>4-x*x,df:x=>-2*x,x:[-3,3],y:[-6,5]},
 "curve-sketching-turning-cubic":{f:x=>x*x*x-3*x,df:x=>3*x*x-3,x:[-2.8,2.8],y:[-8,8]},
 "curve-sketching-rational":{f:x=>x+1/x,df:x=>1-1/(x*x),x:[-4,4],y:[-7,7],cuts:[0]},
 "curve-sketching-gaussian":{f:x=>Math.exp(-x*x),df:x=>-2*x*Math.exp(-x*x),x:[-3,3],y:[-.2,1.3],horizontal:[0]},
 "curve-sketching-log-over-x":{f:x=>Math.log(x)/x,df:x=>(1-Math.log(x))/(x*x),x:[.04,8],y:[-1.5,.6],horizontal:[0]},
 "curve-sketching-quartic":{f:x=>x**4-4*x*x,df:x=>4*x**3-8*x,x:[-2.5,2.5],y:[-6,15]},
 "curve-sketching-rational-peaks":{f:x=>x*x/(x*x-1),df:x=>-2*x/(x*x-1)**2,x:[-4,4],y:[-6,6],cuts:[-1,1],horizontal:[1]},
};
export function CurvePlot({problemId}:{problemId:string}){
 const [slope,setSlope]=useState(false);
 const clip=useId().replaceAll(":","");
 const curve=curves[problemId];
 if(!curve)return null;
 const W=620,H=290,L=42,R=18,T=16,B=32;
 const px=(x:number)=>L+(x-curve.x[0])/(curve.x[1]-curve.x[0])*(W-L-R);
 const py=(y:number)=>H-B-(y-curve.y[0])/(curve.y[1]-curve.y[0])*(H-T-B);
 function path(fn:(x:number)=>number){
  let d="",pen=false,prev=curve.x[0];
  for(let i=0;i<=650;i++){
   const x=curve.x[0]+i/650*(curve.x[1]-curve.x[0]),y=fn(x);
   if(!Number.isFinite(y)||(curve.cuts??[]).some(c=>prev<=c&&x>=c)){pen=false;prev=x;continue;}
   const sy=Math.max(-H*3,Math.min(H*4,py(y)));
   d+=(pen?"L":"M")+px(x).toFixed(2)+","+sy.toFixed(2);
   pen=true;prev=x;
  }return d;
 }
 const xticks=Array.from({length:7},(_,i)=>curve.x[0]+i/6*(curve.x[1]-curve.x[0]));
 const yticks=Array.from({length:5},(_,i)=>curve.y[0]+i/4*(curve.y[1]-curve.y[0]));
 const label=(n:number)=>Number(n.toFixed(1)).toString();
 const ax=Math.min(W-R,Math.max(L,px(0))),ay=Math.min(H-B,Math.max(T,py(0)));
 return <figure className="curve-figure">
  <div className="curve-toolbar"><span><TrendingUp size={15} aria-hidden="true"/> See the shape</span><button aria-pressed={slope} onClick={()=>setSlope(v=>!v)}>{slope?"Hide":"Show"} slope f′</button></div>
  <svg viewBox={"0 0 "+W+" "+H} role="img" aria-label={"Graph of the problem’s function"+(slope?" with its first derivative shown as a dashed orange line":"")}>
   <defs><clipPath id={clip}><rect x={L} y={T} width={W-L-R} height={H-T-B}/></clipPath></defs>
   {xticks.map((x,i)=><g key={"x"+i}><line x1={px(x)} x2={px(x)} y1={T} y2={H-B} stroke="#e8e2ee"/><text x={px(x)} y={H-10} textAnchor="middle" fill="#73677e" fontSize="10">{label(x)}</text></g>)}
   {yticks.map((y,i)=><g key={"y"+i}><line x1={L} x2={W-R} y1={py(y)} y2={py(y)} stroke="#e8e2ee"/><text x={L-9} y={py(y)+3} textAnchor="end" fill="#73677e" fontSize="10">{label(y)}</text></g>)}
   <line x1={ax} x2={ax} y1={T} y2={H-B} stroke="#bbb0c7"/><line x1={L} x2={W-R} y1={ay} y2={ay} stroke="#bbb0c7"/>
   <g clipPath={"url(#"+clip+")"}>
    {(curve.cuts??[]).map(x=><line key={x} x1={px(x)} x2={px(x)} y1={T} y2={H-B} stroke="#b49fc9" strokeDasharray="4 5"/>)}
    {(curve.horizontal??[]).map(y=><line key={y} x1={L} x2={W-R} y1={py(y)} y2={py(y)} stroke="#b49fc9" strokeDasharray="4 5"/>)}
    <path d={path(curve.f)} fill="none" stroke="#7456bf" strokeWidth="2.5"/>
    {slope&&<path d={path(curve.df)} fill="none" stroke="#a96d36" strokeWidth="1.8" strokeDasharray="6 5"/>}
   </g>
  </svg>
  <figcaption><span className="curve-legend-line"/> Function f(x){slope&&<><span className="curve-legend-line slope-line"/> Slope f′(x)</>}<span>Sketch window · not the full domain</span></figcaption>
 </figure>;
}
