import{i as e,s as t}from"./preload-helper-Cs4UwXAW.js";import{A as n,C as r,D as i,E as a,I as o,J as s,K as c,L as l,M as u,N as d,O as f,P as p,Q as m,U as h,V as g,W as _,X as v,Z as y,c as b,f as x,i as S,j as C,k as w,q as T,s as ee,t as E,x as te,y as D,z as O}from"./iframe-Dkeg8BCT.js";import{t as ne}from"./createSvgIcon-sfWpDTbZ.js";import{n as re,t as k}from"./muiTsClasses-B0c6njAh.js";import{n as ie,t as ae}from"./Add-C4BljqHo.js";import{n as A,t as j}from"./Delete-Bg9fe966.js";import{n as M,t as N}from"./Search-0rYtYorL.js";import{n as P,t as oe}from"./Close-C8fgmb39.js";function F(){var e=[...arguments];return(0,V.useMemo)(()=>t=>{e.forEach(e=>e(t))},e)}function se(e){let t=Object.prototype.toString.call(e);return t===`[object Window]`||t===`[object global]`}function I(e){return`nodeType`in e}function L(e){return e?se(e)?e:I(e)?e.ownerDocument?.defaultView??window:window:window}function R(e){let{Document:t}=L(e);return e instanceof t}function z(e){return se(e)?!1:e instanceof L(e).HTMLElement}function ce(e){return e instanceof L(e).SVGElement}function B(e){return e?se(e)?e.document:I(e)?R(e)?e:z(e)||ce(e)?e.ownerDocument:document:document:document}function le(e){let t=(0,V.useRef)(e);return Ce(()=>{t.current=e}),(0,V.useCallback)(function(){var e=[...arguments];return t.current==null?void 0:t.current(...e)},[])}function ue(){let e=(0,V.useRef)(null);return[(0,V.useCallback)((t,n)=>{e.current=setInterval(t,n)},[]),(0,V.useCallback)(()=>{e.current!==null&&(clearInterval(e.current),e.current=null)},[])]}function de(e,t){t===void 0&&(t=[e]);let n=(0,V.useRef)(e);return Ce(()=>{n.current!==e&&(n.current=e)},t),n}function fe(e,t){let n=(0,V.useRef)();return(0,V.useMemo)(()=>{let t=e(n.current);return n.current=t,t},[...t])}function pe(e){let t=le(e),n=(0,V.useRef)(null);return[n,(0,V.useCallback)(e=>{e!==n.current&&t?.(e,n.current),n.current=e},[])]}function me(e){let t=(0,V.useRef)();return(0,V.useEffect)(()=>{t.current=e},[e]),t.current}function he(e,t){return(0,V.useMemo)(()=>{if(t)return t;let n=we[e]==null?0:we[e]+1;return we[e]=n,e+`-`+n},[e,t])}function ge(e){return function(t){return[...arguments].slice(1).reduce((t,n)=>{let r=Object.entries(n);for(let[n,i]of r){let r=t[n];r!=null&&(t[n]=r+e*i)}return t},{...t})}}function _e(e){return`clientX`in e&&`clientY`in e}function ve(e){if(!e)return!1;let{KeyboardEvent:t}=L(e.target);return t&&e instanceof t}function ye(e){if(!e)return!1;let{TouchEvent:t}=L(e.target);return t&&e instanceof t}function be(e){if(ye(e)){if(e.touches&&e.touches.length){let{clientX:t,clientY:n}=e.touches[0];return{x:t,y:n}}else if(e.changedTouches&&e.changedTouches.length){let{clientX:t,clientY:n}=e.changedTouches[0];return{x:t,y:n}}}return _e(e)?{x:e.clientX,y:e.clientY}:null}function xe(e){return e.matches(Oe)?e:e.querySelector(Oe)}var V,Se,Ce,we,Te,Ee,De,Oe,ke=e((()=>{V=t(m()),Se=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Ce=Se?V.useLayoutEffect:V.useEffect,we={},Te=ge(1),Ee=ge(-1),De=Object.freeze({Translate:{toString(e){if(!e)return;let{x:t,y:n}=e;return`translate3d(`+(t?Math.round(t):0)+`px, `+(n?Math.round(n):0)+`px, 0)`}},Scale:{toString(e){if(!e)return;let{scaleX:t,scaleY:n}=e;return`scaleX(`+t+`) scaleY(`+n+`)`}},Transform:{toString(e){if(e)return[De.Translate.toString(e),De.Scale.toString(e)].join(` `)}},Transition:{toString(e){let{property:t,duration:n,easing:r}=e;return t+` `+n+`ms `+r}}}),Oe=`a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]`}));function Ae(e){let{id:t,value:n}=e;return Ne.createElement(`div`,{id:t,style:Pe},n)}function je(e){let{id:t,announcement:n,ariaLiveType:r=`assertive`}=e;return Ne.createElement(`div`,{id:t,style:{position:`fixed`,top:0,left:0,width:1,height:1,margin:-1,border:0,padding:0,overflow:`hidden`,clip:`rect(0 0 0 0)`,clipPath:`inset(100%)`,whiteSpace:`nowrap`},role:`status`,"aria-live":r,"aria-atomic":!0},n)}function Me(){let[e,t]=(0,Ne.useState)(``);return{announce:(0,Ne.useCallback)(e=>{e!=null&&t(e)},[]),announcement:e}}var Ne,Pe,Fe=e((()=>{Ne=t(m()),Pe={display:`none`}}));function Ie(e){let t=(0,H.useContext)(cn);(0,H.useEffect)(()=>{if(!t)throw Error(`useDndMonitor must be used within a children of <DndContext>`);return t(e)},[e,t])}function Le(){let[e]=(0,H.useState)(()=>new Set),t=(0,H.useCallback)(t=>(e.add(t),()=>e.delete(t)),[e]);return[(0,H.useCallback)(t=>{let{type:n,event:r}=t;e.forEach(e=>e[n]?.call(e,r))},[e]),t]}function Re(e){let{announcements:t=un,container:n,hiddenTextDescribedById:r,screenReaderInstructions:i=ln}=e,{announce:a,announcement:o}=Me(),s=he(`DndLiveRegion`),[c,l]=(0,H.useState)(!1);if((0,H.useEffect)(()=>{l(!0)},[]),Ie((0,H.useMemo)(()=>({onDragStart(e){let{active:n}=e;a(t.onDragStart({active:n}))},onDragMove(e){let{active:n,over:r}=e;t.onDragMove&&a(t.onDragMove({active:n,over:r}))},onDragOver(e){let{active:n,over:r}=e;a(t.onDragOver({active:n,over:r}))},onDragEnd(e){let{active:n,over:r}=e;a(t.onDragEnd({active:n,over:r}))},onDragCancel(e){let{active:n,over:r}=e;a(t.onDragCancel({active:n,over:r}))}}),[a,t])),!c)return null;let u=H.createElement(H.Fragment,null,H.createElement(Ae,{id:r,value:i.draggable}),H.createElement(je,{id:s,announcement:o}));return n?(0,sn.createPortal)(u,n):u}function ze(){}function Be(e,t){return(0,H.useMemo)(()=>({sensor:e,options:t??{}}),[e,t])}function Ve(){var e=[...arguments];return(0,H.useMemo)(()=>[...e].filter(e=>e!=null),[...e])}function He(e,t){return Math.sqrt((e.x-t.x)**2+(e.y-t.y)**2)}function Ue(e,t){let n=be(e);if(!n)return`0 0`;let r={x:(n.x-t.left)/t.width*100,y:(n.y-t.top)/t.height*100};return r.x+`% `+r.y+`%`}function We(e,t){let{data:{value:n}}=e,{data:{value:r}}=t;return n-r}function Ge(e,t){let{data:{value:n}}=e,{data:{value:r}}=t;return r-n}function Ke(e){let{left:t,top:n,height:r,width:i}=e;return[{x:t,y:n},{x:t+i,y:n},{x:t,y:n+r},{x:t+i,y:n+r}]}function qe(e,t){if(!e||e.length===0)return null;let[n]=e;return t?n[t]:n}function Je(e,t){let n=Math.max(t.top,e.top),r=Math.max(t.left,e.left),i=Math.min(t.left+t.width,e.left+e.width),a=Math.min(t.top+t.height,e.top+e.height),o=i-r,s=a-n;if(r<i&&n<a){let n=t.width*t.height,r=e.width*e.height,i=o*s,a=i/(n+r-i);return Number(a.toFixed(4))}return 0}function Ye(e,t,n){return{...e,scaleX:t&&n?t.width/n.width:1,scaleY:t&&n?t.height/n.height:1}}function Xe(e,t){return e&&t?{x:e.left-t.left,y:e.top-t.top}:dn}function Ze(e){return function(t){return[...arguments].slice(1).reduce((t,n)=>({...t,top:t.top+e*n.y,bottom:t.bottom+e*n.y,left:t.left+e*n.x,right:t.right+e*n.x}),{...t})}}function Qe(e){if(e.startsWith(`matrix3d(`)){let t=e.slice(9,-1).split(/, /);return{x:+t[12],y:+t[13],scaleX:+t[0],scaleY:+t[5]}}else if(e.startsWith(`matrix(`)){let t=e.slice(7,-1).split(/, /);return{x:+t[4],y:+t[5],scaleX:+t[0],scaleY:+t[3]}}return null}function $e(e,t,n){let r=Qe(t);if(!r)return e;let{scaleX:i,scaleY:a,x:o,y:s}=r,c=e.left-o-(1-i)*parseFloat(n),l=e.top-s-(1-a)*parseFloat(n.slice(n.indexOf(` `)+1)),u=i?e.width/i:e.width,d=a?e.height/a:e.height;return{width:u,height:d,top:l,right:c+u,bottom:l+d,left:c}}function et(e,t){t===void 0&&(t=hn);let n=e.getBoundingClientRect();if(t.ignoreTransform){let{transform:t,transformOrigin:r}=L(e).getComputedStyle(e);t&&(n=$e(n,t,r))}let{top:r,left:i,width:a,height:o,bottom:s,right:c}=n;return{top:r,left:i,width:a,height:o,bottom:s,right:c}}function tt(e){return et(e,{ignoreTransform:!0})}function nt(e){let t=e.innerWidth,n=e.innerHeight;return{top:0,left:0,right:t,bottom:n,width:t,height:n}}function rt(e,t){return t===void 0&&(t=L(e).getComputedStyle(e)),t.position===`fixed`}function it(e,t){t===void 0&&(t=L(e).getComputedStyle(e));let n=/(auto|scroll|overlay)/;return[`overflow`,`overflowX`,`overflowY`].some(e=>{let r=t[e];return typeof r==`string`?n.test(r):!1})}function at(e,t){let n=[];function r(i){if(t!=null&&n.length>=t||!i)return n;if(R(i)&&i.scrollingElement!=null&&!n.includes(i.scrollingElement))return n.push(i.scrollingElement),n;if(!z(i)||ce(i)||n.includes(i))return n;let a=L(e).getComputedStyle(i);return i!==e&&it(i,a)&&n.push(i),rt(i,a)?n:r(i.parentNode)}return e?r(e):n}function ot(e){let[t]=at(e,1);return t??null}function st(e){return!Se||!e?null:se(e)?e:I(e)?R(e)||e===B(e).scrollingElement?window:z(e)?e:null:null}function ct(e){return se(e)?e.scrollX:e.scrollLeft}function lt(e){return se(e)?e.scrollY:e.scrollTop}function ut(e){return{x:ct(e),y:lt(e)}}function dt(e){return!Se||!e?!1:e===document.scrollingElement}function ft(e){let t={x:0,y:0},n=dt(e)?{height:window.innerHeight,width:window.innerWidth}:{height:e.clientHeight,width:e.clientWidth},r={x:e.scrollWidth-n.width,y:e.scrollHeight-n.height};return{isTop:e.scrollTop<=t.y,isLeft:e.scrollLeft<=t.x,isBottom:e.scrollTop>=r.y,isRight:e.scrollLeft>=r.x,maxScroll:r,minScroll:t}}function pt(e,t,n,r,i){let{top:a,left:o,right:s,bottom:c}=n;r===void 0&&(r=10),i===void 0&&(i=gn);let{isTop:l,isBottom:u,isLeft:d,isRight:f}=ft(e),p={x:0,y:0},m={x:0,y:0},h={height:t.height*i.y,width:t.width*i.x};return!l&&a<=t.top+h.height?(p.y=W.Backward,m.y=r*Math.abs((t.top+h.height-a)/h.height)):!u&&c>=t.bottom-h.height&&(p.y=W.Forward,m.y=r*Math.abs((t.bottom-h.height-c)/h.height)),!f&&s>=t.right-h.width?(p.x=W.Forward,m.x=r*Math.abs((t.right-h.width-s)/h.width)):!d&&o<=t.left+h.width&&(p.x=W.Backward,m.x=r*Math.abs((t.left+h.width-o)/h.width)),{direction:p,speed:m}}function mt(e){if(e===document.scrollingElement){let{innerWidth:e,innerHeight:t}=window;return{top:0,left:0,right:e,bottom:t,width:e,height:t}}let{top:t,left:n,right:r,bottom:i}=e.getBoundingClientRect();return{top:t,left:n,right:r,bottom:i,width:e.clientWidth,height:e.clientHeight}}function ht(e){return e.reduce((e,t)=>Te(e,ut(t)),dn)}function gt(e){return e.reduce((e,t)=>e+ct(t),0)}function _t(e){return e.reduce((e,t)=>e+lt(t),0)}function vt(e,t){if(t===void 0&&(t=et),!e)return;let{top:n,left:r,bottom:i,right:a}=t(e);ot(e)&&(i<=0||a<=0||n>=window.innerHeight||r>=window.innerWidth)&&e.scrollIntoView({block:`center`,inline:`center`})}function yt(e){let{EventTarget:t}=L(e);return e instanceof t?e:B(e)}function bt(e,t){let n=Math.abs(e.x),r=Math.abs(e.y);return typeof t==`number`?Math.sqrt(n**2+r**2)>t:`x`in t&&`y`in t?n>t.x&&r>t.y:`x`in t?n>t.x:`y`in t?r>t.y:!1}function xt(e){e.preventDefault()}function St(e){e.stopPropagation()}function Ct(e){return!!(e&&`distance`in e)}function wt(e){return!!(e&&`delay`in e)}function Tt(e){let{acceleration:t,activator:n=Mn.Pointer,canScroll:r,draggingRect:i,enabled:a,interval:o=5,order:s=Nn.TreeOrder,pointerCoordinates:c,scrollableAncestors:l,scrollableAncestorRects:u,delta:d,threshold:f}=e,p=Et({delta:d,disabled:!a}),[m,h]=ue(),g=(0,H.useRef)({x:0,y:0}),_=(0,H.useRef)({x:0,y:0}),v=(0,H.useMemo)(()=>{switch(n){case Mn.Pointer:return c?{top:c.y,bottom:c.y,left:c.x,right:c.x}:null;case Mn.DraggableRect:return i}},[n,i,c]),y=(0,H.useRef)(null),b=(0,H.useCallback)(()=>{let e=y.current;if(!e)return;let t=g.current.x*_.current.x,n=g.current.y*_.current.y;e.scrollBy(t,n)},[]),x=(0,H.useMemo)(()=>s===Nn.TreeOrder?[...l].reverse():l,[s,l]);(0,H.useEffect)(()=>{if(!a||!l.length||!v){h();return}for(let e of x){if(r?.(e)===!1)continue;let n=u[l.indexOf(e)];if(!n)continue;let{direction:i,speed:a}=pt(e,n,v,t,f);for(let e of[`x`,`y`])p[e][i[e]]||(a[e]=0,i[e]=0);if(a.x>0||a.y>0){h(),y.current=e,m(b,o),g.current=a,_.current=i;return}}g.current={x:0,y:0},_.current={x:0,y:0},h()},[t,b,r,h,a,o,JSON.stringify(v),JSON.stringify(p),m,l,x,u,JSON.stringify(f)])}function Et(e){let{delta:t,disabled:n}=e,r=me(t);return fe(e=>{if(n||!r||!e)return Pn;let i={x:Math.sign(t.x-r.x),y:Math.sign(t.y-r.y)};return{x:{[W.Backward]:e.x[W.Backward]||i.x===-1,[W.Forward]:e.x[W.Forward]||i.x===1},y:{[W.Backward]:e.y[W.Backward]||i.y===-1,[W.Forward]:e.y[W.Forward]||i.y===1}}},[n,t,r])}function Dt(e,t){let n=t==null?void 0:e.get(t),r=n?n.node.current:null;return fe(e=>t==null?null:r??e??null,[r,t])}function Ot(e,t){return(0,H.useMemo)(()=>e.reduce((e,n)=>{let{sensor:r}=n,i=r.activators.map(e=>({eventName:e.eventName,handler:t(e.handler,n)}));return[...e,...i]},[]),[e,t])}function kt(e,t){let{dragging:n,dependencies:r,config:i}=t,[a,o]=(0,H.useState)(null),{frequency:s,measure:c,strategy:l}=i,u=(0,H.useRef)(e),d=g(),f=de(d),p=(0,H.useCallback)(function(e){e===void 0&&(e=[]),!f.current&&o(t=>t===null?e:t.concat(e.filter(e=>!t.includes(e))))},[f]),m=(0,H.useRef)(null),h=fe(t=>{if(d&&!n)return Ln;if(!t||t===Ln||u.current!==e||a!=null){let t=new Map;for(let n of e){if(!n)continue;if(a&&a.length>0&&!a.includes(n.id)&&n.rect.current){t.set(n.id,n.rect.current);continue}let e=n.node.current,r=e?new vn(c(e),e):null;n.rect.current=r,r&&t.set(n.id,r)}return t}return t},[e,a,n,d,c]);return(0,H.useEffect)(()=>{u.current=e},[e]),(0,H.useEffect)(()=>{d||p()},[n,d]),(0,H.useEffect)(()=>{a&&a.length>0&&o(null)},[JSON.stringify(a)]),(0,H.useEffect)(()=>{d||typeof s!=`number`||m.current!==null||(m.current=setTimeout(()=>{p(),m.current=null},s))},[s,d,p,...r]),{droppableRects:h,measureDroppableContainers:p,measuringScheduled:a!=null};function g(){switch(l){case Fn.Always:return!1;case Fn.BeforeDragging:return n;default:return!n}}}function At(e,t){return fe(n=>e?n||(typeof t==`function`?t(e):e):null,[t,e])}function jt(e,t){return At(e,t)}function Mt(e){let{callback:t,disabled:n}=e,r=le(t),i=(0,H.useMemo)(()=>{if(n||typeof window>`u`||window.MutationObserver===void 0)return;let{MutationObserver:e}=window;return new e(r)},[r,n]);return(0,H.useEffect)(()=>()=>i?.disconnect(),[i]),i}function Nt(e){let{callback:t,disabled:n}=e,r=le(t),i=(0,H.useMemo)(()=>{if(n||typeof window>`u`||window.ResizeObserver===void 0)return;let{ResizeObserver:e}=window;return new e(r)},[n]);return(0,H.useEffect)(()=>()=>i?.disconnect(),[i]),i}function Pt(e){return new vn(et(e),e)}function Ft(e,t,n){t===void 0&&(t=Pt);let[r,i]=(0,H.useState)(null);function a(){i(r=>{if(!e)return null;if(e.isConnected===!1)return r??n??null;let i=t(e);return JSON.stringify(r)===JSON.stringify(i)?r:i})}let o=Mt({callback(t){if(e)for(let n of t){let{type:t,target:r}=n;if(t===`childList`&&r instanceof HTMLElement&&r.contains(e)){a();break}}}}),s=Nt({callback:a});return Ce(()=>{a(),e?(s?.observe(e),o?.observe(document.body,{childList:!0,subtree:!0})):(s?.disconnect(),o?.disconnect())},[e]),r}function It(e){return Xe(e,At(e))}function Lt(e){let t=(0,H.useRef)(e),n=fe(n=>e?n&&n!==Rn&&e&&t.current&&e.parentNode===t.current.parentNode?n:at(e):Rn,[e]);return(0,H.useEffect)(()=>{t.current=e},[e]),n}function Rt(e){let[t,n]=(0,H.useState)(null),r=(0,H.useRef)(e),i=(0,H.useCallback)(e=>{let t=st(e.target);t&&n(e=>e?(e.set(t,ut(t)),new Map(e)):null)},[]);return(0,H.useEffect)(()=>{let t=r.current;if(e!==t){a(t);let o=e.map(e=>{let t=st(e);return t?(t.addEventListener(`scroll`,i,{passive:!0}),[t,ut(t)]):null}).filter(e=>e!=null);n(o.length?new Map(o):null),r.current=e}return()=>{a(e),a(t)};function a(e){e.forEach(e=>{st(e)?.removeEventListener(`scroll`,i)})}},[i,e]),(0,H.useMemo)(()=>e.length?t?Array.from(t.values()).reduce((e,t)=>Te(e,t),dn):ht(e):dn,[e,t])}function zt(e,t){t===void 0&&(t=[]);let n=(0,H.useRef)(null);return(0,H.useEffect)(()=>{n.current=null},t),(0,H.useEffect)(()=>{let t=e!==dn;t&&!n.current&&(n.current=e),!t&&n.current&&(n.current=null)},[e]),n.current?Ee(e,n.current):dn}function Bt(e){(0,H.useEffect)(()=>{if(!Se)return;let t=e.map(e=>{let{sensor:t}=e;return t.setup==null?void 0:t.setup()});return()=>{for(let e of t)e?.()}},e.map(e=>{let{sensor:t}=e;return t}))}function Vt(e,t){return(0,H.useMemo)(()=>e.reduce((e,n)=>{let{eventName:r,handler:i}=n;return e[r]=e=>{i(e,t)},e},{}),[e,t])}function Ht(e){return(0,H.useMemo)(()=>e?nt(e):null,[e])}function Ut(e,t){t===void 0&&(t=et);let[n]=e,r=Ht(n?L(n):null),[i,a]=(0,H.useState)(zn);function o(){a(()=>e.length?e.map(e=>dt(e)?r:new vn(t(e),e)):zn)}let s=Nt({callback:o});return Ce(()=>{s?.disconnect(),o(),e.forEach(e=>s?.observe(e))},[e]),i}function Wt(e){if(!e)return null;if(e.children.length>1)return e;let t=e.children[0];return z(t)?t:e}function Gt(e){let{measure:t}=e,[n,r]=(0,H.useState)(null),i=Nt({callback:(0,H.useCallback)(e=>{for(let{target:n}of e)if(z(n)){r(e=>{let r=t(n);return e?{...e,width:r.width,height:r.height}:r});break}},[t])}),[a,o]=pe((0,H.useCallback)(e=>{let n=Wt(e);i?.disconnect(),n&&i?.observe(n),r(n?t(n):null)},[t,i]));return(0,H.useMemo)(()=>({nodeRef:a,rect:n,setRef:o}),[n,a,o])}function Kt(){return{draggable:{active:null,initialCoordinates:{x:0,y:0},nodes:new Map,translate:{x:0,y:0}},droppable:{containers:new Un}}}function qt(e,t){switch(t.type){case U.DragStart:return{...e,draggable:{...e.draggable,initialCoordinates:t.initialCoordinates,active:t.active}};case U.DragMove:return e.draggable.active==null?e:{...e,draggable:{...e.draggable,translate:{x:t.coordinates.x-e.draggable.initialCoordinates.x,y:t.coordinates.y-e.draggable.initialCoordinates.y}}};case U.DragEnd:case U.DragCancel:return{...e,draggable:{...e.draggable,active:null,initialCoordinates:{x:0,y:0},translate:{x:0,y:0}}};case U.RegisterDroppable:{let{element:n}=t,{id:r}=n,i=new Un(e.droppable.containers);return i.set(r,n),{...e,droppable:{...e.droppable,containers:i}}}case U.SetDroppableDisabled:{let{id:n,key:r,disabled:i}=t,a=e.droppable.containers.get(n);if(!a||r!==a.key)return e;let o=new Un(e.droppable.containers);return o.set(n,{...a,disabled:i}),{...e,droppable:{...e.droppable,containers:o}}}case U.UnregisterDroppable:{let{id:n,key:r}=t,i=e.droppable.containers.get(n);if(!i||r!==i.key)return e;let a=new Un(e.droppable.containers);return a.delete(n),{...e,droppable:{...e.droppable,containers:a}}}default:return e}}function Jt(e){let{disabled:t}=e,{active:n,activatorEvent:r,draggableNodes:i}=(0,H.useContext)(Kn),a=me(r),o=me(n?.id);return(0,H.useEffect)(()=>{if(!t&&!r&&a&&o!=null){if(!ve(a)||document.activeElement===a.target)return;let e=i.get(o);if(!e)return;let{activatorNode:t,node:n}=e;if(!t.current&&!n.current)return;requestAnimationFrame(()=>{for(let e of[t.current,n.current]){if(!e)continue;let t=xe(e);if(t){t.focus();break}}})}},[r,t,i,o,a]),null}function Yt(e,t){let{transform:n,...r}=t;return e!=null&&e.length?e.reduce((e,t)=>t({transform:e,...r}),n):n}function Xt(e){return(0,H.useMemo)(()=>({draggable:{...Hn.draggable,...e?.draggable},droppable:{...Hn.droppable,...e?.droppable},dragOverlay:{...Hn.dragOverlay,...e?.dragOverlay}}),[e?.draggable,e?.droppable,e?.dragOverlay])}function Zt(e){let{activeNode:t,measure:n,initialRect:r,config:i=!0}=e,a=(0,H.useRef)(!1),{x:o,y:s}=typeof i==`boolean`?{x:i,y:i}:i;Ce(()=>{if(!o&&!s||!t){a.current=!1;return}if(a.current||!r)return;let e=t?.node.current;if(!e||e.isConnected===!1)return;let i=Xe(n(e),r);if(o||(i.x=0),s||(i.y=0),a.current=!0,Math.abs(i.x)>0||Math.abs(i.y)>0){let t=ot(e);t&&t.scrollBy({top:i.y,left:i.x})}},[t,o,s,r,n])}function Qt(e){let{id:t,data:n,disabled:r=!1,attributes:i}=e,a=he($n),{activators:o,activatorEvent:s,active:c,activeNodeRect:l,ariaDescribedById:u,draggableNodes:d,over:f}=(0,H.useContext)(Kn),{role:p=Qn,roleDescription:m=`draggable`,tabIndex:h=0}=i??{},g=c?.id===t,_=(0,H.useContext)(g?Jn:Zn),[v,y]=pe(),[b,x]=pe(),S=Vt(o,t),C=de(n);return Ce(()=>(d.set(t,{id:t,key:a,node:v,activatorNode:b,data:C}),()=>{let e=d.get(t);e&&e.key===a&&d.delete(t)}),[d,t]),{active:c,activatorEvent:s,activeNodeRect:l,attributes:(0,H.useMemo)(()=>({role:p,tabIndex:h,"aria-disabled":r,"aria-pressed":g&&p===Qn?!0:void 0,"aria-roledescription":m,"aria-describedby":u.draggable}),[r,p,h,g,m,u.draggable]),isDragging:g,listeners:r?void 0:S,node:v,over:f,setNodeRef:y,setActivatorNodeRef:x,transform:_}}function $t(){return(0,H.useContext)(qn)}function en(e){let{data:t,disabled:n=!1,id:r,resizeObserverConfig:i}=e,a=he(er),{active:o,dispatch:s,over:c,measureDroppableContainers:l}=(0,H.useContext)(Kn),u=(0,H.useRef)({disabled:n}),d=(0,H.useRef)(!1),f=(0,H.useRef)(null),p=(0,H.useRef)(null),{disabled:m,updateMeasurementsFor:h,timeout:g}={...tr,...i},_=de(h??r),v=Nt({callback:(0,H.useCallback)(()=>{if(!d.current){d.current=!0;return}p.current!=null&&clearTimeout(p.current),p.current=setTimeout(()=>{l(Array.isArray(_.current)?_.current:[_.current]),p.current=null},g)},[g]),disabled:m||!o}),[y,b]=pe((0,H.useCallback)((e,t)=>{v&&(t&&(v.unobserve(t),d.current=!1),e&&v.observe(e))},[v])),x=de(t);return(0,H.useEffect)(()=>{!v||!y.current||(v.disconnect(),d.current=!1,v.observe(y.current))},[y,v]),(0,H.useEffect)(()=>(s({type:U.RegisterDroppable,element:{id:r,key:a,disabled:n,node:y,rect:f,data:x}}),()=>s({type:U.UnregisterDroppable,key:a,id:r})),[r]),(0,H.useEffect)(()=>{n!==u.current.disabled&&(s({type:U.SetDroppableDisabled,id:r,key:a,disabled:n}),u.current.disabled=n)},[r,a,n,s]),{active:o,rect:f,isOver:c?.id===r,node:y,over:c,setNodeRef:b}}function tn(e){let{animation:t,children:n}=e,[r,i]=(0,H.useState)(null),[a,o]=(0,H.useState)(null),s=me(n);return!n&&!r&&s&&i(s),Ce(()=>{if(!a)return;let e=r?.key,n=r?.props.id;if(e==null||n==null){i(null);return}Promise.resolve(t(n,a)).then(()=>{i(null)})},[t,r,a]),H.createElement(H.Fragment,null,n,r?(0,H.cloneElement)(r,{ref:o}):null)}function nn(e){let{children:t}=e;return H.createElement(Kn.Provider,{value:Gn},H.createElement(Jn.Provider,{value:nr},t))}function rn(e){let{config:t,draggableNodes:n,droppableContainers:r,measuringConfiguration:i}=e;return le((e,a)=>{if(t===null)return;let o=n.get(e);if(!o)return;let s=o.node.current;if(!s)return;let c=Wt(a);if(!c)return;let{transform:l}=L(a).getComputedStyle(a),u=Qe(l);if(!u)return;let d=typeof t==`function`?t:an(t);return vt(s,i.draggable.measure),d({active:{id:e,data:o.data,node:s,rect:i.draggable.measure(s)},draggableNodes:n,dragOverlay:{node:a,rect:i.dragOverlay.measure(c)},droppableContainers:r,measuringConfiguration:i,transform:u})})}function an(e){let{duration:t,easing:n,sideEffects:r,keyframes:i}={...cr,...e};return e=>{let{active:a,dragOverlay:o,transform:s,...c}=e;if(!t)return;let l={x:o.rect.left-a.rect.left,y:o.rect.top-a.rect.top},u={scaleX:s.scaleX===1?1:a.rect.width*s.scaleX/o.rect.width,scaleY:s.scaleY===1?1:a.rect.height*s.scaleY/o.rect.height},d={x:s.x-l.x,y:s.y-l.y,...u},f=i({...c,active:a,dragOverlay:o,transform:{initial:s,final:d}}),[p]=f,m=f[f.length-1];if(JSON.stringify(p)===JSON.stringify(m))return;let h=r?.({active:a,dragOverlay:o,...c}),g=o.node.animate(f,{duration:t,easing:n,fill:`forwards`});return new Promise(e=>{g.onfinish=()=>{h?.(),e()}})}}function on(e){return(0,H.useMemo)(()=>{if(e!=null)return lr++,lr},[e])}var H,sn,cn,ln,un,U,dn,fn,pn,mn,hn,W,gn,_n,vn,yn,bn,G,xn,Sn,Cn,wn,Tn,En,Dn,On,kn,An,jn,Mn,Nn,Pn,Fn,In,Ln,Rn,zn,Bn,Vn,Hn,Un,Wn,Gn,Kn,qn,Jn,Yn,Xn,Zn,Qn,$n,er,tr,nr,rr,ir,ar,or,sr,cr,lr,ur,dr=e((()=>{H=t(m()),sn=t(c()),ke(),Fe(),cn=(0,H.createContext)(null),ln={draggable:`
    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  `},un={onDragStart(e){let{active:t}=e;return`Picked up draggable item `+t.id+`.`},onDragOver(e){let{active:t,over:n}=e;return n?`Draggable item `+t.id+` was moved over droppable area `+n.id+`.`:`Draggable item `+t.id+` is no longer over a droppable area.`},onDragEnd(e){let{active:t,over:n}=e;return n?`Draggable item `+t.id+` was dropped over droppable area `+n.id:`Draggable item `+t.id+` was dropped.`},onDragCancel(e){let{active:t}=e;return`Dragging was cancelled. Draggable item `+t.id+` was dropped.`}},(function(e){e.DragStart=`dragStart`,e.DragMove=`dragMove`,e.DragEnd=`dragEnd`,e.DragCancel=`dragCancel`,e.DragOver=`dragOver`,e.RegisterDroppable=`registerDroppable`,e.SetDroppableDisabled=`setDroppableDisabled`,e.UnregisterDroppable=`unregisterDroppable`})(U||={}),dn=Object.freeze({x:0,y:0}),fn=e=>{let{collisionRect:t,droppableRects:n,droppableContainers:r}=e,i=Ke(t),a=[];for(let e of r){let{id:t}=e,r=n.get(t);if(r){let n=Ke(r),o=i.reduce((e,t,r)=>e+He(n[r],t),0),s=Number((o/4).toFixed(4));a.push({id:t,data:{droppableContainer:e,value:s}})}}return a.sort(We)},pn=e=>{let{collisionRect:t,droppableRects:n,droppableContainers:r}=e,i=[];for(let e of r){let{id:r}=e,a=n.get(r);if(a){let n=Je(a,t);n>0&&i.push({id:r,data:{droppableContainer:e,value:n}})}}return i.sort(Ge)},mn=Ze(1),hn={ignoreTransform:!1},(function(e){e[e.Forward=1]=`Forward`,e[e.Backward=-1]=`Backward`})(W||={}),gn={x:.2,y:.2},_n=[[`x`,[`left`,`right`],gt],[`y`,[`top`,`bottom`],_t]],vn=class{constructor(e,t){this.rect=void 0,this.width=void 0,this.height=void 0,this.top=void 0,this.bottom=void 0,this.right=void 0,this.left=void 0;let n=at(t),r=ht(n);this.rect={...e},this.width=e.width,this.height=e.height;for(let[e,t,i]of _n)for(let a of t)Object.defineProperty(this,a,{get:()=>{let t=i(n),o=r[e]-t;return this.rect[a]+o},enumerable:!0});Object.defineProperty(this,`rect`,{enumerable:!1})}},yn=class{constructor(e){this.target=void 0,this.listeners=[],this.removeAll=()=>{this.listeners.forEach(e=>this.target?.removeEventListener(...e))},this.target=e}add(e,t,n){var r;(r=this.target)==null||r.addEventListener(e,t,n),this.listeners.push([e,t,n])}},(function(e){e.Click=`click`,e.DragStart=`dragstart`,e.Keydown=`keydown`,e.ContextMenu=`contextmenu`,e.Resize=`resize`,e.SelectionChange=`selectionchange`,e.VisibilityChange=`visibilitychange`})(bn||={}),(function(e){e.Space=`Space`,e.Down=`ArrowDown`,e.Right=`ArrowRight`,e.Left=`ArrowLeft`,e.Up=`ArrowUp`,e.Esc=`Escape`,e.Enter=`Enter`,e.Tab=`Tab`})(G||={}),xn={start:[G.Space,G.Enter],cancel:[G.Esc],end:[G.Space,G.Enter,G.Tab]},Sn=(e,t)=>{let{currentCoordinates:n}=t;switch(e.code){case G.Right:return{...n,x:n.x+25};case G.Left:return{...n,x:n.x-25};case G.Down:return{...n,y:n.y+25};case G.Up:return{...n,y:n.y-25}}},Cn=class{constructor(e){this.props=void 0,this.autoScrollEnabled=!1,this.referenceCoordinates=void 0,this.listeners=void 0,this.windowListeners=void 0,this.props=e;let{event:{target:t}}=e;this.props=e,this.listeners=new yn(B(t)),this.windowListeners=new yn(L(t)),this.handleKeyDown=this.handleKeyDown.bind(this),this.handleCancel=this.handleCancel.bind(this),this.attach()}attach(){this.handleStart(),this.windowListeners.add(bn.Resize,this.handleCancel),this.windowListeners.add(bn.VisibilityChange,this.handleCancel),setTimeout(()=>this.listeners.add(bn.Keydown,this.handleKeyDown))}handleStart(){let{activeNode:e,onStart:t}=this.props,n=e.node.current;n&&vt(n),t(dn)}handleKeyDown(e){if(ve(e)){let{active:t,context:n,options:r}=this.props,{keyboardCodes:i=xn,coordinateGetter:a=Sn,scrollBehavior:o=`smooth`}=r,{code:s}=e;if(i.end.includes(s)){this.handleEnd(e);return}if(i.cancel.includes(s)){this.handleCancel(e);return}let{collisionRect:c}=n.current,l=c?{x:c.left,y:c.top}:dn;this.referenceCoordinates||=l;let u=a(e,{active:t,context:n.current,currentCoordinates:l});if(u){let t=Ee(u,l),r={x:0,y:0},{scrollableAncestors:i}=n.current;for(let n of i){let i=e.code,{isTop:a,isRight:s,isLeft:c,isBottom:l,maxScroll:d,minScroll:f}=ft(n),p=mt(n),m={x:Math.min(i===G.Right?p.right-p.width/2:p.right,Math.max(i===G.Right?p.left:p.left+p.width/2,u.x)),y:Math.min(i===G.Down?p.bottom-p.height/2:p.bottom,Math.max(i===G.Down?p.top:p.top+p.height/2,u.y))},h=i===G.Right&&!s||i===G.Left&&!c,g=i===G.Down&&!l||i===G.Up&&!a;if(h&&m.x!==u.x){let e=n.scrollLeft+t.x,a=i===G.Right&&e<=d.x||i===G.Left&&e>=f.x;if(a&&!t.y){n.scrollTo({left:e,behavior:o});return}a?r.x=n.scrollLeft-e:r.x=i===G.Right?n.scrollLeft-d.x:n.scrollLeft-f.x,r.x&&n.scrollBy({left:-r.x,behavior:o});break}else if(g&&m.y!==u.y){let e=n.scrollTop+t.y,a=i===G.Down&&e<=d.y||i===G.Up&&e>=f.y;if(a&&!t.x){n.scrollTo({top:e,behavior:o});return}a?r.y=n.scrollTop-e:r.y=i===G.Down?n.scrollTop-d.y:n.scrollTop-f.y,r.y&&n.scrollBy({top:-r.y,behavior:o});break}}this.handleMove(e,Te(Ee(u,this.referenceCoordinates),r))}}}handleMove(e,t){let{onMove:n}=this.props;e.preventDefault(),n(t)}handleEnd(e){let{onEnd:t}=this.props;e.preventDefault(),this.detach(),t()}handleCancel(e){let{onCancel:t}=this.props;e.preventDefault(),this.detach(),t()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll()}},Cn.activators=[{eventName:`onKeyDown`,handler:(e,t,n)=>{let{keyboardCodes:r=xn,onActivation:i}=t,{active:a}=n,{code:o}=e.nativeEvent;if(r.start.includes(o)){let t=a.activatorNode.current;return t&&e.target!==t?!1:(e.preventDefault(),i?.({event:e.nativeEvent}),!0)}return!1}}],wn=class{constructor(e,t,n){n===void 0&&(n=yt(e.event.target)),this.props=void 0,this.events=void 0,this.autoScrollEnabled=!0,this.document=void 0,this.activated=!1,this.initialCoordinates=void 0,this.timeoutId=null,this.listeners=void 0,this.documentListeners=void 0,this.windowListeners=void 0,this.props=e,this.events=t;let{event:r}=e,{target:i}=r;this.props=e,this.events=t,this.document=B(i),this.documentListeners=new yn(this.document),this.listeners=new yn(n),this.windowListeners=new yn(L(i)),this.initialCoordinates=be(r)??dn,this.handleStart=this.handleStart.bind(this),this.handleMove=this.handleMove.bind(this),this.handleEnd=this.handleEnd.bind(this),this.handleCancel=this.handleCancel.bind(this),this.handleKeydown=this.handleKeydown.bind(this),this.removeTextSelection=this.removeTextSelection.bind(this),this.attach()}attach(){let{events:e,props:{options:{activationConstraint:t,bypassActivationConstraint:n}}}=this;if(this.listeners.add(e.move.name,this.handleMove,{passive:!1}),this.listeners.add(e.end.name,this.handleEnd),e.cancel&&this.listeners.add(e.cancel.name,this.handleCancel),this.windowListeners.add(bn.Resize,this.handleCancel),this.windowListeners.add(bn.DragStart,xt),this.windowListeners.add(bn.VisibilityChange,this.handleCancel),this.windowListeners.add(bn.ContextMenu,xt),this.documentListeners.add(bn.Keydown,this.handleKeydown),t){if(n!=null&&n({event:this.props.event,activeNode:this.props.activeNode,options:this.props.options}))return this.handleStart();if(wt(t)){this.timeoutId=setTimeout(this.handleStart,t.delay),this.handlePending(t);return}if(Ct(t)){this.handlePending(t);return}}this.handleStart()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll(),setTimeout(this.documentListeners.removeAll,50),this.timeoutId!==null&&(clearTimeout(this.timeoutId),this.timeoutId=null)}handlePending(e,t){let{active:n,onPending:r}=this.props;r(n,e,this.initialCoordinates,t)}handleStart(){let{initialCoordinates:e}=this,{onStart:t}=this.props;e&&(this.activated=!0,this.documentListeners.add(bn.Click,St,{capture:!0}),this.removeTextSelection(),this.documentListeners.add(bn.SelectionChange,this.removeTextSelection),t(e))}handleMove(e){let{activated:t,initialCoordinates:n,props:r}=this,{onMove:i,options:{activationConstraint:a}}=r;if(!n)return;let o=be(e)??dn,s=Ee(n,o);if(!t&&a){if(Ct(a)){if(a.tolerance!=null&&bt(s,a.tolerance))return this.handleCancel();if(bt(s,a.distance))return this.handleStart()}if(wt(a)&&bt(s,a.tolerance))return this.handleCancel();this.handlePending(a,s);return}e.cancelable&&e.preventDefault(),i(o)}handleEnd(){let{onAbort:e,onEnd:t}=this.props;this.detach(),this.activated||e(this.props.active),t()}handleCancel(){let{onAbort:e,onCancel:t}=this.props;this.detach(),this.activated||e(this.props.active),t()}handleKeydown(e){e.code===G.Esc&&this.handleCancel()}removeTextSelection(){var e;(e=this.document.getSelection())==null||e.removeAllRanges()}},Tn={cancel:{name:`pointercancel`},move:{name:`pointermove`},end:{name:`pointerup`}},En=class extends wn{constructor(e){let{event:t}=e,n=B(t.target);super(e,Tn,n)}},En.activators=[{eventName:`onPointerDown`,handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t;return!n.isPrimary||n.button!==0?!1:(r?.({event:n}),!0)}}],Dn={move:{name:`mousemove`},end:{name:`mouseup`}},(function(e){e[e.RightClick=2]=`RightClick`})(On||={}),kn=class extends wn{constructor(e){super(e,Dn,B(e.event.target))}},kn.activators=[{eventName:`onMouseDown`,handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t;return n.button===On.RightClick?!1:(r?.({event:n}),!0)}}],An={cancel:{name:`touchcancel`},move:{name:`touchmove`},end:{name:`touchend`}},jn=class extends wn{constructor(e){super(e,An)}static setup(){return window.addEventListener(An.move.name,e,{capture:!1,passive:!1}),function(){window.removeEventListener(An.move.name,e)};function e(){}}},jn.activators=[{eventName:`onTouchStart`,handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t,{touches:i}=n;return i.length>1?!1:(r?.({event:n}),!0)}}],(function(e){e[e.Pointer=0]=`Pointer`,e[e.DraggableRect=1]=`DraggableRect`})(Mn||={}),(function(e){e[e.TreeOrder=0]=`TreeOrder`,e[e.ReversedTreeOrder=1]=`ReversedTreeOrder`})(Nn||={}),Pn={x:{[W.Backward]:!1,[W.Forward]:!1},y:{[W.Backward]:!1,[W.Forward]:!1}},(function(e){e[e.Always=0]=`Always`,e[e.BeforeDragging=1]=`BeforeDragging`,e[e.WhileDragging=2]=`WhileDragging`})(Fn||={}),(function(e){e.Optimized=`optimized`})(In||={}),Ln=new Map,Rn=[],zn=[],Bn=[{sensor:En,options:{}},{sensor:Cn,options:{}}],Vn={current:{}},Hn={draggable:{measure:tt},droppable:{measure:tt,strategy:Fn.WhileDragging,frequency:In.Optimized},dragOverlay:{measure:et}},Un=class extends Map{get(e){return e==null?void 0:super.get(e)??void 0}toArray(){return Array.from(this.values())}getEnabled(){return this.toArray().filter(e=>{let{disabled:t}=e;return!t})}getNodeFor(e){return this.get(e)?.node.current??void 0}},Wn={activatorEvent:null,active:null,activeNode:null,activeNodeRect:null,collisions:null,containerNodeRect:null,draggableNodes:new Map,droppableRects:new Map,droppableContainers:new Un,over:null,dragOverlay:{nodeRef:{current:null},rect:null,setRef:ze},scrollableAncestors:[],scrollableAncestorRects:[],measuringConfiguration:Hn,measureDroppableContainers:ze,windowRect:null,measuringScheduled:!1},Gn={activatorEvent:null,activators:[],active:null,activeNodeRect:null,ariaDescribedById:{draggable:``},dispatch:ze,draggableNodes:new Map,over:null,measureDroppableContainers:ze},Kn=(0,H.createContext)(Gn),qn=(0,H.createContext)(Wn),Jn=(0,H.createContext)({...dn,scaleX:1,scaleY:1}),(function(e){e[e.Uninitialized=0]=`Uninitialized`,e[e.Initializing=1]=`Initializing`,e[e.Initialized=2]=`Initialized`})(Yn||={}),Xn=(0,H.memo)(function(e){let{id:t,accessibility:n,autoScroll:r=!0,children:i,sensors:a=Bn,collisionDetection:o=pn,measuring:s,modifiers:c,...l}=e,[u,d]=(0,H.useReducer)(qt,void 0,Kt),[f,p]=Le(),[m,h]=(0,H.useState)(Yn.Uninitialized),g=m===Yn.Initialized,{draggable:{active:_,nodes:v,translate:y},droppable:{containers:b}}=u,x=_==null?null:v.get(_),S=(0,H.useRef)({initial:null,translated:null}),C=(0,H.useMemo)(()=>_==null?null:{id:_,data:x?.data??Vn,rect:S},[_,x]),w=(0,H.useRef)(null),[T,ee]=(0,H.useState)(null),[E,te]=(0,H.useState)(null),D=de(l,Object.values(l)),O=he(`DndDescribedBy`,t),ne=(0,H.useMemo)(()=>b.getEnabled(),[b]),re=Xt(s),{droppableRects:k,measureDroppableContainers:ie,measuringScheduled:ae}=kt(ne,{dragging:g,dependencies:[y.x,y.y],config:re.droppable}),A=Dt(v,_),j=(0,H.useMemo)(()=>E?be(E):null,[E]),M=Ne(),N=jt(A,re.draggable.measure);Zt({activeNode:_==null?null:v.get(_),config:M.layoutShiftCompensation,initialRect:N,measure:re.draggable.measure});let P=Ft(A,re.draggable.measure,N),oe=Ft(A?A.parentElement:null),F=(0,H.useRef)({activatorEvent:null,active:null,activeNode:A,collisionRect:null,collisions:null,droppableRects:k,draggableNodes:v,draggingNode:null,draggingNodeRect:null,droppableContainers:b,over:null,scrollableAncestors:[],scrollAdjustedTranslate:null}),se=b.getNodeFor(F.current.over?.id),I=Gt({measure:re.dragOverlay.measure}),R=I.nodeRef.current??A,z=g?I.rect??P:null,ce=!!(I.nodeRef.current&&I.rect),B=It(ce?null:P),le=Ht(R?L(R):null),ue=Lt(g?se??A:null),fe=Ut(ue),pe=Yt(c,{transform:{x:y.x-B.x,y:y.y-B.y,scaleX:1,scaleY:1},activatorEvent:E,active:C,activeNodeRect:P,containerNodeRect:oe,draggingNodeRect:z,over:F.current.over,overlayNodeRect:I.rect,scrollableAncestors:ue,scrollableAncestorRects:fe,windowRect:le}),me=j?Te(j,y):null,ge=Rt(ue),_e=zt(ge),ve=zt(ge,[P]),ye=Te(pe,_e),xe=z?mn(z,pe):null,V=C&&xe?o({active:C,collisionRect:xe,droppableRects:k,droppableContainers:ne,pointerCoordinates:me}):null,Se=qe(V,`id`),[we,Ee]=(0,H.useState)(null),De=Ye(ce?pe:Te(pe,ve),we?.rect??null,P),Oe=(0,H.useRef)(null),ke=(0,H.useCallback)((e,t)=>{let{sensor:n,options:r}=t;if(w.current==null)return;let i=v.get(w.current);if(!i)return;let a=e.nativeEvent;Oe.current=new n({active:w.current,activeNode:i,event:a,options:r,context:F,onAbort(e){if(!v.get(e))return;let{onDragAbort:t}=D.current,n={id:e};t?.(n),f({type:`onDragAbort`,event:n})},onPending(e,t,n,r){if(!v.get(e))return;let{onDragPending:i}=D.current,a={id:e,constraint:t,initialCoordinates:n,offset:r};i?.(a),f({type:`onDragPending`,event:a})},onStart(e){let t=w.current;if(t==null)return;let n=v.get(t);if(!n)return;let{onDragStart:r}=D.current,i={activatorEvent:a,active:{id:t,data:n.data,rect:S}};(0,sn.unstable_batchedUpdates)(()=>{r?.(i),h(Yn.Initializing),d({type:U.DragStart,initialCoordinates:e,active:t}),f({type:`onDragStart`,event:i}),ee(Oe.current),te(a)})},onMove(e){d({type:U.DragMove,coordinates:e})},onEnd:o(U.DragEnd),onCancel:o(U.DragCancel)});function o(e){return async function(){let{active:t,collisions:n,over:r,scrollAdjustedTranslate:i}=F.current,o=null;if(t&&i){let{cancelDrop:s}=D.current;o={activatorEvent:a,active:t,collisions:n,delta:i,over:r},e===U.DragEnd&&typeof s==`function`&&await Promise.resolve(s(o))&&(e=U.DragCancel)}w.current=null,(0,sn.unstable_batchedUpdates)(()=>{d({type:e}),h(Yn.Uninitialized),Ee(null),ee(null),te(null),Oe.current=null;let t=e===U.DragEnd?`onDragEnd`:`onDragCancel`;if(o){let e=D.current[t];e?.(o),f({type:t,event:o})}})}}},[v]),Ae=Ot(a,(0,H.useCallback)((e,t)=>(n,r)=>{let i=n.nativeEvent,a=v.get(r);if(w.current!==null||!a||i.dndKit||i.defaultPrevented)return;let o={active:a};e(n,t.options,o)===!0&&(i.dndKit={capturedBy:t.sensor},w.current=r,ke(n,t))},[v,ke]));Bt(a),Ce(()=>{P&&m===Yn.Initializing&&h(Yn.Initialized)},[P,m]),(0,H.useEffect)(()=>{let{onDragMove:e}=D.current,{active:t,activatorEvent:n,collisions:r,over:i}=F.current;if(!t||!n)return;let a={active:t,activatorEvent:n,collisions:r,delta:{x:ye.x,y:ye.y},over:i};(0,sn.unstable_batchedUpdates)(()=>{e?.(a),f({type:`onDragMove`,event:a})})},[ye.x,ye.y]),(0,H.useEffect)(()=>{let{active:e,activatorEvent:t,collisions:n,droppableContainers:r,scrollAdjustedTranslate:i}=F.current;if(!e||w.current==null||!t||!i)return;let{onDragOver:a}=D.current,o=r.get(Se),s=o&&o.rect.current?{id:o.id,rect:o.rect.current,data:o.data,disabled:o.disabled}:null,c={active:e,activatorEvent:t,collisions:n,delta:{x:i.x,y:i.y},over:s};(0,sn.unstable_batchedUpdates)(()=>{Ee(s),a?.(c),f({type:`onDragOver`,event:c})})},[Se]),Ce(()=>{F.current={activatorEvent:E,active:C,activeNode:A,collisionRect:xe,collisions:V,droppableRects:k,draggableNodes:v,draggingNode:R,draggingNodeRect:z,droppableContainers:b,over:we,scrollableAncestors:ue,scrollAdjustedTranslate:ye},S.current={initial:z,translated:xe}},[C,A,V,xe,v,R,z,k,b,we,ue,ye]),Tt({...M,delta:y,draggingRect:xe,pointerCoordinates:me,scrollableAncestors:ue,scrollableAncestorRects:fe});let je=(0,H.useMemo)(()=>({active:C,activeNode:A,activeNodeRect:P,activatorEvent:E,collisions:V,containerNodeRect:oe,dragOverlay:I,draggableNodes:v,droppableContainers:b,droppableRects:k,over:we,measureDroppableContainers:ie,scrollableAncestors:ue,scrollableAncestorRects:fe,measuringConfiguration:re,measuringScheduled:ae,windowRect:le}),[C,A,P,E,V,oe,I,v,b,k,we,ie,ue,fe,re,ae,le]),Me=(0,H.useMemo)(()=>({activatorEvent:E,activators:Ae,active:C,activeNodeRect:P,ariaDescribedById:{draggable:O},dispatch:d,draggableNodes:v,over:we,measureDroppableContainers:ie}),[E,Ae,C,P,d,O,v,we,ie]);return H.createElement(cn.Provider,{value:p},H.createElement(Kn.Provider,{value:Me},H.createElement(qn.Provider,{value:je},H.createElement(Jn.Provider,{value:De},i)),H.createElement(Jt,{disabled:n?.restoreFocus===!1})),H.createElement(Re,{...n,hiddenTextDescribedById:O}));function Ne(){let e=T?.autoScrollEnabled===!1,t=typeof r==`object`?r.enabled===!1:r===!1,n=g&&!e&&!t;return typeof r==`object`?{...r,enabled:n}:{enabled:n}}}),Zn=(0,H.createContext)(null),Qn=`button`,$n=`Draggable`,er=`Droppable`,tr={timeout:25},nr={x:0,y:0,scaleX:1,scaleY:1},rr={position:`fixed`,touchAction:`none`},ir=e=>ve(e)?`transform 250ms ease`:void 0,ar=(0,H.forwardRef)((e,t)=>{let{as:n,activatorEvent:r,adjustScale:i,children:a,className:o,rect:s,style:c,transform:l,transition:u=ir}=e;if(!s)return null;let d=i?l:{...l,scaleX:1,scaleY:1},f={...rr,width:s.width,height:s.height,top:s.top,left:s.left,transform:De.Transform.toString(d),transformOrigin:i&&r?Ue(r,s):void 0,transition:typeof u==`function`?u(r):u,...c};return H.createElement(n,{className:o,style:f,ref:t},a)}),or=e=>t=>{let{active:n,dragOverlay:r}=t,i={},{styles:a,className:o}=e;if(a!=null&&a.active)for(let[e,t]of Object.entries(a.active))t!==void 0&&(i[e]=n.node.style.getPropertyValue(e),n.node.style.setProperty(e,t));if(a!=null&&a.dragOverlay)for(let[e,t]of Object.entries(a.dragOverlay))t!==void 0&&r.node.style.setProperty(e,t);return o!=null&&o.active&&n.node.classList.add(o.active),o!=null&&o.dragOverlay&&r.node.classList.add(o.dragOverlay),function(){for(let[e,t]of Object.entries(i))n.node.style.setProperty(e,t);o!=null&&o.active&&n.node.classList.remove(o.active)}},sr=e=>{let{transform:{initial:t,final:n}}=e;return[{transform:De.Transform.toString(t)},{transform:De.Transform.toString(n)}]},cr={duration:250,easing:`ease`,keyframes:sr,sideEffects:or({styles:{active:{opacity:`0`}}})},lr=0,ur=H.memo(e=>{let{adjustScale:t=!1,children:n,dropAnimation:r,style:i,transition:a,modifiers:o,wrapperElement:s=`div`,className:c,zIndex:l=999}=e,{activatorEvent:u,active:d,activeNodeRect:f,containerNodeRect:p,draggableNodes:m,droppableContainers:h,dragOverlay:g,over:_,measuringConfiguration:v,scrollableAncestors:y,scrollableAncestorRects:b,windowRect:x}=$t(),S=(0,H.useContext)(Jn),C=on(d?.id),w=Yt(o,{activatorEvent:u,active:d,activeNodeRect:f,containerNodeRect:p,draggingNodeRect:g.rect,over:_,overlayNodeRect:g.rect,scrollableAncestors:y,scrollableAncestorRects:b,transform:S,windowRect:x}),T=At(f),ee=rn({config:r,draggableNodes:m,droppableContainers:h,measuringConfiguration:v}),E=T?g.setRef:void 0;return H.createElement(nn,null,H.createElement(tn,{animation:ee},d&&C?H.createElement(ar,{key:C,id:d.id,ref:E,as:s,activatorEvent:u,adjustScale:t,className:c,transition:a,rect:T,style:{zIndex:l,...i},transform:w},n):null))})}));function fr(e,t,n){let r=e.slice();return r.splice(n<0?r.length+n:n,0,r.splice(t,1)[0]),r}function pr(e,t){return e.reduce((e,n,r)=>{let i=t.get(n);return i&&(e[r]=i),e},Array(e.length))}function mr(e){return e!==null&&e>=0}function hr(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function gr(e){return typeof e==`boolean`?{draggable:e,droppable:e}:e}function _r(e,t,n){let r=e[t],i=e[t-1],a=e[t+1];return r?n<t?i?r.top-(i.top+i.height):a?a.top-(r.top+r.height):0:a?a.top-(r.top+r.height):i?r.top-(i.top+i.height):0:0}function vr(e){let{children:t,id:n,items:r,strategy:i=Tr,disabled:a=!1}=e,{active:o,dragOverlay:s,droppableRects:c,over:l,measureDroppableContainers:u}=$t(),d=he(Or,n),f=s.rect!==null,p=(0,K.useMemo)(()=>r.map(e=>typeof e==`object`&&`id`in e?e.id:e),[r]),m=o!=null,h=o?p.indexOf(o.id):-1,g=l?p.indexOf(l.id):-1,_=(0,K.useRef)(p),v=!hr(p,_.current),y=g!==-1&&h===-1||v,b=gr(a);Ce(()=>{v&&m&&u(p)},[v,p,m,u]),(0,K.useEffect)(()=>{_.current=p},[p]);let x=(0,K.useMemo)(()=>({activeIndex:h,containerId:d,disabled:b,disableTransforms:y,items:p,overIndex:g,useDragOverlay:f,sortedRects:pr(p,c),strategy:i}),[h,d,b.draggable,b.droppable,y,p,g,c,f,i]);return K.createElement(kr.Provider,{value:x},t)}function yr(e){let{disabled:t,index:n,node:r,rect:i}=e,[a,o]=(0,K.useState)(null),s=(0,K.useRef)(n);return Ce(()=>{if(!t&&n!==s.current&&r.current){let e=i.current;if(e){let t=et(r.current,{ignoreTransform:!0}),n={x:e.left-t.left,y:e.top-t.top,scaleX:e.width/t.width,scaleY:e.height/t.height};(n.x||n.y)&&o(n)}}n!==s.current&&(s.current=n)},[t,n,r,i]),(0,K.useEffect)(()=>{a&&o(null)},[a]),a}function br(e){let{animateLayoutChanges:t=jr,attributes:n,disabled:r,data:i,getNewIndex:a=Ar,id:o,strategy:s,resizeObserverConfig:c,transition:l=Mr}=e,{items:u,containerId:d,activeIndex:f,disabled:p,disableTransforms:m,sortedRects:h,overIndex:g,useDragOverlay:_,strategy:v}=(0,K.useContext)(kr),y=xr(r,p),b=u.indexOf(o),x=(0,K.useMemo)(()=>({sortable:{containerId:d,index:b,items:u},...i}),[d,i,b,u]),S=(0,K.useMemo)(()=>u.slice(u.indexOf(o)),[u,o]),{rect:C,node:w,isOver:T,setNodeRef:ee}=en({id:o,data:x,disabled:y.droppable,resizeObserverConfig:{updateMeasurementsFor:S,...c}}),{active:E,activatorEvent:te,activeNodeRect:D,attributes:O,setNodeRef:ne,listeners:re,isDragging:k,over:ie,setActivatorNodeRef:ae,transform:A}=Qt({id:o,data:x,attributes:{...Fr,...n},disabled:y.draggable}),j=F(ee,ne),M=!!E,N=M&&!m&&mr(f)&&mr(g),P=!_&&k,oe=N?(P&&N?A:null)??(s??v)({rects:h,activeNodeRect:D,activeIndex:f,overIndex:g,index:b}):null,se=mr(f)&&mr(g)?a({id:o,items:u,activeIndex:f,overIndex:g}):b,I=E?.id,L=(0,K.useRef)({activeId:I,items:u,newIndex:se,containerId:d}),R=u!==L.current.items,z=t({active:E,containerId:d,isDragging:k,isSorting:M,id:o,index:b,items:u,newIndex:L.current.newIndex,previousItems:L.current.items,previousContainerId:L.current.containerId,transition:l,wasDragging:L.current.activeId!=null}),ce=yr({disabled:!z,index:b,node:w,rect:C});return(0,K.useEffect)(()=>{M&&L.current.newIndex!==se&&(L.current.newIndex=se),d!==L.current.containerId&&(L.current.containerId=d),u!==L.current.items&&(L.current.items=u)},[M,se,d,u]),(0,K.useEffect)(()=>{if(I===L.current.activeId)return;if(I!=null&&L.current.activeId==null){L.current.activeId=I;return}let e=setTimeout(()=>{L.current.activeId=I},50);return()=>clearTimeout(e)},[I]),{active:E,activeIndex:f,attributes:O,data:x,rect:C,index:b,newIndex:se,items:u,isOver:T,isSorting:M,isDragging:k,listeners:re,node:w,overIndex:g,over:ie,setNodeRef:j,setActivatorNodeRef:ae,setDroppableNodeRef:ee,setDraggableNodeRef:ne,transform:ce??oe,transition:B()};function B(){if(ce||R&&L.current.newIndex===b)return Pr;if(!(P&&!ve(te)||!l)&&(M||z))return De.Transition.toString({...l,property:Nr})}}function xr(e,t){return typeof e==`boolean`?{draggable:e,droppable:!1}:{draggable:e?.draggable??t.draggable,droppable:e?.droppable??t.droppable}}function Sr(e){if(!e)return!1;let t=e.data.current;return!!(t&&`sortable`in t&&typeof t.sortable==`object`&&`containerId`in t.sortable&&`items`in t.sortable&&`index`in t.sortable)}function Cr(e,t){return!Sr(e)||!Sr(t)?!1:e.data.current.sortable.containerId===t.data.current.sortable.containerId}function wr(e,t){return!Sr(e)||!Sr(t)||!Cr(e,t)?!1:e.data.current.sortable.index<t.data.current.sortable.index}var K,Tr,Er,Dr,Or,kr,Ar,jr,Mr,Nr,Pr,Fr,Ir,Lr,Rr=e((()=>{K=t(m()),dr(),ke(),Tr=e=>{let{rects:t,activeIndex:n,overIndex:r,index:i}=e,a=fr(t,r,n),o=t[i],s=a[i];return!s||!o?null:{x:s.left-o.left,y:s.top-o.top,scaleX:s.width/o.width,scaleY:s.height/o.height}},Er={scaleX:1,scaleY:1},Dr=e=>{let{activeIndex:t,activeNodeRect:n,index:r,rects:i,overIndex:a}=e,o=i[t]??n;if(!o)return null;if(r===t){let e=i[a];return e?{x:0,y:t<a?e.top+e.height-(o.top+o.height):e.top-o.top,...Er}:null}let s=_r(i,r,t);return r>t&&r<=a?{x:0,y:-o.height-s,...Er}:r<t&&r>=a?{x:0,y:o.height+s,...Er}:{x:0,y:0,...Er}},Or=`Sortable`,kr=K.createContext({activeIndex:-1,containerId:Or,disableTransforms:!1,items:[],overIndex:-1,useDragOverlay:!1,sortedRects:[],strategy:Tr,disabled:{draggable:!1,droppable:!1}}),Ar=e=>{let{id:t,items:n,activeIndex:r,overIndex:i}=e;return fr(n,r,i).indexOf(t)},jr=e=>{let{containerId:t,isSorting:n,wasDragging:r,index:i,items:a,newIndex:o,previousItems:s,previousContainerId:c,transition:l}=e;return!l||!r||s!==a&&i===o?!1:n?!0:o!==i&&t===c},Mr={duration:200,easing:`ease`},Nr=`transform`,Pr=De.Transition.toString({property:Nr,duration:0,easing:`linear`}),Fr={roleDescription:`sortable`},Ir=[G.Down,G.Right,G.Up,G.Left],Lr=(e,t)=>{let{context:{active:n,collisionRect:r,droppableRects:i,droppableContainers:a,over:o,scrollableAncestors:s}}=t;if(Ir.includes(e.code)){if(e.preventDefault(),!n||!r)return;let t=[];a.getEnabled().forEach(n=>{if(!n||n!=null&&n.disabled)return;let a=i.get(n.id);if(a)switch(e.code){case G.Down:r.top<a.top&&t.push(n);break;case G.Up:r.top>a.top&&t.push(n);break;case G.Left:r.left>a.left&&t.push(n);break;case G.Right:r.left<a.left&&t.push(n);break}});let c=fn({active:n,collisionRect:r,droppableRects:i,droppableContainers:t,pointerCoordinates:null}),l=qe(c,`id`);if(l===o?.id&&c.length>1&&(l=c[1].id),l!=null){let e=a.get(n.id),t=a.get(l),o=t?i.get(t.id):null,c=t?.node.current;if(c&&o&&e&&t){let n=at(c).some((e,t)=>s[t]!==e),i=Cr(e,t),a=wr(e,t),l=n||!i?{x:0,y:0}:{x:a?r.width-o.width:0,y:a?r.height-o.height:0},u={x:o.left,y:o.top};return l.x&&l.y?u:Ee(u,l)}}}}})),zr,Br=e((()=>{zr={addCardLabel:`Add card`,dialogAddTitle:`Add card`,dialogEditTitle:`Edit card`,dialogDeleteTitle:`Delete card`,dialogSave:`Save`,dialogCancel:`Cancel`,dialogDelete:`Delete`,dialogDeleteConfirm:`Delete "{title}"?`,dialogFieldTitle:`Title`,dialogFieldDescription:`Description`,dialogFieldAssignee:`Assignee`,dialogFieldDueDate:`Due date`,dialogFieldStatus:`Status`,noCardsLabel:`No cards`,searchFieldPlaceholder:`Search by title or assignee…`,dialogFieldSubtasks:`Subtasks`,dialogSubtaskAdd:`Add subtask`,cardSubtaskAdd:`Add subtask`,columnAddLabel:`Add column`,columnAddPlaceholder:`Column name`,columnDeleteConfirm:`Delete column "{label}"?`,columnDeleteCardsWarning:`{count} card(s) in this column will also be deleted.`,columnRenameTooltip:`Rename`,columnDeleteTooltip:`Delete column`,columnCountLabel:`{count} cards`,cardRoleDescription:`card`,dragInstructions:`Press Enter to open the card. Press Space to pick it up, move it with the arrow keys, drop it with Space or cancel with Escape.`,dragPickedUp:`Picked up {title} in column {column}.`,dragMovedOver:`{title} is over column {column}.`,dragDropped:`{title} was dropped in column {column}.`,dragCancelled:`Cancelled. {title} is back in column {column}.`}})),Vr,Hr,Ur=e((()=>{ne(),Vr=y(),Hr=T((0,Vr.jsx)(`path`,{d:`M20 3h-1V1h-2v2H7V1H5v2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 18H4V8h16z`}),`CalendarToday`)})),Wr,Gr,Kr=e((()=>{ne(),Wr=y(),Gr=T((0,Wr.jsx)(`path`,{d:`M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4m0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4`}),`Person`)})),q,qr=e((()=>{q={root:`MuiTsKanbanBoard-root`,columns:`MuiTsKanbanBoard-columns`,column:`MuiTsKanbanBoard-column`,columnDropTarget:`MuiTsKanbanBoard-columnDropTarget`,columnHeader:`MuiTsKanbanBoard-columnHeader`,columnTitle:`MuiTsKanbanBoard-columnTitle`,columnCount:`MuiTsKanbanBoard-columnCount`,columnBody:`MuiTsKanbanBoard-columnBody`,card:`MuiTsKanbanBoard-card`,cardTitle:`MuiTsKanbanBoard-cardTitle`,cardMeta:`MuiTsKanbanBoard-cardMeta`,cardActions:`MuiTsKanbanBoard-cardActions`,cardAssignee:`MuiTsKanbanBoard-cardAssignee`,cardDueDate:`MuiTsKanbanBoard-cardDueDate`,cardPriorityDot:`MuiTsKanbanBoard-cardPriorityDot`,addButton:`MuiTsKanbanBoard-addButton`,searchFieldWrapper:`MuiTsKanbanBoard-searchFieldWrapper`,searchField:`MuiTsKanbanBoard-searchField`,cardSubtasks:`MuiTsKanbanBoard-cardSubtasks`,cardSubtasksBar:`MuiTsKanbanBoard-cardSubtasksBar`,columnActions:`MuiTsKanbanBoard-columnActions`,columnAddButton:`MuiTsKanbanBoard-columnAddButton`}}));function Jr({task:e,showPriority:t,showAssignee:n,showDueDate:r,showDueDateWarning:i,showSubtasks:a,enableBuiltinDialogs:o,chipVariant:s,renderCardContent:c,renderCardActions:f,enableDragAndDrop:m=!0,t:y,onCardClick:x,isOverlay:S=!1}){let{attributes:C,listeners:w,setNodeRef:T,setActivatorNodeRef:ee,transform:E,transition:te,isDragging:O}=br({id:e.id,disabled:S||!m,attributes:{roleDescription:y.cardRoleDescription}}),ne=S?void 0:{transform:De.Transform.toString(E),transition:te,opacity:+!O},k=e=>{e.target===e.currentTarget&&w?.onKeyDown?.(e)},ie=e=>{e.key===` `&&e.preventDefault()},A=n&&!!e.assignee||r&&!!e.dueDate,j=a&&!!e.subtasks?.length,M=e.subtasks?.length??0,N=e.subtasks?.filter(e=>e.done).length??0,P=e.dueDate?e.dueDate.toLocaleDateString(void 0,{day:`2-digit`,month:`short`,year:`numeric`}):null,oe=new Date;oe.setHours(0,0,0,0);let F=i&&!!e.dueDate&&e.dueDate<oe;return(0,J.jsxs)(p,{ref:S?void 0:T,style:ne,elevation:0,className:[q.card,O&&re.selected].filter(Boolean).join(` `),sx:{mb:1,position:`relative`,border:`1px solid`,borderColor:F&&!e.color?`error.light`:`divider`,borderLeft:e.color?`4px solid ${e.color}`:F?e=>`4px solid ${e.palette.error.main}`:void 0,userSelect:`none`,cursor:S?`grabbing`:m?`grab`:`pointer`,bgcolor:e=>F?e.palette.mode===`dark`?v(e.palette.error.main,.12):v(e.palette.error.main,.04):e.palette.mode===`dark`?e.palette.grey[800]:e.palette.background.paper,boxShadow:e=>e.palette.mode===`dark`?`0 1px 3px rgba(0,0,0,0.4)`:`0 1px 3px rgba(0,0,0,0.08)`,transition:`box-shadow 0.15s ease, transform 0.15s ease`,...!O&&!S&&{"&:hover":{boxShadow:e=>e.palette.mode===`dark`?`0 4px 14px rgba(0,0,0,0.5)`:`0 4px 14px rgba(0,0,0,0.12)`,transform:`translateY(-1px)`}},...m&&{"&:active":{cursor:`grabbing`}}},children:[(0,J.jsx)(d,{component:`div`,sx:{cursor:`inherit`},"aria-label":e.title,onClick:()=>!O&&x(e),...S?{tabIndex:-1}:m&&{ref:ee,...C,...w,onKeyDown:k,onKeyUp:ie},children:(0,J.jsx)(u,{sx:{p:1.5,"&:last-child":{pb:1.5}},children:c?c(e):(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(l,{sx:{display:`flex`,alignItems:`flex-start`,gap:.75,mb:A||j?1:0},children:[t&&e.priority&&(0,J.jsx)(l,{className:q.cardPriorityDot,role:`img`,"aria-label":`Priority: ${e.priority}`,sx:{width:8,height:8,minWidth:8,borderRadius:`50%`,bgcolor:Yr[e.priority],mt:`5px`,flexShrink:0}}),(0,J.jsx)(h,{className:q.cardTitle,variant:`body2`,sx:{lineHeight:1.4,fontWeight:700,letterSpacing:`-0.01em`},children:e.title})]}),A&&(0,J.jsxs)(l,{className:q.cardMeta,sx:{display:`flex`,gap:1,flexWrap:`wrap`,alignItems:`center`},children:[n&&e.assignee&&(0,J.jsx)(g,{className:q.cardAssignee,icon:(0,J.jsx)(Gr,{}),label:e.assignee,size:`small`,variant:s,"aria-label":`${y.dialogFieldAssignee}: ${e.assignee}`,sx:Xr}),r&&P&&(0,J.jsx)(g,{className:q.cardDueDate,icon:(0,J.jsx)(Hr,{}),label:P,size:`small`,variant:s,color:F?`error`:`default`,"aria-label":`${y.dialogFieldDueDate}: ${P}`,sx:Xr})]}),j&&(0,J.jsxs)(l,{className:q.cardSubtasks,sx:{display:`flex`,alignItems:`center`,gap:1,mt:A?.75:0},children:[(0,J.jsx)(D,{className:q.cardSubtasksBar,variant:`determinate`,value:N/M*100,sx:{flex:1,height:4,borderRadius:2},"aria-label":`${N} of ${M} subtasks done`}),(0,J.jsxs)(h,{variant:`caption`,sx:{whiteSpace:`nowrap`,color:`text.secondary`,fontSize:`0.65rem`,lineHeight:1},children:[N,` / `,M,` ✓`]}),o&&!S&&(0,J.jsx)(b,{title:y.cardSubtaskAdd,placement:`top`,arrow:!0,children:(0,J.jsx)(_,{size:`small`,"aria-label":y.cardSubtaskAdd,onClick:t=>{t.stopPropagation(),x(e)},sx:{p:.25,opacity:0,transition:`opacity 0.15s`,[`.${q.card}:hover &`]:{opacity:1}},children:(0,J.jsx)(ae,{sx:{fontSize:`0.85rem`}})})})]})]})})}),f&&(0,J.jsx)(l,{className:q.cardActions,sx:{position:`absolute`,top:4,right:4,cursor:`default`},children:f(e)})]})}var J,Yr,Xr,Zr=e((()=>{Rr(),ke(),ie(),Ur(),Kr(),E(),s(),qr(),k(),J=y(),Yr={low:`#4caf50`,medium:`#ff9800`,high:`#f44336`,critical:`#9c27b0`},Xr={fontSize:`0.7rem`,height:22,"& .MuiChip-icon":{fontSize:`0.75rem`,width:`0.75rem`,height:`0.75rem`,ml:`8px`,mr:`4px`},"& .MuiChip-label":{pl:`2px`,pr:`10px`}},Jr.__docgenInfo={description:``,methods:[],displayName:`KanbanBoardCard`,props:{task:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  /** Must match a \`KanbanColumn.id\`. */
  status: string;
  description?: string;
  assignee?: string;
  /** Overrides the column's default card color for this individual card. Any CSS color value. */
  color?: string;
  dueDate?: Date;
  /** Optional priority level — shown as a colored dot next to the card title when \`showPriority\` is true. */
  priority?: KanbanTaskPriority;
  /** Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog. */
  subtasks?: KanbanSubtask[];
  /** Your own data. The board never reads it and hands it back in every callback. */
  data?: unknown;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`string`,required:!0},description:"Must match a `KanbanColumn.id`."},{key:`description`,value:{name:`string`,required:!1}},{key:`assignee`,value:{name:`string`,required:!1}},{key:`color`,value:{name:`string`,required:!1},description:`Overrides the column's default card color for this individual card. Any CSS color value.`},{key:`dueDate`,value:{name:`Date`,required:!1}},{key:`priority`,value:{name:`union`,raw:`"low" | "medium" | "high" | "critical"`,elements:[{name:`literal`,value:`"low"`},{name:`literal`,value:`"medium"`},{name:`literal`,value:`"high"`},{name:`literal`,value:`"critical"`}],required:!1},description:"Optional priority level — shown as a colored dot next to the card title when `showPriority` is true."},{key:`subtasks`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  done: boolean;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`done`,value:{name:`boolean`,required:!0}}]}}],raw:`KanbanSubtask[]`,required:!1},description:`Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog.`},{key:`data`,value:{name:`unknown`,required:!1},description:`Your own data. The board never reads it and hands it back in every callback.`}]}},description:``},showPriority:{required:!0,tsType:{name:`boolean`},description:``},showAssignee:{required:!0,tsType:{name:`boolean`},description:``},showDueDate:{required:!0,tsType:{name:`boolean`},description:``},showDueDateWarning:{required:!0,tsType:{name:`boolean`},description:``},showSubtasks:{required:!0,tsType:{name:`boolean`},description:``},enableBuiltinDialogs:{required:!0,tsType:{name:`boolean`},description:``},chipVariant:{required:!0,tsType:{name:`union`,raw:`"outlined" | "filled"`,elements:[{name:`literal`,value:`"outlined"`},{name:`literal`,value:`"filled"`}]},description:``},renderCardContent:{required:!1,tsType:{name:`signature`,raw:`KanbanBoardProps["renderCardContent"]`},description:``},renderCardActions:{required:!1,tsType:{name:`signature`,raw:`KanbanBoardProps["renderCardActions"]`},description:``},enableDragAndDrop:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},t:{required:!0,tsType:{name:`Required`,elements:[{name:`signature`,type:`object`,raw:`{
  addCardLabel: string;
  dialogAddTitle: string;
  dialogEditTitle: string;
  dialogDeleteTitle: string;
  dialogSave: string;
  dialogCancel: string;
  dialogDelete: string;
  /** "{title}" is replaced with the card title. */
  dialogDeleteConfirm: string;
  dialogFieldTitle: string;
  dialogFieldDescription: string;
  dialogFieldAssignee: string;
  dialogFieldDueDate: string;
  dialogFieldStatus: string;
  noCardsLabel: string;
  /** Placeholder text for the built-in search field (\`showSearchField={true}\`). */
  searchFieldPlaceholder: string;
  /** Section label for the subtask checklist in the edit/add dialog. */
  dialogFieldSubtasks: string;
  /** Placeholder for the "add subtask" input in the dialog. */
  dialogSubtaskAdd: string;
  /** Tooltip for the "+" button on the card's subtask progress bar. */
  cardSubtaskAdd: string;
  /** Button label for the "Add column" ghost button (\`enableColumnManagement\`). */
  columnAddLabel: string;
  /** Placeholder inside the add-column dialog text field. */
  columnAddPlaceholder: string;
  /** Confirmation dialog title when deleting a column. "{label}" → column name. */
  columnDeleteConfirm: string;
  /** Warning line shown when the column being deleted still has cards. "{count}" → number of cards. */
  columnDeleteCardsWarning: string;
  /** Tooltip on the rename icon in the column header. */
  columnRenameTooltip: string;
  /** Tooltip on the delete icon in the column header. */
  columnDeleteTooltip: string;
  /** Screen readers: number of cards in a column. "{count}" → visible cards. */
  columnCountLabel: string;
  /** Screen readers: what a card is, read after its name. */
  cardRoleDescription: string;
  /** Screen readers: how to move a card, read when a card gets focus. */
  dragInstructions: string;
  /** Screen readers: a card was picked up. "{title}" and "{column}" are replaced, also in the three below. */
  dragPickedUp: string;
  dragMovedOver: string;
  dragDropped: string;
  dragCancelled: string;
}`,signature:{properties:[{key:`addCardLabel`,value:{name:`string`,required:!0}},{key:`dialogAddTitle`,value:{name:`string`,required:!0}},{key:`dialogEditTitle`,value:{name:`string`,required:!0}},{key:`dialogDeleteTitle`,value:{name:`string`,required:!0}},{key:`dialogSave`,value:{name:`string`,required:!0}},{key:`dialogCancel`,value:{name:`string`,required:!0}},{key:`dialogDelete`,value:{name:`string`,required:!0}},{key:`dialogDeleteConfirm`,value:{name:`string`,required:!0},description:`"{title}" is replaced with the card title.`},{key:`dialogFieldTitle`,value:{name:`string`,required:!0}},{key:`dialogFieldDescription`,value:{name:`string`,required:!0}},{key:`dialogFieldAssignee`,value:{name:`string`,required:!0}},{key:`dialogFieldDueDate`,value:{name:`string`,required:!0}},{key:`dialogFieldStatus`,value:{name:`string`,required:!0}},{key:`noCardsLabel`,value:{name:`string`,required:!0}},{key:`searchFieldPlaceholder`,value:{name:`string`,required:!0},description:"Placeholder text for the built-in search field (`showSearchField={true}`)."},{key:`dialogFieldSubtasks`,value:{name:`string`,required:!0},description:`Section label for the subtask checklist in the edit/add dialog.`},{key:`dialogSubtaskAdd`,value:{name:`string`,required:!0},description:`Placeholder for the "add subtask" input in the dialog.`},{key:`cardSubtaskAdd`,value:{name:`string`,required:!0},description:`Tooltip for the "+" button on the card's subtask progress bar.`},{key:`columnAddLabel`,value:{name:`string`,required:!0},description:'Button label for the "Add column" ghost button (`enableColumnManagement`).'},{key:`columnAddPlaceholder`,value:{name:`string`,required:!0},description:`Placeholder inside the add-column dialog text field.`},{key:`columnDeleteConfirm`,value:{name:`string`,required:!0},description:`Confirmation dialog title when deleting a column. "{label}" → column name.`},{key:`columnDeleteCardsWarning`,value:{name:`string`,required:!0},description:`Warning line shown when the column being deleted still has cards. "{count}" → number of cards.`},{key:`columnRenameTooltip`,value:{name:`string`,required:!0},description:`Tooltip on the rename icon in the column header.`},{key:`columnDeleteTooltip`,value:{name:`string`,required:!0},description:`Tooltip on the delete icon in the column header.`},{key:`columnCountLabel`,value:{name:`string`,required:!0},description:`Screen readers: number of cards in a column. "{count}" → visible cards.`},{key:`cardRoleDescription`,value:{name:`string`,required:!0},description:`Screen readers: what a card is, read after its name.`},{key:`dragInstructions`,value:{name:`string`,required:!0},description:`Screen readers: how to move a card, read when a card gets focus.`},{key:`dragPickedUp`,value:{name:`string`,required:!0},description:`Screen readers: a card was picked up. "{title}" and "{column}" are replaced, also in the three below.`},{key:`dragMovedOver`,value:{name:`string`,required:!0}},{key:`dragDropped`,value:{name:`string`,required:!0}},{key:`dragCancelled`,value:{name:`string`,required:!0}}]}}],raw:`Required<KanbanBoardTranslation>`},description:``},onCardClick:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(task: KanbanTask) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  /** Must match a \`KanbanColumn.id\`. */
  status: string;
  description?: string;
  assignee?: string;
  /** Overrides the column's default card color for this individual card. Any CSS color value. */
  color?: string;
  dueDate?: Date;
  /** Optional priority level — shown as a colored dot next to the card title when \`showPriority\` is true. */
  priority?: KanbanTaskPriority;
  /** Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog. */
  subtasks?: KanbanSubtask[];
  /** Your own data. The board never reads it and hands it back in every callback. */
  data?: unknown;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`string`,required:!0},description:"Must match a `KanbanColumn.id`."},{key:`description`,value:{name:`string`,required:!1}},{key:`assignee`,value:{name:`string`,required:!1}},{key:`color`,value:{name:`string`,required:!1},description:`Overrides the column's default card color for this individual card. Any CSS color value.`},{key:`dueDate`,value:{name:`Date`,required:!1}},{key:`priority`,value:{name:`union`,raw:`"low" | "medium" | "high" | "critical"`,elements:[{name:`literal`,value:`"low"`},{name:`literal`,value:`"medium"`},{name:`literal`,value:`"high"`},{name:`literal`,value:`"critical"`}],required:!1},description:"Optional priority level — shown as a colored dot next to the card title when `showPriority` is true."},{key:`subtasks`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  done: boolean;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`done`,value:{name:`boolean`,required:!0}}]}}],raw:`KanbanSubtask[]`,required:!1},description:`Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog.`},{key:`data`,value:{name:`unknown`,required:!1},description:`Your own data. The board never reads it and hands it back in every callback.`}]}},name:`task`}],return:{name:`void`}}},description:``},isOverlay:{required:!1,tsType:{name:`boolean`},description:`True when this card is the drag overlay ghost — rendered without transform/listeners.`,defaultValue:{value:`false`,computed:!1}}}}}));function Qr({state:e,columns:t,t:s,showSubtasks:c,onSave:u,onDelete:d,onClose:p,onRequestDelete:m}){let g=e?.mode===`add`,v=e?.mode===`edit`,y=e?.mode===`delete`,b=v?e.task:null,T=y?e.task:null,E=g?e.columnId:null,[D,O]=(0,$r.useState)(()=>v&&b?{...b}:g&&E?{id:``,title:``,status:E}:{id:``,title:``,status:t[0]?.id??``}),[ne,re]=(0,$r.useState)(``);function k(){let e=ne.trim();if(!e)return;let t={id:crypto.randomUUID(),title:e,done:!1};O(e=>({...e,subtasks:[...e.subtasks??[],t]})),re(``)}function ie(e){O(t=>({...t,subtasks:t.subtasks?.map(t=>t.id===e?{...t,done:!t.done}:t)}))}function A(e){O(t=>({...t,subtasks:t.subtasks?.filter(t=>t.id!==e)}))}function M(){let e=D.title.trim();e&&u({...D,title:e,id:v?D.id:crypto.randomUUID()})}function N(e,t){O(n=>({...n,[e]:t}))}let P=g?s.dialogAddTitle:v?s.dialogEditTitle:s.dialogDeleteTitle;return(0,Y.jsxs)(n,{open:!!e,onClose:p,maxWidth:`xs`,fullWidth:!0,children:[(0,Y.jsx)(a,{children:P}),y&&T?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(f,{children:(0,Y.jsx)(i,{children:s.dialogDeleteConfirm.replace(`{title}`,T.title)})}),(0,Y.jsxs)(w,{children:[(0,Y.jsx)(o,{onClick:p,children:s.dialogCancel}),(0,Y.jsx)(o,{color:`error`,startIcon:(0,Y.jsx)(j,{}),onClick:()=>d(T.id),children:s.dialogDelete})]})]}):(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(f,{children:(0,Y.jsxs)(ee,{spacing:2,sx:{pt:.5},children:[(0,Y.jsx)(S,{label:s.dialogFieldTitle,value:D.title,onChange:e=>N(`title`,e.target.value),required:!0,fullWidth:!0,size:`small`,autoFocus:!0,onKeyDown:e=>e.key===`Enter`&&M()}),(0,Y.jsx)(S,{label:s.dialogFieldDescription,value:D.description??``,onChange:e=>N(`description`,e.target.value||void 0),fullWidth:!0,size:`small`,multiline:!0,rows:3}),(0,Y.jsx)(S,{label:s.dialogFieldAssignee,value:D.assignee??``,onChange:e=>N(`assignee`,e.target.value||void 0),fullWidth:!0,size:`small`}),(0,Y.jsx)(S,{label:s.dialogFieldDueDate,type:`date`,value:D.dueDate?D.dueDate.toISOString().split(`T`)[0]:``,onChange:e=>N(`dueDate`,e.target.value?new Date(e.target.value+`T00:00:00`):void 0),fullWidth:!0,size:`small`,slotProps:{inputLabel:{shrink:!0}}}),(0,Y.jsx)(S,{select:!0,label:s.dialogFieldStatus,value:D.status,onChange:e=>N(`status`,e.target.value),fullWidth:!0,size:`small`,children:t.map(e=>(0,Y.jsx)(x,{value:e.id,children:e.label},e.id))}),c&&(0,Y.jsxs)(l,{children:[(0,Y.jsx)(h,{variant:`caption`,sx:{color:`text.secondary`,display:`block`,mb:.5},children:s.dialogFieldSubtasks}),(0,Y.jsx)(ee,{spacing:.25,children:(D.subtasks??[]).map(e=>(0,Y.jsxs)(l,{sx:{display:`flex`,alignItems:`center`},children:[(0,Y.jsx)(r,{sx:{flex:1,m:0},control:(0,Y.jsx)(C,{size:`small`,checked:e.done,onChange:()=>ie(e.id),sx:{p:.5}}),label:(0,Y.jsx)(h,{variant:`body2`,sx:{textDecoration:e.done?`line-through`:`none`,color:e.done?`text.disabled`:`text.primary`},children:e.title})}),(0,Y.jsx)(_,{size:`small`,onClick:()=>A(e.id),"aria-label":`Remove ${e.title}`,children:(0,Y.jsx)(oe,{fontSize:`small`})})]},e.id))}),(0,Y.jsx)(S,{size:`small`,placeholder:s.dialogSubtaskAdd,value:ne,onChange:e=>re(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),k())},fullWidth:!0,sx:{mt:1},slotProps:{input:{endAdornment:(0,Y.jsx)(te,{position:`end`,children:(0,Y.jsx)(_,{size:`small`,onClick:k,disabled:!ne.trim(),"aria-label":s.dialogSubtaskAdd,children:(0,Y.jsx)(ae,{fontSize:`small`})})})}}})]})]})}),(0,Y.jsxs)(w,{sx:{justifyContent:v?`space-between`:`flex-end`},children:[v&&b&&(0,Y.jsx)(o,{color:`error`,startIcon:(0,Y.jsx)(j,{}),onClick:()=>m(b),children:s.dialogDelete}),(0,Y.jsxs)(ee,{direction:`row`,spacing:1,children:[(0,Y.jsx)(o,{onClick:p,children:s.dialogCancel}),(0,Y.jsx)(o,{variant:`contained`,onClick:M,disabled:!D.title.trim(),children:s.dialogSave})]})]})]})]})}var $r,Y,ei=e((()=>{ie(),P(),A(),E(),$r=t(m(),1),Y=y(),Qr.__docgenInfo={description:``,methods:[],displayName:`KanbanBoardCardDialog`,props:{state:{required:!0,tsType:{name:`union`,raw:`KanbanDialogState | null`,elements:[{name:`union`,raw:`| { mode: "add"; columnId: string }
| { mode: "edit"; task: KanbanTask }
| { mode: "delete"; task: KanbanTask }`,elements:[{name:`signature`,type:`object`,raw:`{ mode: "add"; columnId: string }`,signature:{properties:[{key:`mode`,value:{name:`literal`,value:`"add"`,required:!0}},{key:`columnId`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ mode: "edit"; task: KanbanTask }`,signature:{properties:[{key:`mode`,value:{name:`literal`,value:`"edit"`,required:!0}},{key:`task`,value:{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  /** Must match a \`KanbanColumn.id\`. */
  status: string;
  description?: string;
  assignee?: string;
  /** Overrides the column's default card color for this individual card. Any CSS color value. */
  color?: string;
  dueDate?: Date;
  /** Optional priority level — shown as a colored dot next to the card title when \`showPriority\` is true. */
  priority?: KanbanTaskPriority;
  /** Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog. */
  subtasks?: KanbanSubtask[];
  /** Your own data. The board never reads it and hands it back in every callback. */
  data?: unknown;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`string`,required:!0},description:"Must match a `KanbanColumn.id`."},{key:`description`,value:{name:`string`,required:!1}},{key:`assignee`,value:{name:`string`,required:!1}},{key:`color`,value:{name:`string`,required:!1},description:`Overrides the column's default card color for this individual card. Any CSS color value.`},{key:`dueDate`,value:{name:`Date`,required:!1}},{key:`priority`,value:{name:`union`,raw:`"low" | "medium" | "high" | "critical"`,elements:[{name:`literal`,value:`"low"`},{name:`literal`,value:`"medium"`},{name:`literal`,value:`"high"`},{name:`literal`,value:`"critical"`}],required:!1},description:"Optional priority level — shown as a colored dot next to the card title when `showPriority` is true."},{key:`subtasks`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  done: boolean;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`done`,value:{name:`boolean`,required:!0}}]}}],raw:`KanbanSubtask[]`,required:!1},description:`Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog.`},{key:`data`,value:{name:`unknown`,required:!1},description:`Your own data. The board never reads it and hands it back in every callback.`}]},required:!0}}]}},{name:`signature`,type:`object`,raw:`{ mode: "delete"; task: KanbanTask }`,signature:{properties:[{key:`mode`,value:{name:`literal`,value:`"delete"`,required:!0}},{key:`task`,value:{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  /** Must match a \`KanbanColumn.id\`. */
  status: string;
  description?: string;
  assignee?: string;
  /** Overrides the column's default card color for this individual card. Any CSS color value. */
  color?: string;
  dueDate?: Date;
  /** Optional priority level — shown as a colored dot next to the card title when \`showPriority\` is true. */
  priority?: KanbanTaskPriority;
  /** Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog. */
  subtasks?: KanbanSubtask[];
  /** Your own data. The board never reads it and hands it back in every callback. */
  data?: unknown;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`string`,required:!0},description:"Must match a `KanbanColumn.id`."},{key:`description`,value:{name:`string`,required:!1}},{key:`assignee`,value:{name:`string`,required:!1}},{key:`color`,value:{name:`string`,required:!1},description:`Overrides the column's default card color for this individual card. Any CSS color value.`},{key:`dueDate`,value:{name:`Date`,required:!1}},{key:`priority`,value:{name:`union`,raw:`"low" | "medium" | "high" | "critical"`,elements:[{name:`literal`,value:`"low"`},{name:`literal`,value:`"medium"`},{name:`literal`,value:`"high"`},{name:`literal`,value:`"critical"`}],required:!1},description:"Optional priority level — shown as a colored dot next to the card title when `showPriority` is true."},{key:`subtasks`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  done: boolean;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`done`,value:{name:`boolean`,required:!0}}]}}],raw:`KanbanSubtask[]`,required:!1},description:`Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog.`},{key:`data`,value:{name:`unknown`,required:!1},description:`Your own data. The board never reads it and hands it back in every callback.`}]},required:!0}}]}}]},{name:`null`}]},description:``},columns:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  /** Used as the key — must match \`KanbanTask.status\` values. */
  id: string;
  label: string;
  /** Accent color for the column header bar. Any CSS color value. */
  color?: string;
  /** Optional WIP limit — shown as "{count} / {wipLimit}" in the column header. */
  wipLimit?: number;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0},description:"Used as the key — must match `KanbanTask.status` values."},{key:`label`,value:{name:`string`,required:!0}},{key:`color`,value:{name:`string`,required:!1},description:`Accent color for the column header bar. Any CSS color value.`},{key:`wipLimit`,value:{name:`number`,required:!1},description:`Optional WIP limit — shown as "{count} / {wipLimit}" in the column header.`}]}}],raw:`KanbanColumn[]`},description:``},t:{required:!0,tsType:{name:`Required`,elements:[{name:`signature`,type:`object`,raw:`{
  addCardLabel: string;
  dialogAddTitle: string;
  dialogEditTitle: string;
  dialogDeleteTitle: string;
  dialogSave: string;
  dialogCancel: string;
  dialogDelete: string;
  /** "{title}" is replaced with the card title. */
  dialogDeleteConfirm: string;
  dialogFieldTitle: string;
  dialogFieldDescription: string;
  dialogFieldAssignee: string;
  dialogFieldDueDate: string;
  dialogFieldStatus: string;
  noCardsLabel: string;
  /** Placeholder text for the built-in search field (\`showSearchField={true}\`). */
  searchFieldPlaceholder: string;
  /** Section label for the subtask checklist in the edit/add dialog. */
  dialogFieldSubtasks: string;
  /** Placeholder for the "add subtask" input in the dialog. */
  dialogSubtaskAdd: string;
  /** Tooltip for the "+" button on the card's subtask progress bar. */
  cardSubtaskAdd: string;
  /** Button label for the "Add column" ghost button (\`enableColumnManagement\`). */
  columnAddLabel: string;
  /** Placeholder inside the add-column dialog text field. */
  columnAddPlaceholder: string;
  /** Confirmation dialog title when deleting a column. "{label}" → column name. */
  columnDeleteConfirm: string;
  /** Warning line shown when the column being deleted still has cards. "{count}" → number of cards. */
  columnDeleteCardsWarning: string;
  /** Tooltip on the rename icon in the column header. */
  columnRenameTooltip: string;
  /** Tooltip on the delete icon in the column header. */
  columnDeleteTooltip: string;
  /** Screen readers: number of cards in a column. "{count}" → visible cards. */
  columnCountLabel: string;
  /** Screen readers: what a card is, read after its name. */
  cardRoleDescription: string;
  /** Screen readers: how to move a card, read when a card gets focus. */
  dragInstructions: string;
  /** Screen readers: a card was picked up. "{title}" and "{column}" are replaced, also in the three below. */
  dragPickedUp: string;
  dragMovedOver: string;
  dragDropped: string;
  dragCancelled: string;
}`,signature:{properties:[{key:`addCardLabel`,value:{name:`string`,required:!0}},{key:`dialogAddTitle`,value:{name:`string`,required:!0}},{key:`dialogEditTitle`,value:{name:`string`,required:!0}},{key:`dialogDeleteTitle`,value:{name:`string`,required:!0}},{key:`dialogSave`,value:{name:`string`,required:!0}},{key:`dialogCancel`,value:{name:`string`,required:!0}},{key:`dialogDelete`,value:{name:`string`,required:!0}},{key:`dialogDeleteConfirm`,value:{name:`string`,required:!0},description:`"{title}" is replaced with the card title.`},{key:`dialogFieldTitle`,value:{name:`string`,required:!0}},{key:`dialogFieldDescription`,value:{name:`string`,required:!0}},{key:`dialogFieldAssignee`,value:{name:`string`,required:!0}},{key:`dialogFieldDueDate`,value:{name:`string`,required:!0}},{key:`dialogFieldStatus`,value:{name:`string`,required:!0}},{key:`noCardsLabel`,value:{name:`string`,required:!0}},{key:`searchFieldPlaceholder`,value:{name:`string`,required:!0},description:"Placeholder text for the built-in search field (`showSearchField={true}`)."},{key:`dialogFieldSubtasks`,value:{name:`string`,required:!0},description:`Section label for the subtask checklist in the edit/add dialog.`},{key:`dialogSubtaskAdd`,value:{name:`string`,required:!0},description:`Placeholder for the "add subtask" input in the dialog.`},{key:`cardSubtaskAdd`,value:{name:`string`,required:!0},description:`Tooltip for the "+" button on the card's subtask progress bar.`},{key:`columnAddLabel`,value:{name:`string`,required:!0},description:'Button label for the "Add column" ghost button (`enableColumnManagement`).'},{key:`columnAddPlaceholder`,value:{name:`string`,required:!0},description:`Placeholder inside the add-column dialog text field.`},{key:`columnDeleteConfirm`,value:{name:`string`,required:!0},description:`Confirmation dialog title when deleting a column. "{label}" → column name.`},{key:`columnDeleteCardsWarning`,value:{name:`string`,required:!0},description:`Warning line shown when the column being deleted still has cards. "{count}" → number of cards.`},{key:`columnRenameTooltip`,value:{name:`string`,required:!0},description:`Tooltip on the rename icon in the column header.`},{key:`columnDeleteTooltip`,value:{name:`string`,required:!0},description:`Tooltip on the delete icon in the column header.`},{key:`columnCountLabel`,value:{name:`string`,required:!0},description:`Screen readers: number of cards in a column. "{count}" → visible cards.`},{key:`cardRoleDescription`,value:{name:`string`,required:!0},description:`Screen readers: what a card is, read after its name.`},{key:`dragInstructions`,value:{name:`string`,required:!0},description:`Screen readers: how to move a card, read when a card gets focus.`},{key:`dragPickedUp`,value:{name:`string`,required:!0},description:`Screen readers: a card was picked up. "{title}" and "{column}" are replaced, also in the three below.`},{key:`dragMovedOver`,value:{name:`string`,required:!0}},{key:`dragDropped`,value:{name:`string`,required:!0}},{key:`dragCancelled`,value:{name:`string`,required:!0}}]}}],raw:`Required<KanbanBoardTranslation>`},description:``},showSubtasks:{required:!0,tsType:{name:`boolean`},description:``},onSave:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(task: KanbanTask) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  /** Must match a \`KanbanColumn.id\`. */
  status: string;
  description?: string;
  assignee?: string;
  /** Overrides the column's default card color for this individual card. Any CSS color value. */
  color?: string;
  dueDate?: Date;
  /** Optional priority level — shown as a colored dot next to the card title when \`showPriority\` is true. */
  priority?: KanbanTaskPriority;
  /** Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog. */
  subtasks?: KanbanSubtask[];
  /** Your own data. The board never reads it and hands it back in every callback. */
  data?: unknown;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`string`,required:!0},description:"Must match a `KanbanColumn.id`."},{key:`description`,value:{name:`string`,required:!1}},{key:`assignee`,value:{name:`string`,required:!1}},{key:`color`,value:{name:`string`,required:!1},description:`Overrides the column's default card color for this individual card. Any CSS color value.`},{key:`dueDate`,value:{name:`Date`,required:!1}},{key:`priority`,value:{name:`union`,raw:`"low" | "medium" | "high" | "critical"`,elements:[{name:`literal`,value:`"low"`},{name:`literal`,value:`"medium"`},{name:`literal`,value:`"high"`},{name:`literal`,value:`"critical"`}],required:!1},description:"Optional priority level — shown as a colored dot next to the card title when `showPriority` is true."},{key:`subtasks`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  done: boolean;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`done`,value:{name:`boolean`,required:!0}}]}}],raw:`KanbanSubtask[]`,required:!1},description:`Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog.`},{key:`data`,value:{name:`unknown`,required:!1},description:`Your own data. The board never reads it and hands it back in every callback.`}]}},name:`task`}],return:{name:`void`}}},description:``},onDelete:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(taskId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`taskId`}],return:{name:`void`}}},description:``},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onRequestDelete:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(task: KanbanTask) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  /** Must match a \`KanbanColumn.id\`. */
  status: string;
  description?: string;
  assignee?: string;
  /** Overrides the column's default card color for this individual card. Any CSS color value. */
  color?: string;
  dueDate?: Date;
  /** Optional priority level — shown as a colored dot next to the card title when \`showPriority\` is true. */
  priority?: KanbanTaskPriority;
  /** Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog. */
  subtasks?: KanbanSubtask[];
  /** Your own data. The board never reads it and hands it back in every callback. */
  data?: unknown;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`string`,required:!0},description:"Must match a `KanbanColumn.id`."},{key:`description`,value:{name:`string`,required:!1}},{key:`assignee`,value:{name:`string`,required:!1}},{key:`color`,value:{name:`string`,required:!1},description:`Overrides the column's default card color for this individual card. Any CSS color value.`},{key:`dueDate`,value:{name:`Date`,required:!1}},{key:`priority`,value:{name:`union`,raw:`"low" | "medium" | "high" | "critical"`,elements:[{name:`literal`,value:`"low"`},{name:`literal`,value:`"medium"`},{name:`literal`,value:`"high"`},{name:`literal`,value:`"critical"`}],required:!1},description:"Optional priority level — shown as a colored dot next to the card title when `showPriority` is true."},{key:`subtasks`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  done: boolean;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`done`,value:{name:`boolean`,required:!0}}]}}],raw:`KanbanSubtask[]`,required:!1},description:`Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog.`},{key:`data`,value:{name:`unknown`,required:!1},description:`Your own data. The board never reads it and hands it back in every callback.`}]}},name:`task`}],return:{name:`void`}}},description:`Switch from edit to delete confirmation — handled in parent.`}}}}));function ti({state:e,t,onAdd:r,onDelete:i,onClose:s}){let[c,u]=(0,ni.useState)(``);if(!e)return null;function d(){let e=c.trim();e&&(r({id:crypto.randomUUID(),label:e}),u(``))}if(e.mode===`add`)return(0,X.jsxs)(n,{open:!0,onClose:s,maxWidth:`xs`,fullWidth:!0,children:[(0,X.jsx)(a,{children:t.columnAddLabel}),(0,X.jsx)(f,{children:(0,X.jsx)(S,{autoFocus:!0,fullWidth:!0,size:`small`,placeholder:t.columnAddPlaceholder,value:c,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&d(),e.key===`Escape`&&s()},sx:{mt:1}})}),(0,X.jsxs)(w,{children:[(0,X.jsx)(o,{onClick:s,children:t.dialogCancel}),(0,X.jsx)(o,{variant:`contained`,onClick:d,disabled:!c.trim(),children:t.dialogSave})]})]});let p=t.columnDeleteConfirm.replace(`{label}`,e.column.label),m=e.cardCount>0;return(0,X.jsxs)(n,{open:!0,onClose:s,maxWidth:`xs`,fullWidth:!0,children:[(0,X.jsx)(a,{children:p}),m&&(0,X.jsx)(f,{children:(0,X.jsx)(l,{sx:{display:`flex`,flexDirection:`column`,gap:1},children:(0,X.jsx)(h,{variant:`body2`,sx:{color:`text.secondary`},children:t.columnDeleteCardsWarning.replace(`{count}`,String(e.cardCount))})})}),(0,X.jsxs)(w,{children:[(0,X.jsx)(o,{onClick:s,children:t.dialogCancel}),(0,X.jsx)(o,{color:`error`,variant:`contained`,onClick:()=>i(e.column.id),children:t.dialogDelete})]})]})}var ni,X,ri=e((()=>{ni=t(m(),1),E(),X=y(),ti.__docgenInfo={description:``,methods:[],displayName:`KanbanBoardColumnDialog`,props:{state:{required:!0,tsType:{name:`union`,raw:`KanbanColumnDialogState | null`,elements:[{name:`union`,raw:`| { mode: "add" }
| { mode: "delete"; column: KanbanColumn; cardCount: number }`,elements:[{name:`signature`,type:`object`,raw:`{ mode: "add" }`,signature:{properties:[{key:`mode`,value:{name:`literal`,value:`"add"`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ mode: "delete"; column: KanbanColumn; cardCount: number }`,signature:{properties:[{key:`mode`,value:{name:`literal`,value:`"delete"`,required:!0}},{key:`column`,value:{name:`signature`,type:`object`,raw:`{
  /** Used as the key — must match \`KanbanTask.status\` values. */
  id: string;
  label: string;
  /** Accent color for the column header bar. Any CSS color value. */
  color?: string;
  /** Optional WIP limit — shown as "{count} / {wipLimit}" in the column header. */
  wipLimit?: number;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0},description:"Used as the key — must match `KanbanTask.status` values."},{key:`label`,value:{name:`string`,required:!0}},{key:`color`,value:{name:`string`,required:!1},description:`Accent color for the column header bar. Any CSS color value.`},{key:`wipLimit`,value:{name:`number`,required:!1},description:`Optional WIP limit — shown as "{count} / {wipLimit}" in the column header.`}]},required:!0}},{key:`cardCount`,value:{name:`number`,required:!0}}]}}]},{name:`null`}]},description:``},t:{required:!0,tsType:{name:`Required`,elements:[{name:`signature`,type:`object`,raw:`{
  addCardLabel: string;
  dialogAddTitle: string;
  dialogEditTitle: string;
  dialogDeleteTitle: string;
  dialogSave: string;
  dialogCancel: string;
  dialogDelete: string;
  /** "{title}" is replaced with the card title. */
  dialogDeleteConfirm: string;
  dialogFieldTitle: string;
  dialogFieldDescription: string;
  dialogFieldAssignee: string;
  dialogFieldDueDate: string;
  dialogFieldStatus: string;
  noCardsLabel: string;
  /** Placeholder text for the built-in search field (\`showSearchField={true}\`). */
  searchFieldPlaceholder: string;
  /** Section label for the subtask checklist in the edit/add dialog. */
  dialogFieldSubtasks: string;
  /** Placeholder for the "add subtask" input in the dialog. */
  dialogSubtaskAdd: string;
  /** Tooltip for the "+" button on the card's subtask progress bar. */
  cardSubtaskAdd: string;
  /** Button label for the "Add column" ghost button (\`enableColumnManagement\`). */
  columnAddLabel: string;
  /** Placeholder inside the add-column dialog text field. */
  columnAddPlaceholder: string;
  /** Confirmation dialog title when deleting a column. "{label}" → column name. */
  columnDeleteConfirm: string;
  /** Warning line shown when the column being deleted still has cards. "{count}" → number of cards. */
  columnDeleteCardsWarning: string;
  /** Tooltip on the rename icon in the column header. */
  columnRenameTooltip: string;
  /** Tooltip on the delete icon in the column header. */
  columnDeleteTooltip: string;
  /** Screen readers: number of cards in a column. "{count}" → visible cards. */
  columnCountLabel: string;
  /** Screen readers: what a card is, read after its name. */
  cardRoleDescription: string;
  /** Screen readers: how to move a card, read when a card gets focus. */
  dragInstructions: string;
  /** Screen readers: a card was picked up. "{title}" and "{column}" are replaced, also in the three below. */
  dragPickedUp: string;
  dragMovedOver: string;
  dragDropped: string;
  dragCancelled: string;
}`,signature:{properties:[{key:`addCardLabel`,value:{name:`string`,required:!0}},{key:`dialogAddTitle`,value:{name:`string`,required:!0}},{key:`dialogEditTitle`,value:{name:`string`,required:!0}},{key:`dialogDeleteTitle`,value:{name:`string`,required:!0}},{key:`dialogSave`,value:{name:`string`,required:!0}},{key:`dialogCancel`,value:{name:`string`,required:!0}},{key:`dialogDelete`,value:{name:`string`,required:!0}},{key:`dialogDeleteConfirm`,value:{name:`string`,required:!0},description:`"{title}" is replaced with the card title.`},{key:`dialogFieldTitle`,value:{name:`string`,required:!0}},{key:`dialogFieldDescription`,value:{name:`string`,required:!0}},{key:`dialogFieldAssignee`,value:{name:`string`,required:!0}},{key:`dialogFieldDueDate`,value:{name:`string`,required:!0}},{key:`dialogFieldStatus`,value:{name:`string`,required:!0}},{key:`noCardsLabel`,value:{name:`string`,required:!0}},{key:`searchFieldPlaceholder`,value:{name:`string`,required:!0},description:"Placeholder text for the built-in search field (`showSearchField={true}`)."},{key:`dialogFieldSubtasks`,value:{name:`string`,required:!0},description:`Section label for the subtask checklist in the edit/add dialog.`},{key:`dialogSubtaskAdd`,value:{name:`string`,required:!0},description:`Placeholder for the "add subtask" input in the dialog.`},{key:`cardSubtaskAdd`,value:{name:`string`,required:!0},description:`Tooltip for the "+" button on the card's subtask progress bar.`},{key:`columnAddLabel`,value:{name:`string`,required:!0},description:'Button label for the "Add column" ghost button (`enableColumnManagement`).'},{key:`columnAddPlaceholder`,value:{name:`string`,required:!0},description:`Placeholder inside the add-column dialog text field.`},{key:`columnDeleteConfirm`,value:{name:`string`,required:!0},description:`Confirmation dialog title when deleting a column. "{label}" → column name.`},{key:`columnDeleteCardsWarning`,value:{name:`string`,required:!0},description:`Warning line shown when the column being deleted still has cards. "{count}" → number of cards.`},{key:`columnRenameTooltip`,value:{name:`string`,required:!0},description:`Tooltip on the rename icon in the column header.`},{key:`columnDeleteTooltip`,value:{name:`string`,required:!0},description:`Tooltip on the delete icon in the column header.`},{key:`columnCountLabel`,value:{name:`string`,required:!0},description:`Screen readers: number of cards in a column. "{count}" → visible cards.`},{key:`cardRoleDescription`,value:{name:`string`,required:!0},description:`Screen readers: what a card is, read after its name.`},{key:`dragInstructions`,value:{name:`string`,required:!0},description:`Screen readers: how to move a card, read when a card gets focus.`},{key:`dragPickedUp`,value:{name:`string`,required:!0},description:`Screen readers: a card was picked up. "{title}" and "{column}" are replaced, also in the three below.`},{key:`dragMovedOver`,value:{name:`string`,required:!0}},{key:`dragDropped`,value:{name:`string`,required:!0}},{key:`dragCancelled`,value:{name:`string`,required:!0}}]}}],raw:`Required<KanbanBoardTranslation>`},description:``},onAdd:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(column: KanbanColumn) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  /** Used as the key — must match \`KanbanTask.status\` values. */
  id: string;
  label: string;
  /** Accent color for the column header bar. Any CSS color value. */
  color?: string;
  /** Optional WIP limit — shown as "{count} / {wipLimit}" in the column header. */
  wipLimit?: number;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0},description:"Used as the key — must match `KanbanTask.status` values."},{key:`label`,value:{name:`string`,required:!0}},{key:`color`,value:{name:`string`,required:!1},description:`Accent color for the column header bar. Any CSS color value.`},{key:`wipLimit`,value:{name:`number`,required:!1},description:`Optional WIP limit — shown as "{count} / {wipLimit}" in the column header.`}]}},name:`column`}],return:{name:`void`}}},description:``},onDelete:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(columnId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`columnId`}],return:{name:`void`}}},description:``},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})),ii,ai,oi=e((()=>{ne(),ii=y(),ai=T((0,ii.jsx)(`path`,{d:`M16 9v10H8V9zm-1.5-6h-5l-1 1H5v2h14V4h-3.5zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2z`}),`DeleteOutlined`)})),si,ci,li=e((()=>{ne(),si=y(),ci=T((0,si.jsx)(`path`,{d:`m14.06 9.02.92.92L5.92 19H5v-.92zM17.66 3c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z`}),`EditOutlined`)}));function ui({column:e,tasks:t,totalCount:n,showPriority:r,showAssignee:i,showDueDate:a,showDueDateWarning:s,showSubtasks:c,chipVariant:u,renderCardContent:d,renderCardActions:f,enableDragAndDrop:p,enableReordering:m,isDropTarget:v,showHeader:y,minWidth:x,maxWidth:C,t:w,enableBuiltinDialogs:T,enableColumnManagement:ee,onCardClick:E,onAddClick:te,onColumnRename:D,onColumnDeleteRequest:O}){let{setNodeRef:ne}=en({id:e.id}),[re,k]=(0,di.useState)(!1),[ie,A]=(0,di.useState)(e.label);function j(){let t=ie.trim();t&&t!==e.label?D(e.id,t):A(e.label),k(!1)}function M(){A(e.label),k(!0)}let N=e.wipLimit!==void 0&&n>e.wipLimit,P=e.wipLimit===void 0?`${t.length}`:`${t.length} / ${e.wipLimit}`,oe=e.color??`primary.main`;return(0,Z.jsxs)(l,{className:[q.column,v&&q.columnDropTarget].filter(Boolean).join(` `),...!y&&{role:`group`,"aria-label":e.label},sx:{display:`flex`,flexDirection:`column`,minWidth:x,maxWidth:C,flex:`1 1 ${typeof x==`number`?`${x}px`:x}`,bgcolor:`background.paper`,borderRadius:2,overflow:`hidden`,border:`1px solid`,borderColor:`divider`},children:[y&&(0,Z.jsxs)(l,{className:q.columnHeader,sx:{px:2,py:1.25,display:`flex`,alignItems:`center`,gap:1,borderBottom:`1px solid`,borderColor:`divider`,borderTop:`3px solid ${e.color??`transparent`}`,bgcolor:e=>e.palette.mode===`dark`?`grey.800`:`grey.300`},children:[re?(0,Z.jsx)(S,{autoFocus:!0,size:`small`,value:ie,onChange:e=>A(e.target.value),onBlur:j,onKeyDown:t=>{t.key===`Enter`&&(t.preventDefault(),j()),t.key===`Escape`&&(A(e.label),k(!1))},sx:{flex:1,"& .MuiInputBase-input":{fontWeight:700,fontSize:`0.875rem`,py:.5}},slotProps:{htmlInput:{"aria-label":w.columnRenameTooltip}}}):(0,Z.jsx)(h,{className:q.columnTitle,variant:`subtitle2`,sx:{flex:1,fontWeight:700},children:e.label}),(0,Z.jsx)(g,{className:q.columnCount,label:P,size:`small`,color:N?`error`:`default`,sx:{height:20,fontSize:`0.7rem`,...!N&&e.color&&{bgcolor:e.color,color:`#fff`}},"aria-label":`${w.columnCountLabel.replace(`{count}`,String(t.length))}${e.wipLimit?` of ${e.wipLimit} limit`:``}${t.length===n?``:` (${n} total)`}`}),ee&&!re&&(0,Z.jsxs)(l,{className:q.columnActions,sx:{display:`flex`,gap:.25},children:[(0,Z.jsx)(b,{title:w.columnRenameTooltip,children:(0,Z.jsx)(_,{size:`small`,onClick:M,sx:{p:.25},children:(0,Z.jsx)(ci,{sx:{fontSize:18}})})}),(0,Z.jsx)(b,{title:w.columnDeleteTooltip,children:(0,Z.jsx)(_,{size:`small`,onClick:()=>O(e.id),sx:{p:.25,color:`error.main`},children:(0,Z.jsx)(ai,{sx:{fontSize:18}})})})]})]}),(0,Z.jsx)(vr,{items:t.map(e=>e.id),strategy:m?Dr:fi,children:(0,Z.jsxs)(l,{ref:ne,className:q.columnBody,sx:{flex:1,overflowY:`auto`,scrollbarWidth:`none`,"&::-webkit-scrollbar":{display:`none`},p:1,minHeight:80,bgcolor:e=>v?e.palette.action.selected:e.palette.mode===`dark`?e.palette.grey[900]:e.palette.grey[100],transition:`background-color 0.15s`},children:[t.length===0&&(0,Z.jsx)(h,{variant:`caption`,sx:{display:`block`,textAlign:`center`,mt:2,color:`text.disabled`},children:w.noCardsLabel}),t.map(e=>(0,Z.jsx)(Jr,{task:e,showPriority:r,showAssignee:i,showDueDate:a,showDueDateWarning:s,showSubtasks:c,enableBuiltinDialogs:T,chipVariant:u,renderCardContent:d,renderCardActions:f,enableDragAndDrop:p,t:w,onCardClick:E},e.id))]})}),T&&(0,Z.jsx)(l,{sx:{p:1,borderTop:`1px solid`,borderColor:`divider`},children:(0,Z.jsx)(o,{className:q.addButton,startIcon:(0,Z.jsx)(ae,{}),size:`small`,fullWidth:!0,onClick:()=>te(e.id),sx:{justifyContent:`flex-start`,color:oe,border:`1px dashed`,borderColor:oe,borderRadius:1,py:.75,fontWeight:600,letterSpacing:.5,"&:hover":{bgcolor:`action.hover`,borderStyle:`dashed`}},children:w.addCardLabel})})]})}var di,Z,fi,pi=e((()=>{di=t(m(),1),dr(),Rr(),ie(),oi(),li(),E(),Zr(),qr(),Z=y(),fi=()=>null,ui.__docgenInfo={description:``,methods:[],displayName:`KanbanBoardColumn`,props:{column:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  /** Used as the key — must match \`KanbanTask.status\` values. */
  id: string;
  label: string;
  /** Accent color for the column header bar. Any CSS color value. */
  color?: string;
  /** Optional WIP limit — shown as "{count} / {wipLimit}" in the column header. */
  wipLimit?: number;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0},description:"Used as the key — must match `KanbanTask.status` values."},{key:`label`,value:{name:`string`,required:!0}},{key:`color`,value:{name:`string`,required:!1},description:`Accent color for the column header bar. Any CSS color value.`},{key:`wipLimit`,value:{name:`number`,required:!1},description:`Optional WIP limit — shown as "{count} / {wipLimit}" in the column header.`}]}},description:``},tasks:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  /** Must match a \`KanbanColumn.id\`. */
  status: string;
  description?: string;
  assignee?: string;
  /** Overrides the column's default card color for this individual card. Any CSS color value. */
  color?: string;
  dueDate?: Date;
  /** Optional priority level — shown as a colored dot next to the card title when \`showPriority\` is true. */
  priority?: KanbanTaskPriority;
  /** Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog. */
  subtasks?: KanbanSubtask[];
  /** Your own data. The board never reads it and hands it back in every callback. */
  data?: unknown;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`string`,required:!0},description:"Must match a `KanbanColumn.id`."},{key:`description`,value:{name:`string`,required:!1}},{key:`assignee`,value:{name:`string`,required:!1}},{key:`color`,value:{name:`string`,required:!1},description:`Overrides the column's default card color for this individual card. Any CSS color value.`},{key:`dueDate`,value:{name:`Date`,required:!1}},{key:`priority`,value:{name:`union`,raw:`"low" | "medium" | "high" | "critical"`,elements:[{name:`literal`,value:`"low"`},{name:`literal`,value:`"medium"`},{name:`literal`,value:`"high"`},{name:`literal`,value:`"critical"`}],required:!1},description:"Optional priority level — shown as a colored dot next to the card title when `showPriority` is true."},{key:`subtasks`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  done: boolean;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`done`,value:{name:`boolean`,required:!0}}]}}],raw:`KanbanSubtask[]`,required:!1},description:`Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog.`},{key:`data`,value:{name:`unknown`,required:!1},description:`Your own data. The board never reads it and hands it back in every callback.`}]}}],raw:`KanbanTask[]`},description:``},totalCount:{required:!0,tsType:{name:`number`},description:`Total tasks in this column before any filter — used for WIP-limit checking.`},showPriority:{required:!0,tsType:{name:`boolean`},description:``},showAssignee:{required:!0,tsType:{name:`boolean`},description:``},showDueDate:{required:!0,tsType:{name:`boolean`},description:``},showDueDateWarning:{required:!0,tsType:{name:`boolean`},description:``},showSubtasks:{required:!0,tsType:{name:`boolean`},description:``},chipVariant:{required:!0,tsType:{name:`union`,raw:`"outlined" | "filled"`,elements:[{name:`literal`,value:`"outlined"`},{name:`literal`,value:`"filled"`}]},description:``},renderCardContent:{required:!0,tsType:{name:`signature`,raw:`KanbanBoardProps["renderCardContent"]`},description:``},renderCardActions:{required:!0,tsType:{name:`signature`,raw:`KanbanBoardProps["renderCardActions"]`},description:``},enableDragAndDrop:{required:!0,tsType:{name:`boolean`},description:``},enableReordering:{required:!0,tsType:{name:`boolean`},description:``},isDropTarget:{required:!0,tsType:{name:`boolean`},description:`The dragged card is over this column.`},showHeader:{required:!0,tsType:{name:`boolean`},description:``},minWidth:{required:!0,tsType:{name:`union`,raw:`number | string`,elements:[{name:`number`},{name:`string`}]},description:``},maxWidth:{required:!0,tsType:{name:`union`,raw:`number | string`,elements:[{name:`number`},{name:`string`}]},description:``},t:{required:!0,tsType:{name:`Required`,elements:[{name:`signature`,type:`object`,raw:`{
  addCardLabel: string;
  dialogAddTitle: string;
  dialogEditTitle: string;
  dialogDeleteTitle: string;
  dialogSave: string;
  dialogCancel: string;
  dialogDelete: string;
  /** "{title}" is replaced with the card title. */
  dialogDeleteConfirm: string;
  dialogFieldTitle: string;
  dialogFieldDescription: string;
  dialogFieldAssignee: string;
  dialogFieldDueDate: string;
  dialogFieldStatus: string;
  noCardsLabel: string;
  /** Placeholder text for the built-in search field (\`showSearchField={true}\`). */
  searchFieldPlaceholder: string;
  /** Section label for the subtask checklist in the edit/add dialog. */
  dialogFieldSubtasks: string;
  /** Placeholder for the "add subtask" input in the dialog. */
  dialogSubtaskAdd: string;
  /** Tooltip for the "+" button on the card's subtask progress bar. */
  cardSubtaskAdd: string;
  /** Button label for the "Add column" ghost button (\`enableColumnManagement\`). */
  columnAddLabel: string;
  /** Placeholder inside the add-column dialog text field. */
  columnAddPlaceholder: string;
  /** Confirmation dialog title when deleting a column. "{label}" → column name. */
  columnDeleteConfirm: string;
  /** Warning line shown when the column being deleted still has cards. "{count}" → number of cards. */
  columnDeleteCardsWarning: string;
  /** Tooltip on the rename icon in the column header. */
  columnRenameTooltip: string;
  /** Tooltip on the delete icon in the column header. */
  columnDeleteTooltip: string;
  /** Screen readers: number of cards in a column. "{count}" → visible cards. */
  columnCountLabel: string;
  /** Screen readers: what a card is, read after its name. */
  cardRoleDescription: string;
  /** Screen readers: how to move a card, read when a card gets focus. */
  dragInstructions: string;
  /** Screen readers: a card was picked up. "{title}" and "{column}" are replaced, also in the three below. */
  dragPickedUp: string;
  dragMovedOver: string;
  dragDropped: string;
  dragCancelled: string;
}`,signature:{properties:[{key:`addCardLabel`,value:{name:`string`,required:!0}},{key:`dialogAddTitle`,value:{name:`string`,required:!0}},{key:`dialogEditTitle`,value:{name:`string`,required:!0}},{key:`dialogDeleteTitle`,value:{name:`string`,required:!0}},{key:`dialogSave`,value:{name:`string`,required:!0}},{key:`dialogCancel`,value:{name:`string`,required:!0}},{key:`dialogDelete`,value:{name:`string`,required:!0}},{key:`dialogDeleteConfirm`,value:{name:`string`,required:!0},description:`"{title}" is replaced with the card title.`},{key:`dialogFieldTitle`,value:{name:`string`,required:!0}},{key:`dialogFieldDescription`,value:{name:`string`,required:!0}},{key:`dialogFieldAssignee`,value:{name:`string`,required:!0}},{key:`dialogFieldDueDate`,value:{name:`string`,required:!0}},{key:`dialogFieldStatus`,value:{name:`string`,required:!0}},{key:`noCardsLabel`,value:{name:`string`,required:!0}},{key:`searchFieldPlaceholder`,value:{name:`string`,required:!0},description:"Placeholder text for the built-in search field (`showSearchField={true}`)."},{key:`dialogFieldSubtasks`,value:{name:`string`,required:!0},description:`Section label for the subtask checklist in the edit/add dialog.`},{key:`dialogSubtaskAdd`,value:{name:`string`,required:!0},description:`Placeholder for the "add subtask" input in the dialog.`},{key:`cardSubtaskAdd`,value:{name:`string`,required:!0},description:`Tooltip for the "+" button on the card's subtask progress bar.`},{key:`columnAddLabel`,value:{name:`string`,required:!0},description:'Button label for the "Add column" ghost button (`enableColumnManagement`).'},{key:`columnAddPlaceholder`,value:{name:`string`,required:!0},description:`Placeholder inside the add-column dialog text field.`},{key:`columnDeleteConfirm`,value:{name:`string`,required:!0},description:`Confirmation dialog title when deleting a column. "{label}" → column name.`},{key:`columnDeleteCardsWarning`,value:{name:`string`,required:!0},description:`Warning line shown when the column being deleted still has cards. "{count}" → number of cards.`},{key:`columnRenameTooltip`,value:{name:`string`,required:!0},description:`Tooltip on the rename icon in the column header.`},{key:`columnDeleteTooltip`,value:{name:`string`,required:!0},description:`Tooltip on the delete icon in the column header.`},{key:`columnCountLabel`,value:{name:`string`,required:!0},description:`Screen readers: number of cards in a column. "{count}" → visible cards.`},{key:`cardRoleDescription`,value:{name:`string`,required:!0},description:`Screen readers: what a card is, read after its name.`},{key:`dragInstructions`,value:{name:`string`,required:!0},description:`Screen readers: how to move a card, read when a card gets focus.`},{key:`dragPickedUp`,value:{name:`string`,required:!0},description:`Screen readers: a card was picked up. "{title}" and "{column}" are replaced, also in the three below.`},{key:`dragMovedOver`,value:{name:`string`,required:!0}},{key:`dragDropped`,value:{name:`string`,required:!0}},{key:`dragCancelled`,value:{name:`string`,required:!0}}]}}],raw:`Required<KanbanBoardTranslation>`},description:``},enableBuiltinDialogs:{required:!0,tsType:{name:`boolean`},description:``},enableColumnManagement:{required:!0,tsType:{name:`boolean`},description:``},onCardClick:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(task: KanbanTask) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  /** Must match a \`KanbanColumn.id\`. */
  status: string;
  description?: string;
  assignee?: string;
  /** Overrides the column's default card color for this individual card. Any CSS color value. */
  color?: string;
  dueDate?: Date;
  /** Optional priority level — shown as a colored dot next to the card title when \`showPriority\` is true. */
  priority?: KanbanTaskPriority;
  /** Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog. */
  subtasks?: KanbanSubtask[];
  /** Your own data. The board never reads it and hands it back in every callback. */
  data?: unknown;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`string`,required:!0},description:"Must match a `KanbanColumn.id`."},{key:`description`,value:{name:`string`,required:!1}},{key:`assignee`,value:{name:`string`,required:!1}},{key:`color`,value:{name:`string`,required:!1},description:`Overrides the column's default card color for this individual card. Any CSS color value.`},{key:`dueDate`,value:{name:`Date`,required:!1}},{key:`priority`,value:{name:`union`,raw:`"low" | "medium" | "high" | "critical"`,elements:[{name:`literal`,value:`"low"`},{name:`literal`,value:`"medium"`},{name:`literal`,value:`"high"`},{name:`literal`,value:`"critical"`}],required:!1},description:"Optional priority level — shown as a colored dot next to the card title when `showPriority` is true."},{key:`subtasks`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  done: boolean;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`done`,value:{name:`boolean`,required:!0}}]}}],raw:`KanbanSubtask[]`,required:!1},description:`Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog.`},{key:`data`,value:{name:`unknown`,required:!1},description:`Your own data. The board never reads it and hands it back in every callback.`}]}},name:`task`}],return:{name:`void`}}},description:``},onAddClick:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(columnId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`columnId`}],return:{name:`void`}}},description:``},onColumnRename:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(columnId: string, newLabel: string) => void`,signature:{arguments:[{type:{name:`string`},name:`columnId`},{type:{name:`string`},name:`newLabel`}],return:{name:`void`}}},description:``},onColumnDeleteRequest:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(columnId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`columnId`}],return:{name:`void`}}},description:``}}}}));function mi({tasks:e,columns:t,onTasksChange:n,onCardClick:r,enableBuiltinDialogs:i=!0,enableColumnManagement:a=!1,onTaskCreated:s,onTaskUpdated:c,onTaskDeleted:u,onTaskMoved:d,onColumnsChange:f,onColumnAdd:p,onColumnUpdate:m,onColumnDelete:h,showPriority:g=!0,showAssignee:_=!0,showDueDate:v=!0,showDueDateWarning:y=!0,showSubtasks:b=!0,chipVariant:x=`outlined`,showSearchField:C=!1,filterText:w=``,renderCardContent:T,renderCardActions:ee,enableDragAndDrop:E=!0,enableReordering:D=!0,showColumnHeaders:O=!0,columnMinWidth:ne=240,columnMaxWidth:re=320,width:k=`100%`,height:ie=`100%`,translation:A}){let j={...zr,...A},[M,P]=(0,hi.useState)(e),oe=(0,hi.useRef)(!1),F=(0,hi.useRef)(!1);(0,hi.useEffect)(()=>{oe.current?F.current=!0:P(e)},[e]);function se(){let t=F.current;return oe.current=!1,F.current=!1,z(null),t?e:null}let[I,L]=(0,hi.useState)(t);(0,hi.useEffect)(()=>{L(t)},[t]);let[R,z]=(0,hi.useState)(null),[ce,B]=(0,hi.useState)(null),[le,ue]=(0,hi.useState)(null),[de,fe]=(0,hi.useState)(``),pe=Ve(Be(En,{activationConstraint:{distance:8}}),Be(Cn,{coordinateGetter:Lr,keyboardCodes:gi}));function me({active:e}){oe.current=!0,z(M.find(t=>t.id===e.id)??null)}function he({active:e,over:t}){if(!t)return;let n=e.id,r=t.id,i=M.find(e=>e.id===n);if(!i)return;let a=I.find(e=>e.id===r),o=M.find(e=>e.id===r),s=a?.id??o?.status;!s||i.status===s||P(e=>e.map(e=>e.id===n?{...e,status:s}:e))}function ge({active:t,over:r}){let i=R?.status,a=M.find(e=>e.id===t.id)?.status,o=se();if(!r){P(e);return}let s=t.id,c=r.id,l=o?o.map(e=>e.id===s&&a?{...e,status:a}:e):M,u=l.findIndex(e=>e.id===s),f=l.findIndex(e=>e.id===c),p;if(p=D&&u!==-1&&f!==-1&&u!==f?fr(l,u,f):[...l],P(p),n?.(p),i){let e=M.find(e=>e.id===s),t=p.some(e=>e.id===s);e&&t&&e.status!==i&&d?.(e,i,e.status)}}function _e(){let e=R,t=se();if(t){P(t);return}e&&P(t=>t.map(t=>t.id===e.id?{...t,status:e.status}:t))}let ve=(0,hi.useRef)(void 0);function ye(e,t,n){let r=M.find(e=>e.id===n)?.status??n,i=I.find(e=>e.id===r),a=M.find(e=>e.id===t)?.title??``;return ve.current=i?.id,e.replace(`{title}`,()=>a).replace(`{column}`,()=>i?.label??``)}let be={onDragStart:({active:e})=>ye(j.dragPickedUp,e.id,e.id),onDragOver:({active:e,over:t})=>{let n=ve.current;if(!t)return;let r=ye(j.dragMovedOver,e.id,t.id);return ve.current===n?void 0:r},onDragEnd:({active:e,over:t})=>ye(j.dragDropped,e.id,t?.id??R?.status),onDragCancel:({active:e})=>ye(j.dragCancelled,e.id,R?.status)};function xe(e){i?B({mode:`edit`,task:e}):r?.(e)}function V(e){B({mode:`add`,columnId:e})}function Se(e){let t=!M.find(t=>t.id===e.id),r=t?[...M,e]:M.map(t=>t.id===e.id?e:t);P(r),n?.(r),t?s?.(e):c?.(e),B(null)}function Ce(e){let t=M.filter(t=>t.id!==e);P(t),n?.(t),u?.(e),B(null)}function we(e){B({mode:`delete`,task:e})}let Te=(w||de).trim().toLowerCase();function Ee(e){return Te?e.title.toLowerCase().includes(Te)||(e.assignee?.toLowerCase().includes(Te)??!1):!0}function De(e){let t=[...I,e];L(t),p?.(e),f?.(t),ue(null)}function Oe(e,t){let n=I.map(n=>n.id===e?{...n,label:t}:n);L(n);let r=n.find(t=>t.id===e);r&&m?.(r),f?.(n)}function ke(e){let t=I.find(t=>t.id===e);if(!t)return;let n=M.filter(t=>t.status===e).length;ue({mode:`delete`,column:t,cardCount:n})}function Ae(e){let t=I.filter(t=>t.id!==e),r=M.filter(t=>t.status!==e);L(t),P(r),h?.(e),f?.(t),n?.(r),ue(null)}return(0,Q.jsxs)(l,{className:q.root,sx:{width:k,height:ie,display:`flex`,flexDirection:`column`,overflow:`hidden`},children:[C&&(0,Q.jsx)(l,{className:q.searchFieldWrapper,sx:{px:2,pt:1.5,pb:.5},children:(0,Q.jsx)(S,{className:q.searchField,size:`small`,placeholder:j.searchFieldPlaceholder,value:de,onChange:e=>fe(e.target.value),slotProps:{input:{startAdornment:(0,Q.jsx)(te,{position:`start`,children:(0,Q.jsx)(N,{fontSize:`small`,sx:{color:`text.disabled`}})})},htmlInput:{"aria-label":j.searchFieldPlaceholder}},sx:{width:280}})}),(0,Q.jsxs)(Xn,{sensors:pe,collisionDetection:fn,accessibility:{announcements:be,screenReaderInstructions:{draggable:j.dragInstructions}},onDragStart:me,onDragOver:he,onDragEnd:ge,onDragCancel:_e,children:[(0,Q.jsxs)(l,{className:q.columns,sx:{flex:1,display:`flex`,gap:2,p:2,overflowX:`auto`,overflowY:`hidden`,alignItems:`stretch`},children:[I.map(e=>{let t=M.filter(t=>t.status===e.id);return(0,Q.jsx)(ui,{column:e,tasks:t.filter(Ee),totalCount:t.length,showPriority:g,showAssignee:_,showDueDate:v,showDueDateWarning:y,showSubtasks:b,chipVariant:x,renderCardContent:T,renderCardActions:ee,enableDragAndDrop:E,enableReordering:D,isDropTarget:R!==null&&t.some(e=>e.id===R.id),showHeader:O,minWidth:ne,maxWidth:re,t:j,enableBuiltinDialogs:i,enableColumnManagement:a&&i,onCardClick:xe,onAddClick:V,onColumnRename:Oe,onColumnDeleteRequest:ke},e.id)}),a&&i&&(0,Q.jsx)(l,{sx:{display:`flex`,alignItems:`flex-start`,pt:.5},children:(0,Q.jsx)(o,{className:q.columnAddButton,startIcon:(0,Q.jsx)(ae,{}),size:`small`,onClick:()=>ue({mode:`add`}),sx:{minWidth:140,whiteSpace:`nowrap`,color:`text.secondary`,border:`1px dashed`,borderColor:`divider`,borderRadius:2,py:1,px:2,fontWeight:600,"&:hover":{bgcolor:`action.hover`,borderColor:`text.secondary`}},children:j.columnAddLabel})})]}),(0,Q.jsx)(ur,{children:R&&(0,Q.jsx)(Jr,{task:R,showPriority:g,showAssignee:_,showDueDate:v,showDueDateWarning:y,showSubtasks:b,enableBuiltinDialogs:!1,chipVariant:x,renderCardContent:T,renderCardActions:ee,t:j,onCardClick:()=>{},isOverlay:!0})})]}),i&&(0,Q.jsx)(Qr,{state:ce,columns:I,t:j,showSubtasks:b,onSave:Se,onDelete:Ce,onRequestDelete:we,onClose:()=>B(null)},ce?`${ce.mode}-${ce.mode===`add`?ce.columnId:ce.task.id}`:`closed`),a&&i&&(0,Q.jsx)(ti,{state:le,t:j,onAdd:De,onDelete:Ae,onClose:()=>ue(null)})]})}var hi,Q,gi,_i=e((()=>{dr(),Rr(),ie(),M(),E(),hi=t(m(),1),Br(),Zr(),ei(),ri(),pi(),qr(),Q=y(),gi={start:[G.Space],cancel:[G.Esc],end:[G.Space,G.Enter,G.Tab]},mi.__docgenInfo={description:``,methods:[],displayName:`KanbanBoard`,props:{tasks:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  /** Must match a \`KanbanColumn.id\`. */
  status: string;
  description?: string;
  assignee?: string;
  /** Overrides the column's default card color for this individual card. Any CSS color value. */
  color?: string;
  dueDate?: Date;
  /** Optional priority level — shown as a colored dot next to the card title when \`showPriority\` is true. */
  priority?: KanbanTaskPriority;
  /** Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog. */
  subtasks?: KanbanSubtask[];
  /** Your own data. The board never reads it and hands it back in every callback. */
  data?: unknown;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`string`,required:!0},description:"Must match a `KanbanColumn.id`."},{key:`description`,value:{name:`string`,required:!1}},{key:`assignee`,value:{name:`string`,required:!1}},{key:`color`,value:{name:`string`,required:!1},description:`Overrides the column's default card color for this individual card. Any CSS color value.`},{key:`dueDate`,value:{name:`Date`,required:!1}},{key:`priority`,value:{name:`union`,raw:`"low" | "medium" | "high" | "critical"`,elements:[{name:`literal`,value:`"low"`},{name:`literal`,value:`"medium"`},{name:`literal`,value:`"high"`},{name:`literal`,value:`"critical"`}],required:!1},description:"Optional priority level — shown as a colored dot next to the card title when `showPriority` is true."},{key:`subtasks`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  done: boolean;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`done`,value:{name:`boolean`,required:!0}}]}}],raw:`KanbanSubtask[]`,required:!1},description:`Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog.`},{key:`data`,value:{name:`unknown`,required:!1},description:`Your own data. The board never reads it and hands it back in every callback.`}]}}],raw:`KanbanTask[]`},description:``},columns:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  /** Used as the key — must match \`KanbanTask.status\` values. */
  id: string;
  label: string;
  /** Accent color for the column header bar. Any CSS color value. */
  color?: string;
  /** Optional WIP limit — shown as "{count} / {wipLimit}" in the column header. */
  wipLimit?: number;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0},description:"Used as the key — must match `KanbanTask.status` values."},{key:`label`,value:{name:`string`,required:!0}},{key:`color`,value:{name:`string`,required:!1},description:`Accent color for the column header bar. Any CSS color value.`},{key:`wipLimit`,value:{name:`number`,required:!1},description:`Optional WIP limit — shown as "{count} / {wipLimit}" in the column header.`}]}}],raw:`KanbanColumn[]`},description:``},onTasksChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(tasks: KanbanTask[]) => void`,signature:{arguments:[{type:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  /** Must match a \`KanbanColumn.id\`. */
  status: string;
  description?: string;
  assignee?: string;
  /** Overrides the column's default card color for this individual card. Any CSS color value. */
  color?: string;
  dueDate?: Date;
  /** Optional priority level — shown as a colored dot next to the card title when \`showPriority\` is true. */
  priority?: KanbanTaskPriority;
  /** Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog. */
  subtasks?: KanbanSubtask[];
  /** Your own data. The board never reads it and hands it back in every callback. */
  data?: unknown;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`string`,required:!0},description:"Must match a `KanbanColumn.id`."},{key:`description`,value:{name:`string`,required:!1}},{key:`assignee`,value:{name:`string`,required:!1}},{key:`color`,value:{name:`string`,required:!1},description:`Overrides the column's default card color for this individual card. Any CSS color value.`},{key:`dueDate`,value:{name:`Date`,required:!1}},{key:`priority`,value:{name:`union`,raw:`"low" | "medium" | "high" | "critical"`,elements:[{name:`literal`,value:`"low"`},{name:`literal`,value:`"medium"`},{name:`literal`,value:`"high"`},{name:`literal`,value:`"critical"`}],required:!1},description:"Optional priority level — shown as a colored dot next to the card title when `showPriority` is true."},{key:`subtasks`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  done: boolean;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`done`,value:{name:`boolean`,required:!0}}]}}],raw:`KanbanSubtask[]`,required:!1},description:`Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog.`},{key:`data`,value:{name:`unknown`,required:!1},description:`Your own data. The board never reads it and hands it back in every callback.`}]}}],raw:`KanbanTask[]`},name:`tasks`}],return:{name:`void`}}},description:`Called after every CRUD action and after every drag-and-drop.
