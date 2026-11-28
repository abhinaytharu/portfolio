"use strict";(self.webpackChunkanimated_resume=self.webpackChunkanimated_resume||[]).push([[283],{3283:(e,t,n)=>{n.r(t),n.d(t,{default:()=>v});var o=n(5043),i=n(5464),r=n(7041),s=n(3546),a=n(3910),l=n(7929),c=n(579);const d=(0,i.Ay)(r.P.nav)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  height: 80px;
  display: flex;
  align-items: center;
  transition: var(--transition-smooth);
  border-bottom: 1px solid transparent;

  &.scrolled {
    height: 70px;
    background: rgba(10, 10, 18, 0.75);
    backdrop-filter: blur(12px);
    border-color: var(--border-light);
  }
`,p=i.Ay.div`
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`,u=i.Ay.a`
  font-family: 'Outfit', sans-serif;
  font-size: 1.5rem;
  font-weight: 800;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text-main);
  text-decoration: none;

  span {
    color: var(--primary);
  }
`,h=i.Ay.div`
  display: flex;
  gap: 2.5rem;

  @media (max-width: 868px) {
    display: none;
  }
`,f=i.Ay.a`
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-muted);
  text-decoration: none;
  cursor: pointer;
  position: relative;
  transition: var(--transition-smooth);

  &:hover {
    color: var(--text-main);
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--primary);
    transition: var(--transition-smooth);
  }

  &:hover::after {
    width: 100%;
  }
`,m=i.Ay.button`
  display: none;
  background: none;
  border: none;
  color: var(--text-main);
  font-size: 1.25rem;
  cursor: pointer;

  @media (max-width: 868px) {
    display: block;
  }
`,x=(0,i.Ay)(r.P.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background: var(--bg-deep);
  z-index: 2000;
  padding: 2rem;
  display: flex;
  flex-direction: column;
`,g=i.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4rem;
`,b=i.Ay.nav`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`,y=(0,i.Ay)(r.P.a)`
  font-size: 2rem;
  font-weight: 700;
  color: var(--text-main);
  text-decoration: none;
`;const v=function(){const[e,t]=(0,o.useState)(!1),[n,i]=(0,o.useState)(!1);(0,o.useEffect)(()=>{const e=()=>t(window.scrollY>20);return window.addEventListener("scroll",e,{passive:!0}),()=>window.removeEventListener("scroll",e)},[]),(0,o.useEffect)(()=>{if(!n)return;const e=document.body.style.overflow;document.body.style.overflow="hidden";const t=e=>{"Escape"===e.key&&i(!1)};return window.addEventListener("keydown",t),()=>{document.body.style.overflow=e,window.removeEventListener("keydown",t)}},[n]);const r=[{id:"about",label:"About"},{id:"experience",label:"Journey"},{id:"skills",label:"Skills"},{id:"projects",label:"Work"},{id:"contact",label:"Contact"}],v=(e,t)=>{t.preventDefault();const n=document.getElementById(e);if(n){const e=80,t=document.body.getBoundingClientRect().top,o=n.getBoundingClientRect().top-t-e;window.scrollTo({top:o,behavior:"smooth"})}i(!1)};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(d,{className:e?"scrolled":"","aria-label":"Main navigation",children:(0,c.jsxs)(p,{children:[(0,c.jsxs)(u,{href:"#header","aria-label":"Abhinay Tharu - back to top",children:[(0,c.jsx)("span",{children:"ABHINAY"}),"THARU"]}),(0,c.jsx)(h,{children:r.map(e=>(0,c.jsx)(f,{href:`#${e.id}`,onClick:t=>v(e.id,t),children:e.label},e.id))}),(0,c.jsx)(m,{type:"button","aria-label":"Open navigation menu","aria-expanded":n,"aria-controls":"mobile-menu",onClick:()=>i(!0),children:(0,c.jsx)(a.g,{icon:l.ckx})})]})}),(0,c.jsx)(s.N,{children:n&&(0,c.jsxs)(x,{id:"mobile-menu",role:"dialog","aria-modal":"true","aria-label":"Navigation menu",initial:{x:"100%"},animate:{x:0},exit:{x:"100%"},transition:{type:"spring",damping:25,stiffness:200},children:[(0,c.jsxs)(g,{children:[(0,c.jsxs)(u,{href:"#header",onClick:()=>i(!1),"aria-label":"Abhinay Tharu - back to top",children:[(0,c.jsx)("span",{children:"A"}),"T"]}),(0,c.jsx)(m,{type:"button",autoFocus:!0,"aria-label":"Close navigation menu",onClick:()=>i(!1),children:(0,c.jsx)(a.g,{icon:l.GRI})})]}),(0,c.jsx)(b,{"aria-label":"Mobile navigation",children:r.map((e,t)=>(0,c.jsx)(y,{href:`#${e.id}`,onClick:t=>v(e.id,t),initial:{opacity:0,x:20},animate:{opacity:1,x:0},transition:{delay:.2+.1*t},children:e.label},e.id))})]})})]})}},3546:(e,t,n)=>{n.d(t,{N:()=>b});var o=n(579),i=n(5043),r=n(2190),s=n(4930),a=n(293),l=n(9674),c=n(8676),d=n(1051);class p extends i.Component{getSnapshotBeforeUpdate(e){const t=this.props.childRef.current;if(t&&e.isPresent&&!this.props.isPresent){const e=t.offsetParent,n=(0,c.s)(e)&&e.offsetWidth||0,o=this.props.sizeRef.current;o.height=t.offsetHeight||0,o.width=t.offsetWidth||0,o.top=t.offsetTop,o.left=t.offsetLeft,o.right=n-o.width-o.left}return null}componentDidUpdate(){}render(){return this.props.children}}function u(e){let{children:t,isPresent:n,anchorX:r,root:s}=e;const a=(0,i.useId)(),l=(0,i.useRef)(null),c=(0,i.useRef)({width:0,height:0,top:0,left:0,right:0}),{nonce:u}=(0,i.useContext)(d.Q);return(0,i.useInsertionEffect)(()=>{const{width:e,height:t,top:o,left:i,right:d}=c.current;if(n||!l.current||!e||!t)return;const p="left"===r?`left: ${i}`:`right: ${d}`;l.current.dataset.motionPopId=a;const h=document.createElement("style");u&&(h.nonce=u);const f=s??document.head;return f.appendChild(h),h.sheet&&h.sheet.insertRule(`\n          [data-motion-pop-id="${a}"] {\n            position: absolute !important;\n            width: ${e}px !important;\n            height: ${t}px !important;\n            ${p}px !important;\n            top: ${o}px !important;\n          }\n        `),()=>{f.removeChild(h),f.contains(h)&&f.removeChild(h)}},[n]),(0,o.jsx)(p,{isPresent:n,childRef:l,sizeRef:c,children:i.cloneElement(t,{ref:l})})}const h=e=>{let{children:t,initial:n,isPresent:r,onExitComplete:a,custom:c,presenceAffectsLayout:d,mode:p,anchorX:h,root:m}=e;const x=(0,s.M)(f),g=(0,i.useId)();let b=!0,y=(0,i.useMemo)(()=>(b=!1,{id:g,initial:n,isPresent:r,custom:c,onExitComplete:e=>{x.set(e,!0);for(const t of x.values())if(!t)return;a&&a()},register:e=>(x.set(e,!1),()=>x.delete(e))}),[r,x,a]);return d&&b&&(y={...y}),(0,i.useMemo)(()=>{x.forEach((e,t)=>x.set(t,!1))},[r]),i.useEffect(()=>{!r&&!x.size&&a&&a()},[r]),"popLayout"===p&&(t=(0,o.jsx)(u,{isPresent:r,anchorX:h,root:m,children:t})),(0,o.jsx)(l.t.Provider,{value:y,children:t})};function f(){return new Map}var m=n(8917);const x=e=>e.key||"";function g(e){const t=[];return i.Children.forEach(e,e=>{(0,i.isValidElement)(e)&&t.push(e)}),t}const b=e=>{let{children:t,custom:n,initial:l=!0,onExitComplete:c,presenceAffectsLayout:d=!0,mode:p="sync",propagate:u=!1,anchorX:f="left",root:b}=e;const[y,v]=(0,m.xQ)(u),w=(0,i.useMemo)(()=>g(t),[t]),j=u&&!y?[]:w.map(x),k=(0,i.useRef)(!0),C=(0,i.useRef)(w),E=(0,s.M)(()=>new Map),[A,P]=(0,i.useState)(w),[R,L]=(0,i.useState)(w);(0,a.E)(()=>{k.current=!1,C.current=w;for(let e=0;e<R.length;e++){const t=x(R[e]);j.includes(t)?E.delete(t):!0!==E.get(t)&&E.set(t,!1)}},[R,j.length,j.join("-")]);const z=[];if(w!==A){let e=[...w];for(let t=0;t<R.length;t++){const n=R[t],o=x(n);j.includes(o)||(e.splice(t,0,n),z.push(n))}return"wait"===p&&z.length&&(e=z),L(g(e)),P(w),null}const{forceRender:M}=(0,i.useContext)(r.L);return(0,o.jsx)(o.Fragment,{children:R.map(e=>{const t=x(e),i=!(u&&!y)&&(w===R||j.includes(t));return(0,o.jsx)(h,{isPresent:i,initial:!(k.current&&!l)&&void 0,custom:n,presenceAffectsLayout:d,mode:p,root:b,onExitComplete:i?void 0:()=>{if(!E.has(t))return;E.set(t,!0);let e=!0;E.forEach(t=>{t||(e=!1)}),e&&(M?.(),L(C.current),u&&v?.(),c&&c())},anchorX:f,children:e},t)})})}}}]);
//# sourceMappingURL=283.cf4f0782.chunk.js.map