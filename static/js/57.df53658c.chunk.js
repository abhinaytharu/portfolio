"use strict";(self.webpackChunkanimated_resume=self.webpackChunkanimated_resume||[]).push([[57],{3546:(e,t,r)=>{r.d(t,{N:()=>y});var n=r(579),i=r(5043),o=r(2190),s=r(4930),a=r(293),l=r(9674),c=r(8676),d=r(1051);class m extends i.Component{getSnapshotBeforeUpdate(e){const t=this.props.childRef.current;if(t&&e.isPresent&&!this.props.isPresent){const e=t.offsetParent,r=(0,c.s)(e)&&e.offsetWidth||0,n=this.props.sizeRef.current;n.height=t.offsetHeight||0,n.width=t.offsetWidth||0,n.top=t.offsetTop,n.left=t.offsetLeft,n.right=r-n.width-n.left}return null}componentDidUpdate(){}render(){return this.props.children}}function u(e){let{children:t,isPresent:r,anchorX:o,root:s}=e;const a=(0,i.useId)(),l=(0,i.useRef)(null),c=(0,i.useRef)({width:0,height:0,top:0,left:0,right:0}),{nonce:u}=(0,i.useContext)(d.Q);return(0,i.useInsertionEffect)(()=>{const{width:e,height:t,top:n,left:i,right:d}=c.current;if(r||!l.current||!e||!t)return;const m="left"===o?`left: ${i}`:`right: ${d}`;l.current.dataset.motionPopId=a;const h=document.createElement("style");u&&(h.nonce=u);const p=s??document.head;return p.appendChild(h),h.sheet&&h.sheet.insertRule(`\n          [data-motion-pop-id="${a}"] {\n            position: absolute !important;\n            width: ${e}px !important;\n            height: ${t}px !important;\n            ${m}px !important;\n            top: ${n}px !important;\n          }\n        `),()=>{p.removeChild(h),p.contains(h)&&p.removeChild(h)}},[r]),(0,n.jsx)(m,{isPresent:r,childRef:l,sizeRef:c,children:i.cloneElement(t,{ref:l})})}const h=e=>{let{children:t,initial:r,isPresent:o,onExitComplete:a,custom:c,presenceAffectsLayout:d,mode:m,anchorX:h,root:f}=e;const x=(0,s.M)(p),g=(0,i.useId)();let y=!0,b=(0,i.useMemo)(()=>(y=!1,{id:g,initial:r,isPresent:o,custom:c,onExitComplete:e=>{x.set(e,!0);for(const t of x.values())if(!t)return;a&&a()},register:e=>(x.set(e,!1),()=>x.delete(e))}),[o,x,a]);return d&&y&&(b={...b}),(0,i.useMemo)(()=>{x.forEach((e,t)=>x.set(t,!1))},[o]),i.useEffect(()=>{!o&&!x.size&&a&&a()},[o]),"popLayout"===m&&(t=(0,n.jsx)(u,{isPresent:o,anchorX:h,root:f,children:t})),(0,n.jsx)(l.t.Provider,{value:b,children:t})};function p(){return new Map}var f=r(8917);const x=e=>e.key||"";function g(e){const t=[];return i.Children.forEach(e,e=>{(0,i.isValidElement)(e)&&t.push(e)}),t}const y=e=>{let{children:t,custom:r,initial:l=!0,onExitComplete:c,presenceAffectsLayout:d=!0,mode:m="sync",propagate:u=!1,anchorX:p="left",root:y}=e;const[b,v]=(0,f.xQ)(u),j=(0,i.useMemo)(()=>g(t),[t]),w=u&&!b?[]:j.map(x),A=(0,i.useRef)(!0),C=(0,i.useRef)(j),E=(0,s.M)(()=>new Map),[P,$]=(0,i.useState)(j),[R,k]=(0,i.useState)(j);(0,a.E)(()=>{A.current=!1,C.current=j;for(let e=0;e<R.length;e++){const t=x(R[e]);w.includes(t)?E.delete(t):!0!==E.get(t)&&E.set(t,!1)}},[R,w.length,w.join("-")]);const z=[];if(j!==P){let e=[...j];for(let t=0;t<R.length;t++){const r=R[t],n=x(r);w.includes(n)||(e.splice(t,0,r),z.push(r))}return"wait"===m&&z.length&&(e=z),k(g(e)),$(j),null}const{forceRender:M}=(0,i.useContext)(o.L);return(0,n.jsx)(n.Fragment,{children:R.map(e=>{const t=x(e),i=!(u&&!b)&&(j===R||w.includes(t));return(0,n.jsx)(h,{isPresent:i,initial:!(A.current&&!l)&&void 0,custom:r,presenceAffectsLayout:d,mode:m,root:y,onExitComplete:i?void 0:()=>{if(!E.has(t))return;E.set(t,!0);let e=!0;E.forEach(t=>{t||(e=!1)}),e&&(M?.(),k(C.current),u&&v?.(),c&&c())},anchorX:p,children:e},t)})})}},8057:(e,t,r)=>{r.r(t),r.d(t,{default:()=>$});var n=r(5043),i=r(5464),o=r(7041),s=r(3546),a=r(3910),l=r(7929),c=r(892),d=r(579);const m=i.Ay.div`
  max-width: 1000px;
  margin: 0 auto;
`,u=i.Ay.div`
  text-align: center;
  margin-bottom: 4rem;
`,h=i.Ay.h2`
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
`,p=i.Ay.p`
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
`,C=i.Ay.label`
  display: block;
  font-size: 0.9rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
  color: var(--text-muted);
`,E=i.Ay.input`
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
`;const $=function(){const[e,t]=(0,n.useState)(!1),r=[{icon:l.y_8,label:"Email",value:"abhinaytharu5@gmail.com"},{icon:c.Vz1,label:"GitHub",value:"@abhinaytharu"},{icon:c.B4m,label:"YouTube",value:"@eliteabhinay"}];return(0,d.jsxs)(m,{children:[(0,d.jsxs)(u,{children:[(0,d.jsx)(h,{className:"accent-gradient",children:"Get In Touch"}),(0,d.jsx)(p,{children:"Let's discuss new projects or opportunities"})]}),(0,d.jsxs)(f,{children:[(0,d.jsx)(x,{children:r.map((e,t)=>(0,d.jsxs)(g,{className:"glass-card",whileHover:{x:10},children:[(0,d.jsx)(y,{children:(0,d.jsx)(a.g,{icon:e.icon})}),(0,d.jsxs)(b,{children:[(0,d.jsx)(v,{children:e.label}),(0,d.jsx)(j,{children:e.value})]})]},t))}),(0,d.jsx)(w,{className:"glass-card",children:(0,d.jsxs)("form",{onSubmit:e=>{e.preventDefault();const r=new FormData(e.currentTarget),n=r.get("name"),i=r.get("email"),o=r.get("message"),s=encodeURIComponent(`Portfolio message from ${n}`),a=encodeURIComponent(`${o}\n\nFrom: ${n} <${i}>`);window.location.href=`mailto:abhinaytharu5@gmail.com?subject=${s}&body=${a}`,t(!0),setTimeout(()=>t(!1),5e3)},children:[(0,d.jsxs)(A,{children:[(0,d.jsx)(C,{htmlFor:"contact-name",children:"Full Name"}),(0,d.jsx)(E,{id:"contact-name",name:"name",type:"text",placeholder:"John Doe",required:!0})]}),(0,d.jsxs)(A,{children:[(0,d.jsx)(C,{htmlFor:"contact-email",children:"Email Address"}),(0,d.jsx)(E,{id:"contact-email",name:"email",type:"email",placeholder:"john@example.com",required:!0})]}),(0,d.jsxs)(A,{children:[(0,d.jsx)(C,{htmlFor:"contact-message",children:"Message"}),(0,d.jsx)(P,{id:"contact-message",name:"message",placeholder:"Tell me about your project...",required:!0})]}),(0,d.jsx)(s.N,{mode:"wait",children:e?(0,d.jsx)(o.P.div,{role:"status","aria-live":"polite",initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},style:{color:"#10b981",fontWeight:600,textAlign:"center"},children:"Your message is ready in your email app \u2014 please press Send."}):(0,d.jsxs)("button",{type:"submit",className:"btn-premium btn-primary",style:{width:"100%",justifyContent:"center"},children:[(0,d.jsx)(a.g,{icon:l.isI}),"Send Message"]})})]})})]})]})}}}]);
//# sourceMappingURL=57.df53658c.chunk.js.map