Receives the complete updated task list.`},onCardClick:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(task: KanbanTask) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  /** Must match a \`KanbanColumn.id\`. */
  status: string;
  description?: string;
  assignee?: string;
  /** Overrides the column's default card color for this individual card. Any CSS color value. */
  color?: string;
  dueDate?: Date;
  /** Optional priority level — shown as a colored dot next to the card title when \`showPriority\` is true. */
  priority?: KanbanTaskPriority;
  /** Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog. */
  subtasks?: KanbanSubtask[];
  /** Your own data. The board never reads it and hands it back in every callback. */
  data?: unknown;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`string`,required:!0},description:"Must match a `KanbanColumn.id`."},{key:`description`,value:{name:`string`,required:!1}},{key:`assignee`,value:{name:`string`,required:!1}},{key:`color`,value:{name:`string`,required:!1},description:`Overrides the column's default card color for this individual card. Any CSS color value.`},{key:`dueDate`,value:{name:`Date`,required:!1}},{key:`priority`,value:{name:`union`,raw:`"low" | "medium" | "high" | "critical"`,elements:[{name:`literal`,value:`"low"`},{name:`literal`,value:`"medium"`},{name:`literal`,value:`"high"`},{name:`literal`,value:`"critical"`}],required:!1},description:"Optional priority level — shown as a colored dot next to the card title when `showPriority` is true."},{key:`subtasks`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  done: boolean;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`done`,value:{name:`boolean`,required:!0}}]}}],raw:`KanbanSubtask[]`,required:!1},description:`Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog.`},{key:`data`,value:{name:`unknown`,required:!1},description:`Your own data. The board never reads it and hands it back in every callback.`}]}},name:`task`}],return:{name:`void`}}},description:"Called when a card is clicked.\nWhen `enableBuiltinDialogs` is true this opens the Edit dialog instead."},enableBuiltinDialogs:{required:!1,tsType:{name:`boolean`},description:`When true (default), clicking a card opens the built-in Edit dialog and
