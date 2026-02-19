import{j as a}from"./jsx-runtime-CEMuh2-_.js";import{r as n}from"./index-l2PZgWEW.js";import{c as o}from"./utils-BQHNewu7.js";import{B as N}from"./button-IIrOqhrk.js";import"./index-D1SQP9Z-.js";const d=n.forwardRef(({className:e,children:t,...r},x)=>a.jsx("header",{ref:x,className:o("sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md",e),...r,children:a.jsx("div",{className:"container mx-auto flex h-16 items-center justify-between px-4",children:t})}));d.displayName="Navbar";const c=n.forwardRef(({className:e,...t},r)=>a.jsx("div",{ref:r,className:o("flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900",e),...t}));c.displayName="NavbarBrand";const m=n.forwardRef(({className:e,...t},r)=>a.jsx("div",{ref:r,className:o("hidden md:flex items-center gap-6 text-sm font-medium text-slate-600",e),...t}));m.displayName="NavbarContent";const s=n.forwardRef(({className:e,...t},r)=>a.jsx("div",{ref:r,className:o("transition-colors hover:text-slate-900 cursor-pointer",e),...t}));s.displayName="NavbarItem";const l=n.forwardRef(({className:e,...t},r)=>a.jsx("div",{ref:r,className:o("flex items-center gap-4",e),...t}));l.displayName="NavbarActions";d.__docgenInfo={description:"",methods:[],displayName:"Navbar"};c.__docgenInfo={description:"",methods:[],displayName:"NavbarBrand"};m.__docgenInfo={description:"",methods:[],displayName:"NavbarContent"};s.__docgenInfo={description:"",methods:[],displayName:"NavbarItem"};l.__docgenInfo={description:"",methods:[],displayName:"NavbarActions"};const I={title:"UI/Navbar",component:d,parameters:{layout:"fullscreen"},tags:["autodocs"]},i={render:()=>a.jsx("div",{className:"min-h-[200px] bg-slate-50",children:a.jsxs(d,{children:[a.jsxs("div",{className:"flex items-center gap-8",children:[a.jsx(c,{children:"AdOptima AI"}),a.jsxs(m,{children:[a.jsx(s,{children:"Product"}),a.jsx(s,{children:"Solutions"}),a.jsx(s,{children:"Pricing"})]})]}),a.jsxs(l,{children:[a.jsx(N,{intent:"ghost",children:"Log in"}),a.jsx(N,{children:"Book Demo"})]})]})})};var p,v,b;i.parameters={...i.parameters,docs:{...(p=i.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => <div className="min-h-[200px] bg-slate-50">
            <Navbar>
                <div className="flex items-center gap-8">
                    <NavbarBrand>AdOptima AI</NavbarBrand>
                    <NavbarContent>
                        <NavbarItem>Product</NavbarItem>
                        <NavbarItem>Solutions</NavbarItem>
                        <NavbarItem>Pricing</NavbarItem>
                    </NavbarContent>
                </div>
                <NavbarActions>
                    <Button intent="ghost">Log in</Button>
                    <Button>Book Demo</Button>
                </NavbarActions>
            </Navbar>
        </div>
}`,...(b=(v=i.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};const y=["SaaSHeader"];export{i as SaaSHeader,y as __namedExportsOrder,I as default};
