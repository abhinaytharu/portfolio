"use strict";(self.webpackChunkanimated_resume=self.webpackChunkanimated_resume||[]).push([[283],{283:(e,t,n)=>{n.r(t),n.d(t,{default:()=>b});var i=n(43),o=n(464),r=n(487),s=n(546),l=n(910),a=n(929),c=n(579);const d=(0,o.Ay)(r.P.nav)`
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
`,p=o.Ay.div`
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`,h=o.Ay.div`
  font-family: 'Outfit', sans-serif;
  font-size: 1.5rem;
  font-weight: 800;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;

  span {
    color: var(--primary);
  }
`,u=o.Ay.div`
  display: flex;
  gap: 2.5rem;

  @media (max-width: 868px) {
    display: none;
  }
`,f=o.Ay.a`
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
`,m=o.Ay.button`
  display: none;
  background: none;
  border: none;
  color: var(--text-main);
  font-size: 1.25rem;
  cursor: pointer;

  @media (max-width: 868px) {
    display: block;
  }
`,x=(0,o.Ay)(r.P.div)`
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
`,g=o.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4rem;
`,y=o.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`,v=(0,o.Ay)(r.P.a)`
  font-size: 2rem;
  font-weight: 700;
  color: var(--text-main);
  text-decoration: none;
`;const b=function(){const[e,t]=(0,i.useState)(!1),[n,o]=(0,i.useState)(!1);(0,i.useEffect)(()=>{const e=()=>t(window.scrollY>20);return window.addEventListener("scroll",e),()=>window.removeEventListener("scroll",e)},[]);const r=[{id:"about",label:"About"},{id:"experience",label:"Journey"},{id:"skills",label:"Skills"},{id:"projects",label:"Work"},{id:"contact",label:"Contact"}],b=e=>{const t=document.getElementById(e);if(t){const e=80,n=document.body.getBoundingClientRect().top,i=t.getBoundingClientRect().top-n-e;window.scrollTo({top:i,behavior:"smooth"})}o(!1)};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(d,{className:e?"scrolled":"",children:(0,c.jsxs)(p,{children:[(0,c.jsxs)(h,{onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),children:[(0,c.jsx)("span",{children:"ABHINAY"}),"THARU"]}),(0,c.jsx)(u,{children:r.map(e=>(0,c.jsx)(f,{onClick:()=>b(e.id),children:e.label},e.id))}),(0,c.jsx)(m,{onClick:()=>o(!0),children:(0,c.jsx)(l.g,{icon:a.ckx})})]})}),(0,c.jsx)(s.N,{children:n&&(0,c.jsxs)(x,{initial:{x:"100%"},animate:{x:0},exit:{x:"100%"},transition:{type:"spring",damping:25,stiffness:200},children:[(0,c.jsxs)(g,{children:[(0,c.jsxs)(h,{children:[(0,c.jsx)("span",{children:"A"}),"T"]}),(0,c.jsx)(m,{onClick:()=>o(!1),children:(0,c.jsx)(l.g,{icon:a.GRI})})]}),(0,c.jsx)(y,{children:r.map((e,t)=>(0,c.jsx)(v,{onClick:()=>b(e.id),initial:{opacity:0,x:20},animate:{opacity:1,x:0},transition:{delay:.2+.1*t},children:e.label},e.id))})]})})]})}},546:(e,t,n)=>{n.d(t,{N:()=>y});var i=n(579),o=n(43),r=n(190),s=n(930),l=n(293),a=n(674),c=n(676),d=n(51);class p extends o.Component{getSnapshotBeforeUpdate(e){const t=this.props.childRef.current;if(t&&e.isPresent&&!this.props.isPresent){const e=t.offsetParent,n=(0,c.s)(e)&&e.offsetWidth||0,i=this.props.sizeRef.current;i.height=t.offsetHeight||0,i.width=t.offsetWidth||0,i.top=t.offsetTop,i.left=t.offsetLeft,i.right=n-i.width-i.left}return null}componentDidUpdate(){}render(){return this.props.children}}function h(e){let{children:t,isPresent:n,anchorX:r,root:s}=e;const l=(0,o.useId)(),a=(0,o.useRef)(null),c=(0,o.useRef)({width:0,height:0,top:0,left:0,right:0}),{nonce:h}=(0,o.useContext)(d.Q);return(0,o.useInsertionEffect)(()=>{const{width:e,height:t,top:i,left:o,right:d}=c.current;if(n||!a.current||!e||!t)return;const p="left"===r?`left: ${o}`:`right: ${d}`;a.current.dataset.motionPopId=l;const u=document.createElement("style");h&&(u.nonce=h);const f=s??document.head;return f.appendChild(u),u.sheet&&u.sheet.insertRule(`\n          [data-motion-pop-id="${l}"] {\n            position: absolute !important;\n            width: ${e}px !important;\n            height: ${t}px !important;\n            ${p}px !important;\n            top: ${i}px !important;\n          }\n        `),()=>{f.removeChild(u),f.contains(u)&&f.removeChild(u)}},[n]),(0,i.jsx)(p,{isPresent:n,childRef:a,sizeRef:c,children:o.cloneElement(t,{ref:a})})}const u=e=>{let{children:t,initial:n,isPresent:r,onExitComplete:l,custom:c,presenceAffectsLayout:d,mode:p,anchorX:u,root:m}=e;const x=(0,s.M)(f),g=(0,o.useId)();let y=!0,v=(0,o.useMemo)(()=>(y=!1,{id:g,initial:n,isPresent:r,custom:c,onExitComplete:e=>{x.set(e,!0);for(const t of x.values())if(!t)return;l&&l()},register:e=>(x.set(e,!1),()=>x.delete(e))}),[r,x,l]);return d&&y&&(v={...v}),(0,o.useMemo)(()=>{x.forEach((e,t)=>x.set(t,!1))},[r]),o.useEffect(()=>{!r&&!x.size&&l&&l()},[r]),"popLayout"===p&&(t=(0,i.jsx)(h,{isPresent:r,anchorX:u,root:m,children:t})),(0,i.jsx)(a.t.Provider,{value:v,children:t})};function f(){return new Map}var m=n(917);const x=e=>e.key||"";function g(e){const t=[];return o.Children.forEach(e,e=>{(0,o.isValidElement)(e)&&t.push(e)}),t}const y=e=>{let{children:t,custom:n,initial:a=!0,onExitComplete:c,presenceAffectsLayout:d=!0,mode:p="sync",propagate:h=!1,anchorX:f="left",root:y}=e;const[v,b]=(0,m.xQ)(h),w=(0,o.useMemo)(()=>g(t),[t]),j=h&&!v?[]:w.map(x),C=(0,o.useRef)(!0),k=(0,o.useRef)(w),A=(0,s.M)(()=>new Map),[E,P]=(0,o.useState)(w),[R,z]=(0,o.useState)(w);(0,l.E)(()=>{C.current=!1,k.current=w;for(let e=0;e<R.length;e++){const t=x(R[e]);j.includes(t)?A.delete(t):!0!==A.get(t)&&A.set(t,!1)}},[R,j.length,j.join("-")]);const L=[];if(w!==E){let e=[...w];for(let t=0;t<R.length;t++){const n=R[t],i=x(n);j.includes(i)||(e.splice(t,0,n),L.push(n))}return"wait"===p&&L.length&&(e=L),z(g(e)),P(w),null}const{forceRender:I}=(0,o.useContext)(r.L);return(0,i.jsx)(i.Fragment,{children:R.map(e=>{const t=x(e),o=!(h&&!v)&&(w===R||j.includes(t));return(0,i.jsx)(u,{isPresent:o,initial:!(C.current&&!a)&&void 0,custom:n,presenceAffectsLayout:d,mode:p,root:y,onExitComplete:o?void 0:()=>{if(!A.has(t))return;A.set(t,!0);let e=!0;A.forEach(t=>{t||(e=!1)}),e&&(I?.(),z(k.current),h&&b?.(),c&&c())},anchorX:f,children:e},t)})})}}}]);
//# sourceMappingURL=283.f3af6568.chunk.js.map