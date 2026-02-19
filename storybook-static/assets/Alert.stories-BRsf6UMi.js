import{j as s}from"./jsx-runtime-CEMuh2-_.js";import{r as o}from"./index-l2PZgWEW.js";import{c as D}from"./index-D1SQP9Z-.js";import{c as u}from"./utils-BQHNewu7.js";const T=D("relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-slate-950",{variants:{intent:{default:"bg-white text-slate-950",destructive:"border-red-500/50 text-red-500 dark:border-red-500 [&>svg]:text-red-500"}},defaultVariants:{intent:"default"}}),l=o.forwardRef(({className:t,intent:e,...r},a)=>s.jsx("div",{ref:a,role:"alert",className:u(T({intent:e}),t),...r}));l.displayName="Alert";const d=o.forwardRef(({className:t,...e},r)=>s.jsx("h5",{ref:r,className:u("mb-1 font-medium leading-none tracking-tight",t),...e}));d.displayName="AlertTitle";const p=o.forwardRef(({className:t,...e},r)=>s.jsx("div",{ref:r,className:u("text-sm [&_p]:leading-relaxed",t),...e}));p.displayName="AlertDescription";l.__docgenInfo={description:"",methods:[],displayName:"Alert"};d.__docgenInfo={description:"",methods:[],displayName:"AlertTitle"};p.__docgenInfo={description:"",methods:[],displayName:"AlertDescription"};/**
 * @license lucide-react v0.574.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=(...t)=>t.filter((e,r,a)=>!!e&&e.trim()!==""&&a.indexOf(e)===r).join(" ").trim();/**
 * @license lucide-react v0.574.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v0.574.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,r,a)=>a?a.toUpperCase():r.toLowerCase());/**
 * @license lucide-react v0.574.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=t=>{const e=I(t);return e.charAt(0).toUpperCase()+e.slice(1)};/**
 * @license lucide-react v0.574.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var R={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.574.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L=t=>{for(const e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1};/**
 * @license lucide-react v0.574.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U=o.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:r=2,absoluteStrokeWidth:a,className:m="",children:n,iconNode:C,...g},b)=>o.createElement("svg",{ref:b,...R,width:e,height:e,stroke:t,strokeWidth:a?Number(r)*24/Number(e):r,className:N("lucide",m),...!n&&!L(g)&&{"aria-hidden":"true"},...g},[...C.map(([_,k])=>o.createElement(_,k)),...Array.isArray(n)?n:[n]]));/**
 * @license lucide-react v0.574.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=(t,e)=>{const r=o.forwardRef(({className:a,...m},n)=>o.createElement(U,{ref:n,iconNode:e,className:N(`lucide-${E(x(t))}`,`lucide-${t}`,a),...m}));return r.displayName=x(t),r};/**
 * @license lucide-react v0.574.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],P=j("circle-alert",$);/**
 * @license lucide-react v0.574.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y=[["path",{d:"M12 19h8",key:"baeox8"}],["path",{d:"m4 17 6-6-6-6",key:"1yngyt"}]],B=j("terminal",Y),Z={title:"UI/Alert",component:l,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{intent:{control:"select",options:["default","destructive"]}}},i={render:()=>s.jsxs(l,{className:"w-[350px]",children:[s.jsx(B,{className:"h-4 w-4"}),s.jsx(d,{children:"Update available"}),s.jsx(p,{children:"You can upgrade your plan in the settings."})]})},c={render:()=>s.jsxs(l,{intent:"destructive",className:"w-[350px]",children:[s.jsx(P,{className:"h-4 w-4"}),s.jsx(d,{children:"Error"}),s.jsx(p,{children:"Your session has expired. Please log in again."})]})};var f,h,A;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => <Alert className="w-[350px]">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Update available</AlertTitle>
            <AlertDescription>
                You can upgrade your plan in the settings.
            </AlertDescription>
        </Alert>
}`,...(A=(h=i.parameters)==null?void 0:h.docs)==null?void 0:A.source}}};var y,v,w;c.parameters={...c.parameters,docs:{...(y=c.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => <Alert intent="destructive" className="w-[350px]">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
                Your session has expired. Please log in again.
            </AlertDescription>
        </Alert>
}`,...(w=(v=c.parameters)==null?void 0:v.docs)==null?void 0:w.source}}};const q=["Default","Destructive"];export{i as Default,c as Destructive,q as __namedExportsOrder,Z as default};
