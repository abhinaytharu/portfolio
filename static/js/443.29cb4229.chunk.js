"use strict";(self.webpackChunkanimated_resume=self.webpackChunkanimated_resume||[]).push([[443],{443:(e,t,r)=>{r.r(t),r.d(t,{default:()=>E});var i=r(43),o=r(464),n=r(487),s=r(546),a=r(910),c=r(929),l=r(892),d=r(579);const p=o.Ay.div`
  max-width: 1200px;
  margin: 0 auto;
`,m=o.Ay.div`
  text-align: center;
  margin-bottom: 4rem;
`,h=o.Ay.h2`
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
`,u=o.Ay.p`
  color: var(--text-muted);
  font-size: 1.1rem;
`,f=o.Ay.div`
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 4rem;
  flex-wrap: wrap;
`,x=o.Ay.button`
  padding: 10px 20px;
  border-radius: 12px;
  border: 1px solid var(--border-light);
  background: ${e=>e.active?"var(--primary)":"var(--bg-surface)"};
  color: ${e=>e.active?"white":"var(--text-muted)"};
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition-smooth);

  &:hover {
    border-color: var(--primary);
    color: var(--text-main);
  }
`,g=(0,o.Ay)(n.P.div)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 2rem;
`,y=(0,o.Ay)(n.P.div)`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
`,v=o.Ay.div`
  height: 180px;
  background: var(--bg-surface);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3.5rem;
  border-bottom: 1px solid var(--border-light);
`,b=o.Ay.div`
  padding: 2rem;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
`,j=o.Ay.h3`
  font-size: 1.4rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
`,w=o.Ay.p`
  color: var(--text-muted);
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`,A=o.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2rem;
`,P=o.Ay.span`
  font-size: 0.75rem;
  padding: 4px 10px;
  background: var(--bg-surface);
  border: 1px solid var(--border-light);
  border-radius: 6px;
  color: var(--text-muted);
`,C=o.Ay.div`
  display: flex;
  gap: 1rem;
  margin-top: auto;
`,k=o.Ay.a`
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: var(--text-main);
  font-weight: 500;
  opacity: 0.8;
  transition: var(--transition-smooth);

  &:hover {
    opacity: 1;
    color: var(--primary);
  }
`;const E=function(){const[e,t]=(0,i.useState)("all"),r=[{id:1,title:"BabyBot Voice Assistant",desc:"Self-learning AI voice assistant with persistent memory and adaptive NLP capabilities.",cat:"ai",tech:["Python","NLP","TensorFlow","PyAudio"],icon:"\ud83e\udd16"},{id:2,title:"Cosmic Portfolio",desc:"A high-performance cinematic portfolio with Framer Motion and modern glassmorphism.",cat:"web",tech:["React","Framer Motion","Styled Components"],icon:"\ud83c\udf0c"},{id:3,title:"Smart Audio YT",desc:"Desktop wrapper for YouTube focused on audio-only streaming and background play.",cat:"desktop",tech:["Electron","TypeScript","YouTube Core"],icon:"\ud83c\udfb5"},{id:4,title:"HTML Physics Labs",desc:"Interactive education tool for demonstrating complex physics concepts like electromagnetism.",cat:"web",tech:["HTML5","Canvas","JavaScript"],icon:"\u26a1"}],o="all"===e?r:r.filter(t=>t.cat===e);return(0,d.jsxs)(p,{children:[(0,d.jsxs)(m,{children:[(0,d.jsx)(h,{className:"accent-gradient",children:"Featured Work"}),(0,d.jsx)(u,{children:"Selection of my favorite experiments and projects"})]}),(0,d.jsx)(f,{children:[{id:"all",label:"All"},{id:"web",label:"Web"},{id:"ai",label:"AI & Bots"},{id:"desktop",label:"Desktop"}].map(r=>(0,d.jsx)(x,{active:e===r.id,onClick:()=>t(r.id),children:r.label},r.id))}),(0,d.jsx)(g,{layout:!0,children:(0,d.jsx)(s.N,{mode:"popLayout",children:o.map(e=>(0,d.jsxs)(y,{layout:!0,initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},exit:{opacity:0,scale:.9},transition:{duration:.4},className:"glass-card",children:[(0,d.jsx)(v,{children:(0,d.jsx)(n.P.div,{whileHover:{scale:1.2,rotate:10},children:e.icon})}),(0,d.jsxs)(b,{children:[(0,d.jsx)(j,{children:e.title}),(0,d.jsx)(w,{children:e.desc}),(0,d.jsx)(A,{children:e.tech.map((e,t)=>(0,d.jsx)(P,{children:e},t))}),(0,d.jsxs)(C,{children:[(0,d.jsxs)(k,{href:"#",children:[(0,d.jsx)(a.g,{icon:l.Vz1})," Code"]}),(0,d.jsxs)(k,{href:"#",children:[(0,d.jsx)(a.g,{icon:c.AaJ})," Demo"]})]})]})]},e.id))})})]})}},546:(e,t,r)=>{r.d(t,{N:()=>y});var i=r(579),o=r(43),n=r(190),s=r(930),a=r(293),c=r(674),l=r(676),d=r(51);class p extends o.Component{getSnapshotBeforeUpdate(e){const t=this.props.childRef.current;if(t&&e.isPresent&&!this.props.isPresent){const e=t.offsetParent,r=(0,l.s)(e)&&e.offsetWidth||0,i=this.props.sizeRef.current;i.height=t.offsetHeight||0,i.width=t.offsetWidth||0,i.top=t.offsetTop,i.left=t.offsetLeft,i.right=r-i.width-i.left}return null}componentDidUpdate(){}render(){return this.props.children}}function m(e){let{children:t,isPresent:r,anchorX:n,root:s}=e;const a=(0,o.useId)(),c=(0,o.useRef)(null),l=(0,o.useRef)({width:0,height:0,top:0,left:0,right:0}),{nonce:m}=(0,o.useContext)(d.Q);return(0,o.useInsertionEffect)(()=>{const{width:e,height:t,top:i,left:o,right:d}=l.current;if(r||!c.current||!e||!t)return;const p="left"===n?`left: ${o}`:`right: ${d}`;c.current.dataset.motionPopId=a;const h=document.createElement("style");m&&(h.nonce=m);const u=s??document.head;return u.appendChild(h),h.sheet&&h.sheet.insertRule(`\n          [data-motion-pop-id="${a}"] {\n            position: absolute !important;\n            width: ${e}px !important;\n            height: ${t}px !important;\n            ${p}px !important;\n            top: ${i}px !important;\n          }\n        `),()=>{u.removeChild(h),u.contains(h)&&u.removeChild(h)}},[r]),(0,i.jsx)(p,{isPresent:r,childRef:c,sizeRef:l,children:o.cloneElement(t,{ref:c})})}const h=e=>{let{children:t,initial:r,isPresent:n,onExitComplete:a,custom:l,presenceAffectsLayout:d,mode:p,anchorX:h,root:f}=e;const x=(0,s.M)(u),g=(0,o.useId)();let y=!0,v=(0,o.useMemo)(()=>(y=!1,{id:g,initial:r,isPresent:n,custom:l,onExitComplete:e=>{x.set(e,!0);for(const t of x.values())if(!t)return;a&&a()},register:e=>(x.set(e,!1),()=>x.delete(e))}),[n,x,a]);return d&&y&&(v={...v}),(0,o.useMemo)(()=>{x.forEach((e,t)=>x.set(t,!1))},[n]),o.useEffect(()=>{!n&&!x.size&&a&&a()},[n]),"popLayout"===p&&(t=(0,i.jsx)(m,{isPresent:n,anchorX:h,root:f,children:t})),(0,i.jsx)(c.t.Provider,{value:v,children:t})};function u(){return new Map}var f=r(917);const x=e=>e.key||"";function g(e){const t=[];return o.Children.forEach(e,e=>{(0,o.isValidElement)(e)&&t.push(e)}),t}const y=e=>{let{children:t,custom:r,initial:c=!0,onExitComplete:l,presenceAffectsLayout:d=!0,mode:p="sync",propagate:m=!1,anchorX:u="left",root:y}=e;const[v,b]=(0,f.xQ)(m),j=(0,o.useMemo)(()=>g(t),[t]),w=m&&!v?[]:j.map(x),A=(0,o.useRef)(!0),P=(0,o.useRef)(j),C=(0,s.M)(()=>new Map),[k,E]=(0,o.useState)(j),[L,z]=(0,o.useState)(j);(0,a.E)(()=>{A.current=!1,P.current=j;for(let e=0;e<L.length;e++){const t=x(L[e]);w.includes(t)?C.delete(t):!0!==C.get(t)&&C.set(t,!1)}},[L,w.length,w.join("-")]);const M=[];if(j!==k){let e=[...j];for(let t=0;t<L.length;t++){const r=L[t],i=x(r);w.includes(i)||(e.splice(t,0,r),M.push(r))}return"wait"===p&&M.length&&(e=M),z(g(e)),E(j),null}const{forceRender:R}=(0,o.useContext)(n.L);return(0,i.jsx)(i.Fragment,{children:L.map(e=>{const t=x(e),o=!(m&&!v)&&(j===L||w.includes(t));return(0,i.jsx)(h,{isPresent:o,initial:!(A.current&&!c)&&void 0,custom:r,presenceAffectsLayout:d,mode:p,root:y,onExitComplete:o?void 0:()=>{if(!C.has(t))return;C.set(t,!0);let e=!0;C.forEach(t=>{t||(e=!1)}),e&&(R?.(),z(P.current),m&&b?.(),l&&l())},anchorX:u,children:e},t)})})}}}]);
//# sourceMappingURL=443.29cb4229.chunk.js.map