the "+" button opens the built-in Add dialog.`,defaultValue:{value:`true`,computed:!1}},onTaskCreated:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(task: KanbanTask) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  /** Must match a \`KanbanColumn.id\`. */
  status: string;
  description?: string;
  assignee?: string;
  /** Overrides the column's default card color for this individual card. Any CSS color value. */
  color?: string;
  dueDate?: Date;
  /** Optional priority level — shown as a colored dot next to the card title when \`showPriority\` is true. */
  priority?: KanbanTaskPriority;
  /** Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog. */
  subtasks?: KanbanSubtask[];
  /** Your own data. The board never reads it and hands it back in every callback. */
  data?: unknown;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`string`,required:!0},description:"Must match a `KanbanColumn.id`."},{key:`description`,value:{name:`string`,required:!1}},{key:`assignee`,value:{name:`string`,required:!1}},{key:`color`,value:{name:`string`,required:!1},description:`Overrides the column's default card color for this individual card. Any CSS color value.`},{key:`dueDate`,value:{name:`Date`,required:!1}},{key:`priority`,value:{name:`union`,raw:`"low" | "medium" | "high" | "critical"`,elements:[{name:`literal`,value:`"low"`},{name:`literal`,value:`"medium"`},{name:`literal`,value:`"high"`},{name:`literal`,value:`"critical"`}],required:!1},description:"Optional priority level — shown as a colored dot next to the card title when `showPriority` is true."},{key:`subtasks`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  done: boolean;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`done`,value:{name:`boolean`,required:!0}}]}}],raw:`KanbanSubtask[]`,required:!1},description:`Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog.`},{key:`data`,value:{name:`unknown`,required:!1},description:`Your own data. The board never reads it and hands it back in every callback.`}]}},name:`task`}],return:{name:`void`}}},description:`Called after a new card is saved via the built-in Add dialog.`},onTaskUpdated:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(task: KanbanTask) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  /** Must match a \`KanbanColumn.id\`. */
  status: string;
  description?: string;
  assignee?: string;
  /** Overrides the column's default card color for this individual card. Any CSS color value. */
  color?: string;
  dueDate?: Date;
  /** Optional priority level — shown as a colored dot next to the card title when \`showPriority\` is true. */
  priority?: KanbanTaskPriority;
  /** Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog. */
  subtasks?: KanbanSubtask[];
  /** Your own data. The board never reads it and hands it back in every callback. */
  data?: unknown;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`string`,required:!0},description:"Must match a `KanbanColumn.id`."},{key:`description`,value:{name:`string`,required:!1}},{key:`assignee`,value:{name:`string`,required:!1}},{key:`color`,value:{name:`string`,required:!1},description:`Overrides the column's default card color for this individual card. Any CSS color value.`},{key:`dueDate`,value:{name:`Date`,required:!1}},{key:`priority`,value:{name:`union`,raw:`"low" | "medium" | "high" | "critical"`,elements:[{name:`literal`,value:`"low"`},{name:`literal`,value:`"medium"`},{name:`literal`,value:`"high"`},{name:`literal`,value:`"critical"`}],required:!1},description:"Optional priority level — shown as a colored dot next to the card title when `showPriority` is true."},{key:`subtasks`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  done: boolean;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`done`,value:{name:`boolean`,required:!0}}]}}],raw:`KanbanSubtask[]`,required:!1},description:`Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog.`},{key:`data`,value:{name:`unknown`,required:!1},description:`Your own data. The board never reads it and hands it back in every callback.`}]}},name:`task`}],return:{name:`void`}}},description:`Called after an existing card is saved via the built-in Edit dialog.`},onTaskDeleted:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(taskId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`taskId`}],return:{name:`void`}}},description:`Called after a card is deleted via the built-in Delete confirmation.`},onTaskMoved:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(task: KanbanTask, fromColumnId: string, toColumnId: string) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  /** Must match a \`KanbanColumn.id\`. */
  status: string;
  description?: string;
  assignee?: string;
  /** Overrides the column's default card color for this individual card. Any CSS color value. */
  color?: string;
  dueDate?: Date;
  /** Optional priority level — shown as a colored dot next to the card title when \`showPriority\` is true. */
  priority?: KanbanTaskPriority;
  /** Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog. */
  subtasks?: KanbanSubtask[];
  /** Your own data. The board never reads it and hands it back in every callback. */
  data?: unknown;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`string`,required:!0},description:"Must match a `KanbanColumn.id`."},{key:`description`,value:{name:`string`,required:!1}},{key:`assignee`,value:{name:`string`,required:!1}},{key:`color`,value:{name:`string`,required:!1},description:`Overrides the column's default card color for this individual card. Any CSS color value.`},{key:`dueDate`,value:{name:`Date`,required:!1}},{key:`priority`,value:{name:`union`,raw:`"low" | "medium" | "high" | "critical"`,elements:[{name:`literal`,value:`"low"`},{name:`literal`,value:`"medium"`},{name:`literal`,value:`"high"`},{name:`literal`,value:`"critical"`}],required:!1},description:"Optional priority level — shown as a colored dot next to the card title when `showPriority` is true."},{key:`subtasks`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  done: boolean;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`done`,value:{name:`boolean`,required:!0}}]}}],raw:`KanbanSubtask[]`,required:!1},description:`Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog.`},{key:`data`,value:{name:`unknown`,required:!1},description:`Your own data. The board never reads it and hands it back in every callback.`}]}},name:`task`},{type:{name:`string`},name:`fromColumnId`},{type:{name:`string`},name:`toColumnId`}],return:{name:`void`}}},description:`Called when a card is moved to a different column via drag and drop.
NOT fired for in-column reordering or dialog-based status changes — use
\`onTaskUpdated\` for those. Carries the full updated task plus both column ids
so consumers can issue a targeted API call without diffing the full list.
If \`tasks\` changed while the card was being dragged, the card is passed as it was when it was picked up.`},showPriority:{required:!1,tsType:{name:`boolean`},description:"Show the priority dot on cards (default: true).\nHas no visual effect when a card has no `priority` field set.",defaultValue:{value:`true`,computed:!1}},showAssignee:{required:!1,tsType:{name:`boolean`},description:`Show the assignee label on cards (default: true).`,defaultValue:{value:`true`,computed:!1}},showDueDate:{required:!1,tsType:{name:`boolean`},description:`Show the due date on cards (default: true).`,defaultValue:{value:`true`,computed:!1}},showDueDateWarning:{required:!1,tsType:{name:`boolean`},description:'Highlight cards whose `dueDate` is in the past (default: true).\nWhen true, the due-date chip turns red (`color="error"`) and the card\nreceives a subtle red background tint and left border stripe.\nHas no effect when `showDueDate` is false or when the card has no `dueDate`.',defaultValue:{value:`true`,computed:!1}},chipVariant:{required:!1,tsType:{name:`union`,raw:`"outlined" | "filled"`,elements:[{name:`literal`,value:`"outlined"`},{name:`literal`,value:`"filled"`}]},description:'MUI Chip variant for assignee and due-date chips on cards.\n`"outlined"` (default) — subtle border, transparent background.\n`"filled"` — solid background, more prominent.',defaultValue:{value:`"outlined"`,computed:!1}},showSubtasks:{required:!1,tsType:{name:`boolean`},description:"Show the subtask progress bar on cards and the subtask checklist in the edit/add dialog (default: true).\nHas no visual effect when a card has no `subtasks` field set.",defaultValue:{value:`true`,computed:!1}},showSearchField:{required:!1,tsType:{name:`boolean`},description:'When `true`, renders a built-in `size="small"` search field above the board columns.\nThe board manages the search state internally — no extra wiring needed.\nCustomize the placeholder via `translation.searchFieldPlaceholder`.\n\nFor full control over placement, styling, or debouncing, leave this `false` (default)\nand pass `filterText` instead.',defaultValue:{value:`false`,computed:!1}},filterText:{required:!1,tsType:{name:`string`},description:`Filters visible cards by title and assignee (case-insensitive substring match).
The consumer is responsible for rendering the search input and passing the string.
An empty string or \`undefined\` shows all cards.
Column counters reflect the filtered count; WIP-limit checks always use the
unfiltered column total so the over-limit warning is never hidden by a filter.

Alternative: set \`showSearchField={true}\` to let the board render a built-in field.`,defaultValue:{value:`""`,computed:!1}},enableColumnManagement:{required:!1,tsType:{name:`boolean`},description:'When `true`, shows inline rename / delete controls on column headers and an\n"Add column" button at the end of the board. Default: `false`.\n\nRequires `enableBuiltinDialogs` to be `true` (the controls are suppressed\nwhen built-in dialogs are disabled).',defaultValue:{value:`false`,computed:!1}},onColumnsChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(columns: KanbanColumn[]) => void`,signature:{arguments:[{type:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  /** Used as the key — must match \`KanbanTask.status\` values. */
  id: string;
  label: string;
  /** Accent color for the column header bar. Any CSS color value. */
  color?: string;
  /** Optional WIP limit — shown as "{count} / {wipLimit}" in the column header. */
  wipLimit?: number;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0},description:"Used as the key — must match `KanbanTask.status` values."},{key:`label`,value:{name:`string`,required:!0}},{key:`color`,value:{name:`string`,required:!1},description:`Accent color for the column header bar. Any CSS color value.`},{key:`wipLimit`,value:{name:`number`,required:!1},description:`Optional WIP limit — shown as "{count} / {wipLimit}" in the column header.`}]}}],raw:`KanbanColumn[]`},name:`columns`}],return:{name:`void`}}},description:"Called after every column add, rename, or delete with the full updated column list.\nMirror of `onTasksChange` for columns."},onColumnAdd:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(column: KanbanColumn) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  /** Used as the key — must match \`KanbanTask.status\` values. */
  id: string;
  label: string;
  /** Accent color for the column header bar. Any CSS color value. */
  color?: string;
  /** Optional WIP limit — shown as "{count} / {wipLimit}" in the column header. */
  wipLimit?: number;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0},description:"Used as the key — must match `KanbanTask.status` values."},{key:`label`,value:{name:`string`,required:!0}},{key:`color`,value:{name:`string`,required:!1},description:`Accent color for the column header bar. Any CSS color value.`},{key:`wipLimit`,value:{name:`number`,required:!1},description:`Optional WIP limit — shown as "{count} / {wipLimit}" in the column header.`}]}},name:`column`}],return:{name:`void`}}},description:`Called after a new column is added via the built-in UI.`},onColumnUpdate:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(column: KanbanColumn) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  /** Used as the key — must match \`KanbanTask.status\` values. */
  id: string;
  label: string;
  /** Accent color for the column header bar. Any CSS color value. */
  color?: string;
  /** Optional WIP limit — shown as "{count} / {wipLimit}" in the column header. */
  wipLimit?: number;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0},description:"Used as the key — must match `KanbanTask.status` values."},{key:`label`,value:{name:`string`,required:!0}},{key:`color`,value:{name:`string`,required:!1},description:`Accent color for the column header bar. Any CSS color value.`},{key:`wipLimit`,value:{name:`number`,required:!1},description:`Optional WIP limit — shown as "{count} / {wipLimit}" in the column header.`}]}},name:`column`}],return:{name:`void`}}},description:`Called after a column label is changed via the inline rename.`},onColumnDelete:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(columnId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`columnId`}],return:{name:`void`}}},description:`Called after a column (and all its cards) is deleted via the built-in UI.`},renderCardContent:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(task: KanbanTask) => ReactNode`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  /** Must match a \`KanbanColumn.id\`. */
  status: string;
  description?: string;
  assignee?: string;
  /** Overrides the column's default card color for this individual card. Any CSS color value. */
  color?: string;
  dueDate?: Date;
  /** Optional priority level — shown as a colored dot next to the card title when \`showPriority\` is true. */
  priority?: KanbanTaskPriority;
  /** Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog. */
  subtasks?: KanbanSubtask[];
  /** Your own data. The board never reads it and hands it back in every callback. */
  data?: unknown;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`string`,required:!0},description:"Must match a `KanbanColumn.id`."},{key:`description`,value:{name:`string`,required:!1}},{key:`assignee`,value:{name:`string`,required:!1}},{key:`color`,value:{name:`string`,required:!1},description:`Overrides the column's default card color for this individual card. Any CSS color value.`},{key:`dueDate`,value:{name:`Date`,required:!1}},{key:`priority`,value:{name:`union`,raw:`"low" | "medium" | "high" | "critical"`,elements:[{name:`literal`,value:`"low"`},{name:`literal`,value:`"medium"`},{name:`literal`,value:`"high"`},{name:`literal`,value:`"critical"`}],required:!1},description:"Optional priority level — shown as a colored dot next to the card title when `showPriority` is true."},{key:`subtasks`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  done: boolean;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`done`,value:{name:`boolean`,required:!0}}]}}],raw:`KanbanSubtask[]`,required:!1},description:`Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog.`},{key:`data`,value:{name:`unknown`,required:!1},description:`Your own data. The board never reads it and hands it back in every callback.`}]}},name:`task`}],return:{name:`ReactNode`}}},description:"Replaces everything inside a card (title, priority dot, chips, subtask bar) with your own content.\nThe card itself keeps its frame, `task.color`, drag & drop and the click behaviour.\nAlso used for the card under the pointer while dragging.\n`title` is still required: it names the card for screen readers and is used by the filter."},enableDragAndDrop:{required:!1,tsType:{name:`boolean`},description:"When `false`, cards cannot be moved — neither by pointer nor by keyboard (default: `true`).\nCards stay clickable. For a fully read-only board also set `enableBuiltinDialogs={false}`.",defaultValue:{value:`true`,computed:!1}},enableReordering:{required:!1,tsType:{name:`boolean`},description:"When `false`, cards move between columns only and always keep the order of `tasks` (default: `true`).\nUse it when the order has a meaning of its own, e.g. sorted by due date.",defaultValue:{value:`true`,computed:!1}},renderCardActions:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(task: KanbanTask) => ReactNode`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  /** Must match a \`KanbanColumn.id\`. */
  status: string;
  description?: string;
  assignee?: string;
  /** Overrides the column's default card color for this individual card. Any CSS color value. */
  color?: string;
  dueDate?: Date;
  /** Optional priority level — shown as a colored dot next to the card title when \`showPriority\` is true. */
  priority?: KanbanTaskPriority;
  /** Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog. */
  subtasks?: KanbanSubtask[];
  /** Your own data. The board never reads it and hands it back in every callback. */
  data?: unknown;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`string`,required:!0},description:"Must match a `KanbanColumn.id`."},{key:`description`,value:{name:`string`,required:!1}},{key:`assignee`,value:{name:`string`,required:!1}},{key:`color`,value:{name:`string`,required:!1},description:`Overrides the column's default card color for this individual card. Any CSS color value.`},{key:`dueDate`,value:{name:`Date`,required:!1}},{key:`priority`,value:{name:`union`,raw:`"low" | "medium" | "high" | "critical"`,elements:[{name:`literal`,value:`"low"`},{name:`literal`,value:`"medium"`},{name:`literal`,value:`"high"`},{name:`literal`,value:`"critical"`}],required:!1},description:"Optional priority level — shown as a colored dot next to the card title when `showPriority` is true."},{key:`subtasks`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  done: boolean;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`done`,value:{name:`boolean`,required:!0}}]}}],raw:`KanbanSubtask[]`,required:!1},description:`Optional checklist items — shown as a progress bar on the card and a checklist in the edit dialog.`},{key:`data`,value:{name:`unknown`,required:!1},description:`Your own data. The board never reads it and hands it back in every callback.`}]}},name:`task`}],return:{name:`ReactNode`}}},description:`Extra controls in the top right corner of a card, e.g. a menu button.
