"use strict";(self.webpackChunkanimated_resume=self.webpackChunkanimated_resume||[]).push([[57],{57:(e,t,r)=>{r.r(t),r.d(t,{default:()=>k});var n=r(43),i=r(464),o=r(487),s=r(546),a=r(910),l=r(929),c=r(892),d=r(579);const u=i.Ay.div`
  max-width: 1000px;
  margin: 0 auto;
`,h=i.Ay.div`
  text-align: center;
  margin-bottom: 4rem;
`,p=i.Ay.h2`
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
`,m=i.Ay.p`
  color: var(--text-muted);
  font-size: 1.1rem;
`,f=i.Ay.div`
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 3rem;

  @media (max-width: 868px) {
    grid-template-columns: 1fr;
  }
`,x=i.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`,g=(0,i.Ay)(o.P.div)`
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1.25rem;
`,y=i.Ay.div`
  width: 50px;
  height: 50px;
  border-radius: 12px;
  background: var(--primary-glow);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
  font-size: 1.2rem;
`,b=i.Ay.div``,v=i.Ay.p`
  font-size: 0.8rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 1px;
`,j=i.Ay.p`
  font-weight: 600;
`,w=i.Ay.div`
  padding: 2.5rem;
`,A=i.Ay.div`
  margin-bottom: 1.5rem;
`,E=i.Ay.label`
  display: block;
  font-size: 0.9rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
  color: var(--text-muted);
`,C=i.Ay.input`
  width: 100%;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border-light);
  border-radius: 10px;
  color: var(--text-main);
  font-family: inherit;
  transition: var(--transition-smooth);

  &:focus {
    outline: none;
    border-color: var(--primary);
    background: rgba(255, 255, 255, 0.05);
  }
`,P=i.Ay.textarea`
  width: 100%;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border-light);
  border-radius: 10px;
  color: var(--text-main);
  font-family: inherit;
  min-height: 120px;
  resize: vertical;
  transition: var(--transition-smooth);

  &:focus {
    outline: none;
    border-color: var(--primary);
    background: rgba(255, 255, 255, 0.05);
  }
`;const k=function(){const[e,t]=(0,n.useState)(!1),r=[{icon:l.y_8,label:"Email",value:"abhinaytharu5@gmail.com"},{icon:c.Vz1,label:"GitHub",value:"@abhinaytharu"},{icon:c.B4m,label:"YouTube",value:"@eliteabhinay"}];return(0,d.jsxs)(u,{children:[(0,d.jsxs)(h,{children:[(0,d.jsx)(p,{className:"accent-gradient",children:"Get In Touch"}),(0,d.jsx)(m,{children:"Let's discuss new projects or opportunities"})]}),(0,d.jsxs)(f,{children:[(0,d.jsx)(x,{children:r.map((e,t)=>(0,d.jsxs)(g,{className:"glass-card",whileHover:{x:10},children:[(0,d.jsx)(y,{children:(0,d.jsx)(a.g,{icon:e.icon})}),(0,d.jsxs)(b,{children:[(0,d.jsx)(v,{children:e.label}),(0,d.jsx)(j,{children:e.value})]})]},t))}),(0,d.jsx)(w,{className:"glass-card",children:(0,d.jsxs)("form",{onSubmit:e=>{e.preventDefault(),t(!0),setTimeout(()=>t(!1),3e3)},children:[(0,d.jsxs)(A,{children:[(0,d.jsx)(E,{children:"Full Name"}),(0,d.jsx)(C,{type:"text",placeholder:"John Doe",required:!0})]}),(0,d.jsxs)(A,{children:[(0,d.jsx)(E,{children:"Email Address"}),(0,d.jsx)(C,{type:"email",placeholder:"john@example.com",required:!0})]}),(0,d.jsxs)(A,{children:[(0,d.jsx)(E,{children:"Message"}),(0,d.jsx)(P,{placeholder:"Tell me about your project...",required:!0})]}),(0,d.jsx)(s.N,{mode:"wait",children:e?(0,d.jsx)(o.P.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},style:{color:"#10b981",fontWeight:600,textAlign:"center"},children:"Message Sent Successfully!"}):(0,d.jsxs)("button",{type:"submit",className:"btn-premium btn-primary",style:{width:"100%",justifyContent:"center"},children:[(0,d.jsx)(a.g,{icon:l.isI}),"Send Message"]})})]})})]})]})}},546:(e,t,r)=>{r.d(t,{N:()=>y});var n=r(579),i=r(43),o=r(190),s=r(930),a=r(293),l=r(674),c=r(676),d=r(51);class u extends i.Component{getSnapshotBeforeUpdate(e){const t=this.props.childRef.current;if(t&&e.isPresent&&!this.props.isPresent){const e=t.offsetParent,r=(0,c.s)(e)&&e.offsetWidth||0,n=this.props.sizeRef.current;n.height=t.offsetHeight||0,n.width=t.offsetWidth||0,n.top=t.offsetTop,n.left=t.offsetLeft,n.right=r-n.width-n.left}return null}componentDidUpdate(){}render(){return this.props.children}}function h(e){let{children:t,isPresent:r,anchorX:o,root:s}=e;const a=(0,i.useId)(),l=(0,i.useRef)(null),c=(0,i.useRef)({width:0,height:0,top:0,left:0,right:0}),{nonce:h}=(0,i.useContext)(d.Q);return(0,i.useInsertionEffect)(()=>{const{width:e,height:t,top:n,left:i,right:d}=c.current;if(r||!l.current||!e||!t)return;const u="left"===o?`left: ${i}`:`right: ${d}`;l.current.dataset.motionPopId=a;const p=document.createElement("style");h&&(p.nonce=h);const m=s??document.head;return m.appendChild(p),p.sheet&&p.sheet.insertRule(`\n          [data-motion-pop-id="${a}"] {\n            position: absolute !important;\n            width: ${e}px !important;\n            height: ${t}px !important;\n            ${u}px !important;\n            top: ${n}px !important;\n          }\n        `),()=>{m.removeChild(p),m.contains(p)&&m.removeChild(p)}},[r]),(0,n.jsx)(u,{isPresent:r,childRef:l,sizeRef:c,children:i.cloneElement(t,{ref:l})})}const p=e=>{let{children:t,initial:r,isPresent:o,onExitComplete:a,custom:c,presenceAffectsLayout:d,mode:u,anchorX:p,root:f}=e;const x=(0,s.M)(m),g=(0,i.useId)();let y=!0,b=(0,i.useMemo)(()=>(y=!1,{id:g,initial:r,isPresent:o,custom:c,onExitComplete:e=>{x.set(e,!0);for(const t of x.values())if(!t)return;a&&a()},register:e=>(x.set(e,!1),()=>x.delete(e))}),[o,x,a]);return d&&y&&(b={...b}),(0,i.useMemo)(()=>{x.forEach((e,t)=>x.set(t,!1))},[o]),i.useEffect(()=>{!o&&!x.size&&a&&a()},[o]),"popLayout"===u&&(t=(0,n.jsx)(h,{isPresent:o,anchorX:p,root:f,children:t})),(0,n.jsx)(l.t.Provider,{value:b,children:t})};function m(){return new Map}var f=r(917);const x=e=>e.key||"";function g(e){const t=[];return i.Children.forEach(e,e=>{(0,i.isValidElement)(e)&&t.push(e)}),t}const y=e=>{let{children:t,custom:r,initial:l=!0,onExitComplete:c,presenceAffectsLayout:d=!0,mode:u="sync",propagate:h=!1,anchorX:m="left",root:y}=e;const[b,v]=(0,f.xQ)(h),j=(0,i.useMemo)(()=>g(t),[t]),w=h&&!b?[]:j.map(x),A=(0,i.useRef)(!0),E=(0,i.useRef)(j),C=(0,s.M)(()=>new Map),[P,k]=(0,i.useState)(j),[z,M]=(0,i.useState)(j);(0,a.E)(()=>{A.current=!1,E.current=j;for(let e=0;e<z.length;e++){const t=x(z[e]);w.includes(t)?C.delete(t):!0!==C.get(t)&&C.set(t,!1)}},[z,w.length,w.join("-")]);const R=[];if(j!==P){let e=[...j];for(let t=0;t<z.length;t++){const r=z[t],n=x(r);w.includes(n)||(e.splice(t,0,r),R.push(r))}return"wait"===u&&R.length&&(e=R),M(g(e)),k(j),null}const{forceRender:S}=(0,i.useContext)(o.L);return(0,n.jsx)(n.Fragment,{children:z.map(e=>{const t=x(e),i=!(h&&!b)&&(j===z||w.includes(t));return(0,n.jsx)(p,{isPresent:i,initial:!(A.current&&!l)&&void 0,custom:r,presenceAffectsLayout:d,mode:u,root:y,onExitComplete:i?void 0:()=>{if(!C.has(t))return;C.set(t,!0);let e=!0;C.forEach(t=>{t||(e=!1)}),e&&(S?.(),M(E.current),h&&v?.(),c&&c())},anchorX:m,children:e},t)})})}}}]);
//# sourceMappingURL=57.34f212e5.chunk.js.map