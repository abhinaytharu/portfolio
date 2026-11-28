"use strict";(self.webpackChunkanimated_resume=self.webpackChunkanimated_resume||[]).push([[443],{3546:(e,t,a)=>{a.d(t,{N:()=>b});var i=a(579),r=a(5043),n=a(2190),o=a(4930),s=a(293),c=a(9674),l=a(8676),p=a(1051);class u extends r.Component{getSnapshotBeforeUpdate(e){const t=this.props.childRef.current;if(t&&e.isPresent&&!this.props.isPresent){const e=t.offsetParent,a=(0,l.s)(e)&&e.offsetWidth||0,i=this.props.sizeRef.current;i.height=t.offsetHeight||0,i.width=t.offsetWidth||0,i.top=t.offsetTop,i.left=t.offsetLeft,i.right=a-i.width-i.left}return null}componentDidUpdate(){}render(){return this.props.children}}function d(e){let{children:t,isPresent:a,anchorX:n,root:o}=e;const s=(0,r.useId)(),c=(0,r.useRef)(null),l=(0,r.useRef)({width:0,height:0,top:0,left:0,right:0}),{nonce:d}=(0,r.useContext)(p.Q);return(0,r.useInsertionEffect)(()=>{const{width:e,height:t,top:i,left:r,right:p}=l.current;if(a||!c.current||!e||!t)return;const u="left"===n?`left: ${r}`:`right: ${p}`;c.current.dataset.motionPopId=s;const h=document.createElement("style");d&&(h.nonce=d);const m=o??document.head;return m.appendChild(h),h.sheet&&h.sheet.insertRule(`\n          [data-motion-pop-id="${s}"] {\n            position: absolute !important;\n            width: ${e}px !important;\n            height: ${t}px !important;\n            ${u}px !important;\n            top: ${i}px !important;\n          }\n        `),()=>{m.removeChild(h),m.contains(h)&&m.removeChild(h)}},[a]),(0,i.jsx)(u,{isPresent:a,childRef:c,sizeRef:l,children:r.cloneElement(t,{ref:c})})}const h=e=>{let{children:t,initial:a,isPresent:n,onExitComplete:s,custom:l,presenceAffectsLayout:p,mode:u,anchorX:h,root:g}=e;const f=(0,o.M)(m),y=(0,r.useId)();let b=!0,v=(0,r.useMemo)(()=>(b=!1,{id:y,initial:a,isPresent:n,custom:l,onExitComplete:e=>{f.set(e,!0);for(const t of f.values())if(!t)return;s&&s()},register:e=>(f.set(e,!1),()=>f.delete(e))}),[n,f,s]);return p&&b&&(v={...v}),(0,r.useMemo)(()=>{f.forEach((e,t)=>f.set(t,!1))},[n]),r.useEffect(()=>{!n&&!f.size&&s&&s()},[n]),"popLayout"===u&&(t=(0,i.jsx)(d,{isPresent:n,anchorX:h,root:g,children:t})),(0,i.jsx)(c.t.Provider,{value:v,children:t})};function m(){return new Map}var g=a(8917);const f=e=>e.key||"";function y(e){const t=[];return r.Children.forEach(e,e=>{(0,r.isValidElement)(e)&&t.push(e)}),t}const b=e=>{let{children:t,custom:a,initial:c=!0,onExitComplete:l,presenceAffectsLayout:p=!0,mode:u="sync",propagate:d=!1,anchorX:m="left",root:b}=e;const[v,x]=(0,g.xQ)(d),S=(0,r.useMemo)(()=>y(t),[t]),C=d&&!v?[]:S.map(f),w=(0,r.useRef)(!0),T=(0,r.useRef)(S),A=(0,o.M)(()=>new Map),[k,j]=(0,r.useState)(S),[M,L]=(0,r.useState)(S);(0,s.E)(()=>{w.current=!1,T.current=S;for(let e=0;e<M.length;e++){const t=f(M[e]);C.includes(t)?A.delete(t):!0!==A.get(t)&&A.set(t,!1)}},[M,C.length,C.join("-")]);const P=[];if(S!==k){let e=[...S];for(let t=0;t<M.length;t++){const a=M[t],i=f(a);C.includes(i)||(e.splice(t,0,a),P.push(a))}return"wait"===u&&P.length&&(e=P),L(y(e)),j(S),null}const{forceRender:H}=(0,r.useContext)(n.L);return(0,i.jsx)(i.Fragment,{children:M.map(e=>{const t=f(e),r=!(d&&!v)&&(S===M||C.includes(t));return(0,i.jsx)(h,{isPresent:r,initial:!(w.current&&!c)&&void 0,custom:a,presenceAffectsLayout:p,mode:u,root:b,onExitComplete:r?void 0:()=>{if(!A.has(t))return;A.set(t,!0);let e=!0;A.forEach(t=>{t||(e=!1)}),e&&(H?.(),L(T.current),d&&x?.(),l&&l())},anchorX:m,children:e},t)})})}},6443:(e,t,a)=>{a.r(t),a.d(t,{default:()=>L});var i=a(5043),r=a(5464),n=a(7041),o=a(3546),s=a(3910),c=a(7929),l=a(892),p=a(7405),u=a(579);const d=r.Ay.div`
  max-width: 1200px;
  margin: 0 auto;
`,h=r.Ay.div`
  text-align: center;
  margin-bottom: 4rem;
`,m=r.Ay.h2`
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
`,g=r.Ay.p`
  color: var(--text-muted);
  font-size: 1.1rem;
`,f=r.Ay.div`
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 4rem;
  flex-wrap: wrap;
`,y=r.Ay.button`
  padding: 10px 20px;
  border-radius: 12px;
  border: 1px solid var(--border-light);
  background: ${e=>e.$active?"var(--primary)":"var(--bg-surface)"};
  color: ${e=>e.$active?"white":"var(--text-muted)"};
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition-smooth);

  &:hover {
    border-color: var(--primary);
    color: var(--text-main);
  }
`,b=(0,r.Ay)(n.P.div)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 2rem;
`,v=(0,r.Ay)(n.P.div)`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
`,x=r.Ay.div`
  height: 180px;
  background: var(--bg-surface);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3.5rem;
  border-bottom: 1px solid var(--border-light);
`,S=r.Ay.div`
  padding: 2rem;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
`,C=r.Ay.h3`
  font-size: 1.4rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
`,w=r.Ay.p`
  color: var(--text-muted);
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`,T=r.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2rem;
`,A=r.Ay.span`
  font-size: 0.75rem;
  padding: 4px 10px;
  background: var(--bg-surface);
  border: 1px solid var(--border-light);
  border-radius: 6px;
  color: var(--text-muted);
`,k=r.Ay.div`
  display: flex;
  gap: 1.25rem;
  color: var(--text-muted);
  font-size: 0.8rem;
  margin: -0.75rem 0 1.25rem;

  span {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
`,j=r.Ay.div`
  display: flex;
  gap: 1rem;
  margin-top: auto;
`,M=r.Ay.a`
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
`;const L=function(){const[e,t]=(0,i.useState)("all"),a={JavaScript:"\u26a1",TypeScript:"\ud83d\udcd8",HTML:"\ud83c\udf10",CSS:"\ud83c\udfa8",Rust:"\ud83e\udd80",Dart:"\ud83c\udfaf",Python:"\ud83d\udc0d","C++":"\u2699\ufe0f",Swift:"\ud83d\udd4a\ufe0f",Kotlin:"\ud83d\udd37",Shell:"\ud83d\udc1a"},r=[{id:"all",label:"All"},...p.eo.slice(0,5).map(e=>({id:e.name,label:e.name}))],L=p.dt.map(e=>({id:e.name,title:e.name,desc:e.description||"No description provided yet.",tech:e.languages.slice(0,4).length?e.languages.slice(0,4):[e.language].filter(Boolean),icon:a[e.language]||"\ud83d\udce6",stars:e.stars,updated:new Date(e.updatedAt).toLocaleDateString("en-US",{month:"short",year:"numeric"}),code:e.url,demo:e.homepage||void 0})),P="all"===e?L:L.filter(t=>t.tech.includes(e)||t.tech[0]===e);return(0,u.jsxs)(d,{children:[(0,u.jsxs)(h,{children:[(0,u.jsx)(m,{className:"accent-gradient",children:"Featured Work"}),(0,u.jsxs)(g,{children:[p.dt.length," public repositories on GitHub"," \xb7 ",p.ME.gT," followers"]})]}),(0,u.jsx)(f,{children:r.map(a=>(0,u.jsx)(y,{type:"button",$active:e===a.id,"aria-pressed":e===a.id,onClick:()=>t(a.id),children:a.label},a.id))}),(0,u.jsx)(b,{layout:!0,children:(0,u.jsx)(o.N,{mode:"popLayout",children:P.map(e=>(0,u.jsxs)(v,{layout:!0,initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},exit:{opacity:0,scale:.9},transition:{duration:.4},className:"glass-card",children:[(0,u.jsx)(x,{children:(0,u.jsx)(n.P.div,{whileHover:{scale:1.2,rotate:10},children:e.icon})}),(0,u.jsxs)(S,{children:[(0,u.jsx)(C,{children:e.title}),(0,u.jsx)(w,{children:e.desc}),(0,u.jsxs)(k,{children:[(0,u.jsxs)("span",{children:[(0,u.jsx)(s.g,{icon:c.yy})," ",e.stars]}),(0,u.jsxs)("span",{children:["Updated ",e.updated]})]}),(0,u.jsx)(T,{children:e.tech.map((e,t)=>(0,u.jsx)(A,{children:e},t))}),(0,u.jsxs)(j,{children:[(0,u.jsxs)(M,{href:e.code,target:"_blank",rel:"noopener noreferrer","aria-label":`Source code for ${e.title}`,children:[(0,u.jsx)(s.g,{icon:l.Vz1})," Code"]}),e.demo&&(0,u.jsxs)(M,{href:e.demo,target:"_blank",rel:"noopener noreferrer","aria-label":`Live demo of ${e.title}`,children:[(0,u.jsx)(s.g,{icon:c.AaJ})," Demo"]})]})]})]},e.id))})})]})}},7405:e=>{e.exports=JSON.parse('{"Sn":"2026-11-28T13:02:45.761Z","ME":{"gT":3},"eo":[{"name":"Rust","bytes":2740890,"repoCount":1,"percent":62.1},{"name":"TypeScript","bytes":710516,"repoCount":1,"percent":16.1},{"name":"JavaScript","bytes":438079,"repoCount":10,"percent":9.9},{"name":"HTML","bytes":139681,"repoCount":13,"percent":3.2},{"name":"CSS","bytes":135833,"repoCount":10,"percent":3.1},{"name":"Dart","bytes":100311,"repoCount":1,"percent":2.3},{"name":"C++","bytes":43241,"repoCount":2,"percent":1},{"name":"Python","bytes":34385,"repoCount":3,"percent":0.8},{"name":"CMake","bytes":20881,"repoCount":2,"percent":0.5},{"name":"Swift","bytes":19855,"repoCount":2,"percent":0.5},{"name":"Svelte","bytes":12504,"repoCount":1,"percent":0.3},{"name":"Shell","bytes":11402,"repoCount":1,"percent":0.3},{"name":"Kotlin","bytes":1908,"repoCount":1,"percent":0},{"name":"C","bytes":1488,"repoCount":1,"percent":0},{"name":"PowerShell","bytes":1015,"repoCount":1,"percent":0},{"name":"Objective-C","bytes":38,"repoCount":1,"percent":0}],"dt":[{"name":"calendar","description":"Nepali Patro \u2014 BS-first calendar with Google sync, NPT timezone, responsive. Vanilla JS.","language":"JavaScript","languages":["JavaScript","CSS","HTML"],"stars":0,"forks":0,"url":"https://github.com/abhinaytharu/calendar","homepage":"https://abhinaytharu.github.io/calendar/","updatedAt":"2026-09-23T12:33:52Z","topics":[]},{"name":"QuickSearch","description":"This is a simple tool made over asyar. It allows user to quick open their favorite site like duck.ai, google.com and quick search information from anywhere in desktop. ","language":"Rust","languages":["Rust","TypeScript","JavaScript","Swift","Svelte","Shell","Python","CSS","HTML"],"stars":0,"forks":0,"url":"https://github.com/abhinaytharu/QuickSearch","homepage":"","updatedAt":"2026-07-20T03:06:41Z","topics":[]},{"name":"youtube-ultra-productivity","description":"A distraction-free learning ecosystem for YouTube. Replaces the home feed with an Intent Queue, blocks shortcuts, and provides timestamped notes, visual sketching, and local history analytics.","language":"JavaScript","languages":["JavaScript","CSS","HTML","PowerShell"],"stars":0,"forks":0,"url":"https://github.com/abhinaytharu/youtube-ultra-productivity","homepage":"","updatedAt":"2026-07-01T07:51:31Z","topics":[]},{"name":"ScanLite","description":"ScanLite is a clean and lightweight document scanner and PDF creator built for productivity. Capture documents using your camera, convert images into PDFs, and organize files locally \u2014 all without ads, subscriptions, or unnecessary distractions.  Designed with a minimal offline-first approach, ScanLite focuses on speed, simplicity, and usability.","language":"Dart","languages":["Dart","C++","CMake","Swift","Kotlin","HTML","C","Objective-C"],"stars":0,"forks":0,"url":"https://github.com/abhinaytharu/ScanLite","homepage":"","updatedAt":"2026-06-03T06:03:24Z","topics":[]},{"name":"scicalculator","description":"A premium, web-based scientific calculator with natural math rendering (KaTeX), exact result simplification (radicals/trig), and smart navigation. Built for power users with comprehensive keyboard shortcuts and a sleek glassmorphism UI.","language":"JavaScript","languages":["JavaScript","CSS","HTML"],"stars":0,"forks":0,"url":"https://github.com/abhinaytharu/scicalculator","homepage":"https://abhinaytharu.github.io/scicalculator/","updatedAt":"2026-04-22T16:27:31Z","topics":[]},{"name":"conic-section","description":"This project, titled \\"Conic Sections Visualizer,\\" is an interactive educational tool designed to explore and visualize the anatomy and properties of conic sections: parabolas, ellipses, and hyperbolas. It combines a visually appealing web interface with mathematical computations and plots.","language":"HTML","languages":["HTML","Python"],"stars":0,"forks":0,"url":"https://github.com/abhinaytharu/conic-section","homepage":"https://abhinaytharu.github.io/conic-section/","updatedAt":"2026-03-29T15:08:48Z","topics":[]},{"name":"portfolio","description":"\ud83d\ude80 A high-performance, vbery aesthetic personal portfolio & interactive resume built with React 19, Anime.js, and Styled Components. Featuring scroll-triggered animations and a premium dark-mode aesthetic.","language":"JavaScript","languages":["JavaScript","CSS","HTML"],"stars":0,"forks":0,"url":"https://github.com/abhinaytharu/portfolio","homepage":"https://abhinaytharu.github.io/portfolio/","updatedAt":"2026-01-04T13:16:58Z","topics":[]},{"name":"3d-arena-game","description":"\ud83d\ude80 A high-performance 3D Multiplayer Space Arena Shooter built with Three.js, Flask-SocketIO, and C++ logic bindings. Features intelligent AI bots, realistic raycast combat, and stunning cosmic environments.","language":"JavaScript","languages":["JavaScript","Python","C++","CSS","HTML","CMake"],"stars":0,"forks":0,"url":"https://github.com/abhinaytharu/3d-arena-game","homepage":"https://abhinaytharu.github.io/3d-arena-game/","updatedAt":"2025-12-20T12:55:07Z","topics":[]},{"name":"car-game-final","description":"A high-performance 3D Endless Runner built with Three.js, featuring an optimized physics engine, dynamic day/night cycles, and advanced robot AI. Fully responsive with mobile-touch controls and object-pooling for seamless 60FPS gameplay.","language":"JavaScript","languages":["JavaScript","CSS","HTML"],"stars":0,"forks":0,"url":"https://github.com/abhinaytharu/car-game-final","homepage":"https://abhinaytharu.github.io/car-game-final/","updatedAt":"2025-12-20T12:41:55Z","topics":[]},{"name":"computer","description":"An interactive HTML5 showcase featuring modern UI, dark mode support, and responsive demonstration of core web elements.","language":"HTML","languages":["HTML","CSS","JavaScript"],"stars":0,"forks":0,"url":"https://github.com/abhinaytharu/computer","homepage":"https://abhinaytharu.github.io/computer/","updatedAt":"2025-12-20T12:08:23Z","topics":[]},{"name":"HTML-project","description":"\ud83d\ude80 A premium, interactive learning platform designed to master the core fundamentals of HTML, CSS, and JavaScript with a sleek, modern UI.","language":"CSS","languages":["CSS","HTML","JavaScript"],"stars":0,"forks":0,"url":"https://github.com/abhinaytharu/HTML-project","homepage":"https://abhinaytharu.github.io/HTML-project/","updatedAt":"2025-12-20T12:07:49Z","topics":[]},{"name":"tic-tac-toe","description":"This is a impossible tic tac toe game. It has two modes of playing : (Two Player ) or (Bot Mode) , the special about this game is it have unbeatable bot. ","language":"JavaScript","languages":["JavaScript","CSS","HTML"],"stars":0,"forks":0,"url":"https://github.com/abhinaytharu/tic-tac-toe","homepage":"https://abhinaytharu.github.io/tic-tac-toe/","updatedAt":"2025-12-20T11:43:45Z","topics":[]},{"name":"Notes","description":"","language":"HTML","languages":["HTML"],"stars":0,"forks":0,"url":"https://github.com/abhinaytharu/Notes","homepage":"","updatedAt":"2025-08-06T01:27:10Z","topics":[]}]}')}}]);
//# sourceMappingURL=443.7102b723.chunk.js.map