They are placed next to the card's own button, not inside it, so both stay reachable by keyboard and
screen reader. Clicking them neither opens nor drags the card. Leave room for them in \`renderCardContent\`.`},showColumnHeaders:{required:!1,tsType:{name:`boolean`},description:"When `false`, the column headers (title, count, rename / delete) are hidden (default: `true`).\nUseful for several boards below each other that share one header row.\n`column.label` still names the column for screen readers.",defaultValue:{value:`true`,computed:!1}},columnMinWidth:{required:!1,tsType:{name:`union`,raw:`number | string`,elements:[{name:`number`},{name:`string`}]},description:"Smallest width of a column. Number = pixels, or any CSS length. Default: `240`.",defaultValue:{value:`240`,computed:!1}},columnMaxWidth:{required:!1,tsType:{name:`union`,raw:`number | string`,elements:[{name:`number`},{name:`string`}]},description:'Largest width of a column. Use `"none"` to let columns fill the board. Default: `320`.',defaultValue:{value:`320`,computed:!1}},width:{required:!1,tsType:{name:`union`,raw:`number | string`,elements:[{name:`number`},{name:`string`}]},description:`Width of the board. Default: "100%".`,defaultValue:{value:`"100%"`,computed:!1}},height:{required:!1,tsType:{name:`union`,raw:`number | string`,elements:[{name:`number`},{name:`string`}]},description:`Height of the board. Default: "100%".`,defaultValue:{value:`"100%"`,computed:!1}},translation:{required:!1,tsType:{name:`Partial`,elements:[{name:`signature`,type:`object`,raw:`{
  addCardLabel: string;
  dialogAddTitle: string;
  dialogEditTitle: string;
  dialogDeleteTitle: string;
  dialogSave: string;
  dialogCancel: string;
  dialogDelete: string;
  /** "{title}" is replaced with the card title. */
  dialogDeleteConfirm: string;
  dialogFieldTitle: string;
  dialogFieldDescription: string;
  dialogFieldAssignee: string;
  dialogFieldDueDate: string;
  dialogFieldStatus: string;
  noCardsLabel: string;
  /** Placeholder text for the built-in search field (\`showSearchField={true}\`). */
  searchFieldPlaceholder: string;
  /** Section label for the subtask checklist in the edit/add dialog. */
  dialogFieldSubtasks: string;
  /** Placeholder for the "add subtask" input in the dialog. */
  dialogSubtaskAdd: string;
  /** Tooltip for the "+" button on the card's subtask progress bar. */
  cardSubtaskAdd: string;
  /** Button label for the "Add column" ghost button (\`enableColumnManagement\`). */
  columnAddLabel: string;
  /** Placeholder inside the add-column dialog text field. */
  columnAddPlaceholder: string;
  /** Confirmation dialog title when deleting a column. "{label}" → column name. */
  columnDeleteConfirm: string;
  /** Warning line shown when the column being deleted still has cards. "{count}" → number of cards. */
  columnDeleteCardsWarning: string;
  /** Tooltip on the rename icon in the column header. */
  columnRenameTooltip: string;
  /** Tooltip on the delete icon in the column header. */
  columnDeleteTooltip: string;
  /** Screen readers: number of cards in a column. "{count}" → visible cards. */
  columnCountLabel: string;
  /** Screen readers: what a card is, read after its name. */
  cardRoleDescription: string;
  /** Screen readers: how to move a card, read when a card gets focus. */
  dragInstructions: string;
  /** Screen readers: a card was picked up. "{title}" and "{column}" are replaced, also in the three below. */
  dragPickedUp: string;
  dragMovedOver: string;
  dragDropped: string;
  dragCancelled: string;
}`,signature:{properties:[{key:`addCardLabel`,value:{name:`string`,required:!0}},{key:`dialogAddTitle`,value:{name:`string`,required:!0}},{key:`dialogEditTitle`,value:{name:`string`,required:!0}},{key:`dialogDeleteTitle`,value:{name:`string`,required:!0}},{key:`dialogSave`,value:{name:`string`,required:!0}},{key:`dialogCancel`,value:{name:`string`,required:!0}},{key:`dialogDelete`,value:{name:`string`,required:!0}},{key:`dialogDeleteConfirm`,value:{name:`string`,required:!0},description:`"{title}" is replaced with the card title.`},{key:`dialogFieldTitle`,value:{name:`string`,required:!0}},{key:`dialogFieldDescription`,value:{name:`string`,required:!0}},{key:`dialogFieldAssignee`,value:{name:`string`,required:!0}},{key:`dialogFieldDueDate`,value:{name:`string`,required:!0}},{key:`dialogFieldStatus`,value:{name:`string`,required:!0}},{key:`noCardsLabel`,value:{name:`string`,required:!0}},{key:`searchFieldPlaceholder`,value:{name:`string`,required:!0},description:"Placeholder text for the built-in search field (`showSearchField={true}`)."},{key:`dialogFieldSubtasks`,value:{name:`string`,required:!0},description:`Section label for the subtask checklist in the edit/add dialog.`},{key:`dialogSubtaskAdd`,value:{name:`string`,required:!0},description:`Placeholder for the "add subtask" input in the dialog.`},{key:`cardSubtaskAdd`,value:{name:`string`,required:!0},description:`Tooltip for the "+" button on the card's subtask progress bar.`},{key:`columnAddLabel`,value:{name:`string`,required:!0},description:'Button label for the "Add column" ghost button (`enableColumnManagement`).'},{key:`columnAddPlaceholder`,value:{name:`string`,required:!0},description:`Placeholder inside the add-column dialog text field.`},{key:`columnDeleteConfirm`,value:{name:`string`,required:!0},description:`Confirmation dialog title when deleting a column. "{label}" → column name.`},{key:`columnDeleteCardsWarning`,value:{name:`string`,required:!0},description:`Warning line shown when the column being deleted still has cards. "{count}" → number of cards.`},{key:`columnRenameTooltip`,value:{name:`string`,required:!0},description:`Tooltip on the rename icon in the column header.`},{key:`columnDeleteTooltip`,value:{name:`string`,required:!0},description:`Tooltip on the delete icon in the column header.`},{key:`columnCountLabel`,value:{name:`string`,required:!0},description:`Screen readers: number of cards in a column. "{count}" → visible cards.`},{key:`cardRoleDescription`,value:{name:`string`,required:!0},description:`Screen readers: what a card is, read after its name.`},{key:`dragInstructions`,value:{name:`string`,required:!0},description:`Screen readers: how to move a card, read when a card gets focus.`},{key:`dragPickedUp`,value:{name:`string`,required:!0},description:`Screen readers: a card was picked up. "{title}" and "{column}" are replaced, also in the three below.`},{key:`dragMovedOver`,value:{name:`string`,required:!0}},{key:`dragDropped`,value:{name:`string`,required:!0}},{key:`dragCancelled`,value:{name:`string`,required:!0}}]}}],raw:`Partial<KanbanBoardTranslation>`},description:`Override any label or message — unset keys fall back to English defaults.`}}}}));function vi(e){let[t,n]=(0,Ci.useState)(Ei);function r(t){n(t),e.onTasksChange?.(t)}return(0,$.jsxs)(l,{sx:{display:`flex`,flexDirection:`column`,height:`100vh`},children:[(0,$.jsx)(mi,{...e,tasks:t,onTasksChange:r}),(0,$.jsxs)(h,{variant:`caption`,color:`text.secondary`,sx:{px:2,py:.5},children:[t.length,` cards total · drag between columns to reorder`]})]})}function yi(e){let[t,n]=(0,Ci.useState)(Li);return(0,$.jsx)(mi,{...e,tasks:t,onTasksChange:t=>{n(t),e.onTasksChange?.(t)},onTaskCreated:t=>e.onTaskCreated?.(t),onTaskUpdated:t=>e.onTaskUpdated?.(t),onTaskDeleted:t=>e.onTaskDeleted?.(t),onTaskMoved:(t,n,r)=>e.onTaskMoved?.(t,n,r)})}function bi(e){let[t,n]=(0,Ci.useState)(Ti),[r,i]=(0,Ci.useState)(Ei);return(0,$.jsx)(mi,{...e,columns:t,tasks:r,onColumnsChange:t=>{n(t),e.onColumnsChange?.(t)},onColumnAdd:t=>e.onColumnAdd?.(t),onColumnUpdate:t=>e.onColumnUpdate?.(t),onColumnDelete:t=>e.onColumnDelete?.(t),onTasksChange:t=>{i(t),e.onTasksChange?.(t)},onTaskCreated:t=>e.onTaskCreated?.(t),onTaskUpdated:t=>e.onTaskUpdated?.(t),onTaskDeleted:t=>e.onTaskDeleted?.(t),onTaskMoved:(t,n,r)=>e.onTaskMoved?.(t,n,r)})}function xi(e){let[t,n]=(0,Ci.useState)(Ei),[r,i]=(0,Ci.useState)(``);return(0,$.jsxs)(l,{sx:{display:`flex`,flexDirection:`column`,height:`100vh`,gap:0},children:[(0,$.jsx)(l,{sx:{px:2,pt:2,pb:1},children:(0,$.jsx)(S,{size:`small`,placeholder:`Search by title or assignee…`,value:r,onChange:e=>i(e.target.value),sx:{width:280},slotProps:{input:{startAdornment:(0,$.jsx)(te,{position:`start`,children:(0,$.jsx)(N,{fontSize:`small`,sx:{color:`text.disabled`}})})}}})}),(0,$.jsx)(mi,{...e,tasks:t,filterText:r,height:`calc(100vh - 72px)`,onTasksChange:t=>{n(t),e.onTasksChange?.(t)}})]})}function Si({task:e}){return(0,$.jsxs)(l,{sx:{display:`grid`,gap:1},children:[(0,$.jsx)(h,{variant:`body2`,sx:{fontWeight:700},children:e.title}),(0,$.jsx)(h,{variant:`body2`,color:`text.secondary`,children:e.description??`No description yet.`}),(0,$.jsxs)(l,{sx:{display:`flex`,alignItems:`center`,gap:1},children:[(0,$.jsx)(O,{sx:{width:24,height:24,fontSize:12},children:e.assignee?.[0]??`?`}),(0,$.jsx)(h,{variant:`caption`,children:e.assignee??`Unassigned`})]})]})}var Ci,$,wi,Ti,Ei,Di,Oi,ki,Ai,ji,Mi,Ni,Pi,Fi,Ii,Li,Ri,zi,Bi,Vi,Hi,Ui,Wi,Gi,Ki;e((()=>{Ci=t(m(),1),E(),M(),_i(),$=y(),{fn:wi}=__STORYBOOK_MODULE_TEST__,Ti=[{id:`todo`,label:`To Do`,color:`#9e9e9e`},{id:`in-progress`,label:`In Progress`,color:`#2196f3`},{id:`review`,label:`In Review`,color:`#ff9800`},{id:`done`,label:`Done`,color:`#4caf50`}],Ei=[{id:`1`,title:`Set up project structure`,status:`done`,assignee:`Alice`,dueDate:new Date(`2026-07-01`)},{id:`2`,title:`Design component API`,status:`done`,assignee:`Bob`},{id:`3`,title:`Implement drag and drop`,status:`in-progress`,assignee:`Alice`,dueDate:new Date(`2026-07-20`)},{id:`4`,title:`Write unit tests`,status:`in-progress`,assignee:`Charlie`},{id:`5`,title:`Add Storybook stories`,status:`review`,assignee:`Bob`,dueDate:new Date(`2026-07-22`)},{id:`6`,title:`Write user documentation`,status:`todo`,assignee:`Alice`,dueDate:new Date(`2026-07-25`)},{id:`7`,title:`Accessibility audit`,status:`todo`},{id:`8`,title:`Performance profiling`,status:`todo`,assignee:`Charlie`},{id:`9`,title:`Publish npm release`,status:`todo`,dueDate:new Date(`2026-07-31`)}],Di={title:`Components/KanbanBoard`,component:mi,args:{columns:Ti,tasks:Ei,enableBuiltinDialogs:!0,filterText:``,showSearchField:!1,showPriority:!0,showAssignee:!0,showDueDate:!0,showDueDateWarning:!0,showSubtasks:!0,chipVariant:`outlined`,width:`100%`,height:500,onTasksChange:wi(),onTaskCreated:wi(),onTaskUpdated:wi(),onTaskDeleted:wi(),onTaskMoved:wi(),onCardClick:wi(),enableDragAndDrop:!0,showColumnHeaders:!0,columnMinWidth:240,columnMaxWidth:320,enableColumnManagement:!1,onColumnsChange:wi(),onColumnAdd:wi(),onColumnUpdate:wi(),onColumnDelete:wi()},argTypes:{chipVariant:{control:`radio`,options:[`outlined`,`filled`]},enableBuiltinDialogs:{control:`boolean`},enableColumnManagement:{control:`boolean`},filterText:{control:`text`},showSearchField:{control:`boolean`},height:{control:`number`},showAssignee:{control:`boolean`},showDueDate:{control:`boolean`},showDueDateWarning:{control:`boolean`},showPriority:{control:`boolean`},showSubtasks:{control:`boolean`},width:{control:`text`},enableDragAndDrop:{control:`boolean`},showColumnHeaders:{control:`boolean`},columnMinWidth:{control:`number`},columnMaxWidth:{control:`text`},renderCardContent:{control:!1},columns:{control:!1},tasks:{control:!1},translation:{control:!1},onCardClick:{control:!1},onTaskCreated:{control:!1},onTaskDeleted:{control:!1},onTaskMoved:{control:!1},onTasksChange:{control:!1},onTaskUpdated:{control:!1},onColumnsChange:{control:!1},onColumnAdd:{control:!1},onColumnUpdate:{control:!1},onColumnDelete:{control:!1}},parameters:{controls:{sort:`alpha`},layout:`fullscreen`}},Oi={name:`Default`},ki={name:`Controlled (drag + CRUD live)`,render:e=>(0,$.jsx)(vi,{...e}),args:{height:`calc(100vh - 32px)`}},Ai={name:`With WIP limits`,args:{columns:[{id:`todo`,label:`Backlog`,color:`#9e9e9e`,wipLimit:10},{id:`in-progress`,label:`In Progress`,color:`#2196f3`,wipLimit:3},{id:`review`,label:`Review`,color:`#ff9800`,wipLimit:2},{id:`done`,label:`Done`,color:`#4caf50`}]}},ji={name:`Cards — no meta (no assignee / no due date)`,args:{showAssignee:!1,showDueDate:!1}},Mi={name:`Cards — individual colors`,args:{tasks:[{id:`a`,title:`High priority bug`,status:`todo`,color:`#f44336`,assignee:`Alice`},{id:`b`,title:`Feature request`,status:`todo`,color:`#2196f3`},{id:`c`,title:`Tech debt cleanup`,status:`in-progress`,color:`#ff9800`,assignee:`Bob`},{id:`d`,title:`Documentation update`,status:`in-progress`},{id:`e`,title:`Security patch`,status:`review`,color:`#9c27b0`},{id:`f`,title:`Released!`,status:`done`,color:`#4caf50`,assignee:`Alice`}]}},Ni={name:`Empty columns`,args:{tasks:[]}},Pi={name:`Single column — backlog`,args:{columns:[{id:`backlog`,label:`Backlog`,color:`#607d8b`}],tasks:Ei.map(e=>({...e,status:`backlog`}))}},Fi={name:`Priority indicators`,args:{columns:[{id:`todo`,label:`To Do`,color:`#9e9e9e`},{id:`in-progress`,label:`In Progress`,color:`#2196f3`},{id:`done`,label:`Done`,color:`#4caf50`}],tasks:[{id:`p1`,title:`Critical — fix prod outage`,status:`todo`,priority:`critical`,assignee:`Alice`},{id:`p2`,title:`High — security patch`,status:`todo`,priority:`high`,assignee:`Bob`},{id:`p3`,title:`Medium — improve performance`,status:`in-progress`,priority:`medium`,assignee:`Alice`},{id:`p4`,title:`Low — update dependencies`,status:`in-progress`,priority:`low`},{id:`p5`,title:`No priority set`,status:`todo`},{id:`p6`,title:`Done — was critical`,status:`done`,priority:`critical`,assignee:`Bob`}],showPriority:!0}},Ii={name:`Overdue due-date warning`,args:{columns:[{id:`todo`,label:`To Do`,color:`#9e9e9e`},{id:`in-progress`,label:`In Progress`,color:`#2196f3`},{id:`done`,label:`Done`,color:`#4caf50`}],tasks:[{id:`a`,title:`Overdue — 2 weeks ago`,status:`todo`,assignee:`Alice`,dueDate:new Date(Date.now()-14*864e5)},{id:`b`,title:`Overdue — yesterday`,status:`in-progress`,assignee:`Bob`,dueDate:new Date(Date.now()-864e5)},{id:`c`,title:`Due tomorrow (on time)`,status:`todo`,assignee:`Charlie`,dueDate:new Date(Date.now()+864e5)},{id:`d`,title:`Due in 7 days`,status:`in-progress`,dueDate:new Date(Date.now()+7*864e5)},{id:`e`,title:`No due date`,status:`todo`},{id:`f`,title:`Completed on time`,status:`done`,assignee:`Alice`,dueDate:new Date(Date.now()+3*864e5)}],showDueDateWarning:!0}},Li=[{id:`s1`,title:`Set up project`,status:`done`,assignee:`Alice`,subtasks:[{id:`sub1`,title:`Create repo`,done:!0},{id:`sub2`,title:`Install dependencies`,done:!0},{id:`sub3`,title:`Configure CI`,done:!0}]},{id:`s2`,title:`Design component API`,status:`in-progress`,assignee:`Bob`,subtasks:[{id:`sub4`,title:`Define TypeScript types`,done:!0},{id:`sub5`,title:`Write unit tests`,done:!1},{id:`sub6`,title:`Document all props`,done:!1}]},{id:`s3`,title:`Implement drag and drop`,status:`in-progress`,subtasks:[{id:`sub7`,title:`Core DnD logic`,done:!0},{id:`sub8`,title:`UI interactions`,done:!1}]},{id:`s4`,title:`Write documentation`,status:`todo`,assignee:`Alice`,subtasks:[{id:`sub9`,title:`User manual`,done:!1},{id:`sub10`,title:`Storybook stories`,done:!1},{id:`sub11`,title:`README`,done:!1},{id:`sub12`,title:`Changelog`,done:!1}]},{id:`s5`,title:`Publish npm release`,status:`todo`,subtasks:[{id:`sub13`,title:`Version bump`,done:!1},{id:`sub14`,title:`Tag git release`,done:!1}]},{id:`s6`,title:`Regular card — no subtasks`,status:`review`,assignee:`Bob`}],Ri={name:`Subtasks — progress bar on cards (live)`,render:e=>(0,$.jsx)(yi,{...e})},zi={name:`Column management — add / rename / delete (live)`,render:e=>(0,$.jsx)(bi,{...e}),args:{enableColumnManagement:!0,height:560}},Bi={name:`Filter / Suche — built-in field (showSearchField)`,args:{showSearchField:!0,height:520}},Vi={name:`Filter / Suche — external field (filterText)`,render:e=>(0,$.jsx)(xi,{...e})},Hi={name:`Custom cards (renderCardContent)`,args:{renderCardContent:e=>(0,$.jsx)(Si,{task:e}),tasks:Ei.map(e=>({...e,description:`What needs to be done for “${e.title}”, in one or two sentences.`}))}},Ui={name:`Read-only (enableDragAndDrop={false})`,args:{enableDragAndDrop:!1,enableBuiltinDialogs:!1}},Wi={name:`Boards per phase, one header row (showColumnHeaders={false})`,args:{enableBuiltinDialogs:!1,height:300},render:e=>(0,$.jsxs)(l,{children:[(0,$.jsx)(l,{sx:{display:`flex`,gap:2,px:2},children:e.columns.map(({id:e,label:t})=>(0,$.jsx)(h,{variant:`subtitle2`,sx:{flex:1},children:t},e))}),[`Planning`,`Construction`].map((t,n)=>(0,$.jsxs)(l,{children:[(0,$.jsx)(h,{variant:`h6`,sx:{px:2,pt:1},children:t}),(0,$.jsx)(mi,{...e,tasks:e.tasks.filter((e,t)=>t%2===n),showColumnHeaders:!1,columnMinWidth:160,columnMaxWidth:`none`})]},t))]})},Gi={name:`German labels`,args:{enableColumnManagement:!0,translation:{addCardLabel:`Karte hinzufügen`,dialogAddTitle:`Karte hinzufügen`,dialogEditTitle:`Karte bearbeiten`,dialogDeleteTitle:`Karte löschen`,dialogSave:`Speichern`,dialogCancel:`Abbrechen`,dialogDelete:`Löschen`,dialogDeleteConfirm:`"{title}" wirklich löschen?`,dialogFieldTitle:`Titel`,dialogFieldDescription:`Beschreibung`,dialogFieldAssignee:`Zuständig`,dialogFieldDueDate:`Fälligkeitsdatum`,dialogFieldStatus:`Status`,noCardsLabel:`Keine Karten`,searchFieldPlaceholder:`Nach Titel oder Zuständigem suchen…`,dialogFieldSubtasks:`Teilaufgaben`,dialogSubtaskAdd:`Teilaufgabe hinzufügen`,cardSubtaskAdd:`Teilaufgabe hinzufügen`,columnAddLabel:`Spalte hinzufügen`,columnAddPlaceholder:`Spaltenname`,columnDeleteConfirm:`Spalte "{label}" löschen?`,columnDeleteCardsWarning:`{count} Karte(n) in dieser Spalte werden ebenfalls gelöscht.`,columnRenameTooltip:`Umbenennen`,columnDeleteTooltip:`Spalte löschen`},columns:[{id:`todo`,label:`Zu erledigen`,color:`#9e9e9e`},{id:`in-progress`,label:`In Arbeit`,color:`#2196f3`},{id:`review`,label:`In Prüfung`,color:`#ff9800`},{id:`done`,label:`Erledigt`,color:`#4caf50`}]}},Oi.parameters={...Oi.parameters,docs:{...Oi.parameters?.docs,source:{originalSource:`{
  name: "Default"
}`,...Oi.parameters?.docs?.source}}},ki.parameters={...ki.parameters,docs:{...ki.parameters?.docs,source:{originalSource:`{
  name: "Controlled (drag + CRUD live)",
  render: args => <ControlledStory {...args} />,
  args: {
    height: "calc(100vh - 32px)"
  }
}`,...ki.parameters?.docs?.source}}},Ai.parameters={...Ai.parameters,docs:{...Ai.parameters?.docs,source:{originalSource:`{
  name: "With WIP limits",
  args: {
    columns: [{
      id: "todo",
      label: "Backlog",
      color: "#9e9e9e",
      wipLimit: 10
    }, {
      id: "in-progress",
      label: "In Progress",
      color: "#2196f3",
      wipLimit: 3
    }, {
      id: "review",
      label: "Review",
      color: "#ff9800",
      wipLimit: 2
    }, {
      id: "done",
      label: "Done",
      color: "#4caf50"
    }]
  }
}`,...Ai.parameters?.docs?.source}}},ji.parameters={...ji.parameters,docs:{...ji.parameters?.docs,source:{originalSource:`{
  name: "Cards — no meta (no assignee / no due date)",
  args: {
    showAssignee: false,
    showDueDate: false
  }
}`,...ji.parameters?.docs?.source}}},Mi.parameters={...Mi.parameters,docs:{...Mi.parameters?.docs,source:{originalSource:`{
  name: "Cards — individual colors",
  args: {
    tasks: [{
      id: "a",
      title: "High priority bug",
      status: "todo",
      color: "#f44336",
      assignee: "Alice"
    }, {
      id: "b",
      title: "Feature request",
      status: "todo",
      color: "#2196f3"
    }, {
      id: "c",
      title: "Tech debt cleanup",
      status: "in-progress",
      color: "#ff9800",
      assignee: "Bob"
    }, {
      id: "d",
      title: "Documentation update",
      status: "in-progress"
    }, {
      id: "e",
      title: "Security patch",
      status: "review",
      color: "#9c27b0"
    }, {
      id: "f",
      title: "Released!",
      status: "done",
      color: "#4caf50",
      assignee: "Alice"
    }]
  }
}`,...Mi.parameters?.docs?.source}}},Ni.parameters={...Ni.parameters,docs:{...Ni.parameters?.docs,source:{originalSource:`{
  name: "Empty columns",
  args: {
    tasks: []
  }
}`,...Ni.parameters?.docs?.source}}},Pi.parameters={...Pi.parameters,docs:{...Pi.parameters?.docs,source:{originalSource:`{
  name: "Single column — backlog",
  args: {
    columns: [{
      id: "backlog",
      label: "Backlog",
      color: "#607d8b"
    }],
    tasks: DEFAULT_TASKS.map(t => ({
      ...t,
      status: "backlog"
    }))
  }
}`,...Pi.parameters?.docs?.source}}},Fi.parameters={...Fi.parameters,docs:{...Fi.parameters?.docs,source:{originalSource:`{
  name: "Priority indicators",
  args: {
    columns: [{
      id: "todo",
      label: "To Do",
      color: "#9e9e9e"
    }, {
      id: "in-progress",
      label: "In Progress",
      color: "#2196f3"
    }, {
      id: "done",
      label: "Done",
      color: "#4caf50"
    }],
    tasks: [{
      id: "p1",
      title: "Critical — fix prod outage",
      status: "todo",
      priority: "critical",
      assignee: "Alice"
    }, {
      id: "p2",
      title: "High — security patch",
      status: "todo",
      priority: "high",
      assignee: "Bob"
    }, {
      id: "p3",
      title: "Medium — improve performance",
      status: "in-progress",
      priority: "medium",
      assignee: "Alice"
    }, {
      id: "p4",
      title: "Low — update dependencies",
      status: "in-progress",
      priority: "low"
    }, {
      id: "p5",
      title: "No priority set",
      status: "todo"
    }, {
      id: "p6",
      title: "Done — was critical",
      status: "done",
      priority: "critical",
      assignee: "Bob"
    }],
    // Toggle showPriority in Controls panel to compare on/off.
    showPriority: true
  }
}`,...Fi.parameters?.docs?.source}}},Ii.parameters={...Ii.parameters,docs:{...Ii.parameters?.docs,source:{originalSource:`{
  name: "Overdue due-date warning",
  args: {
    columns: [{
      id: "todo",
      label: "To Do",
      color: "#9e9e9e"
    }, {
      id: "in-progress",
      label: "In Progress",
      color: "#2196f3"
    }, {
      id: "done",
      label: "Done",
      color: "#4caf50"
    }],
    tasks: [{
      id: "a",
      title: "Overdue — 2 weeks ago",
      status: "todo",
      assignee: "Alice",
      dueDate: new Date(Date.now() - 14 * 86_400_000)
    }, {
      id: "b",
      title: "Overdue — yesterday",
      status: "in-progress",
      assignee: "Bob",
      dueDate: new Date(Date.now() - 86_400_000)
    }, {
      id: "c",
      title: "Due tomorrow (on time)",
      status: "todo",
      assignee: "Charlie",
      dueDate: new Date(Date.now() + 86_400_000)
    }, {
      id: "d",
      title: "Due in 7 days",
      status: "in-progress",
      dueDate: new Date(Date.now() + 7 * 86_400_000)
    }, {
      id: "e",
      title: "No due date",
      status: "todo"
    }, {
      id: "f",
      title: "Completed on time",
      status: "done",
      assignee: "Alice",
      dueDate: new Date(Date.now() + 3 * 86_400_000)
    }],
    // Toggle showDueDateWarning in Controls panel to compare on/off.
    showDueDateWarning: true
  }
}`,...Ii.parameters?.docs?.source}}},Ri.parameters={...Ri.parameters,docs:{...Ri.parameters?.docs,source:{originalSource:`{
  name: "Subtasks — progress bar on cards (live)",
  render: args => <WithSubtasksStory {...args} />
}`,...Ri.parameters?.docs?.source}}},zi.parameters={...zi.parameters,docs:{...zi.parameters?.docs,source:{originalSource:`{
  name: "Column management — add / rename / delete (live)",
  render: args => <ColumnManagementStory {...args} />,
  args: {
    enableColumnManagement: true,
    height: 560
  }
}`,...zi.parameters?.docs?.source}}},Bi.parameters={...Bi.parameters,docs:{...Bi.parameters?.docs,source:{originalSource:`{
  name: "Filter / Suche — built-in field (showSearchField)",
  args: {
    showSearchField: true,
    height: 520
  }
}`,...Bi.parameters?.docs?.source}}},Vi.parameters={...Vi.parameters,docs:{...Vi.parameters?.docs,source:{originalSource:`{
  name: "Filter / Suche — external field (filterText)",
  render: args => <ExternalFilterStory {...args} />
}`,...Vi.parameters?.docs?.source}}},Hi.parameters={...Hi.parameters,docs:{...Hi.parameters?.docs,source:{originalSource:`{
  name: "Custom cards (renderCardContent)",
  args: {
    renderCardContent: task => <CustomCard task={task} />,
    tasks: DEFAULT_TASKS.map(task => ({
      ...task,
      description: \`What needs to be done for “\${task.title}”, in one or two sentences.\`
    }))
  }
}`,...Hi.parameters?.docs?.source}}},Ui.parameters={...Ui.parameters,docs:{...Ui.parameters?.docs,source:{originalSource:`{
  name: "Read-only (enableDragAndDrop={false})",
  args: {
    enableDragAndDrop: false,
    enableBuiltinDialogs: false
  }
}`,...Ui.parameters?.docs?.source}}},Wi.parameters={...Wi.parameters,docs:{...Wi.parameters?.docs,source:{originalSource:`{
  name: "Boards per phase, one header row (showColumnHeaders={false})",
  args: {
    enableBuiltinDialogs: false,
    height: 300
  },
  render: args => <Box>
      <Box sx={{
      display: "flex",
      gap: 2,
      px: 2
    }}>
        {args.columns.map(({
        id,
        label
      }) => <Typography key={id} variant="subtitle2" sx={{
        flex: 1
      }}>{label}</Typography>)}
      </Box>
      {["Planning", "Construction"].map((phase, index) => <Box key={phase}>
          <Typography variant="h6" sx={{
        px: 2,
        pt: 1
      }}>{phase}</Typography>
          <KanbanBoard {...args} tasks={args.tasks.filter((_, position) => position % 2 === index)} showColumnHeaders={false} columnMinWidth={160} columnMaxWidth="none" />
        </Box>)}
    </Box>
}`,...Wi.parameters?.docs?.source}}},Gi.parameters={...Gi.parameters,docs:{...Gi.parameters?.docs,source:{originalSource:`{
  name: "German labels",
  args: {
    enableColumnManagement: true,
    translation: {
      addCardLabel: "Karte hinzufügen",
      dialogAddTitle: "Karte hinzufügen",
      dialogEditTitle: "Karte bearbeiten",
      dialogDeleteTitle: "Karte löschen",
      dialogSave: "Speichern",
      dialogCancel: "Abbrechen",
      dialogDelete: "Löschen",
      dialogDeleteConfirm: '"{title}" wirklich löschen?',
      dialogFieldTitle: "Titel",
      dialogFieldDescription: "Beschreibung",
      dialogFieldAssignee: "Zuständig",
      dialogFieldDueDate: "Fälligkeitsdatum",
      dialogFieldStatus: "Status",
      noCardsLabel: "Keine Karten",
      searchFieldPlaceholder: "Nach Titel oder Zuständigem suchen…",
      dialogFieldSubtasks: "Teilaufgaben",
      dialogSubtaskAdd: "Teilaufgabe hinzufügen",
      cardSubtaskAdd: "Teilaufgabe hinzufügen",
      columnAddLabel: "Spalte hinzufügen",
      columnAddPlaceholder: "Spaltenname",
      columnDeleteConfirm: 'Spalte "{label}" löschen?',
      columnDeleteCardsWarning: '{count} Karte(n) in dieser Spalte werden ebenfalls gelöscht.',
      columnRenameTooltip: "Umbenennen",
      columnDeleteTooltip: "Spalte löschen"
    },
    columns: [{
      id: "todo",
      label: "Zu erledigen",
      color: "#9e9e9e"
    }, {
      id: "in-progress",
      label: "In Arbeit",
      color: "#2196f3"
    }, {
      id: "review",
      label: "In Prüfung",
      color: "#ff9800"
    }, {
      id: "done",
      label: "Erledigt",
      color: "#4caf50"
    }]
  }
}`,...Gi.parameters?.docs?.source}}},Ki=[`Default`,`Controlled`,`WithWipLimits`,`MinimalCards`,`CardColors`,`EmptyBoard`,`SingleColumn`,`PriorityIndicators`,`OverdueWarning`,`WithSubtasks`,`ColumnManagement`,`FilterSearch`,`FilterSearchExternal`,`CustomCards`,`ReadOnly`,`SharedHeaderRow`,`GermanLabels`]}))();export{Mi as CardColors,zi as ColumnManagement,ki as Controlled,Hi as CustomCards,Oi as Default,Ni as EmptyBoard,Bi as FilterSearch,Vi as FilterSearchExternal,Gi as GermanLabels,ji as MinimalCards,Ii as OverdueWarning,Fi as PriorityIndicators,Ui as ReadOnly,Wi as SharedHeaderRow,Pi as SingleColumn,Ri as WithSubtasks,Ai as WithWipLimits,Ki as __namedExportsOrder,Di as default};