import{j as e}from"./jsx-runtime-CEMuh2-_.js";import{r as d}from"./index-l2PZgWEW.js";import{c as t}from"./utils-BQHNewu7.js";import{B as x}from"./button-IIrOqhrk.js";import{I as f}from"./input-CeVqdsCc.js";import"./index-D1SQP9Z-.js";const n=d.forwardRef(({className:r,...a},s)=>e.jsx("div",{ref:s,className:t("rounded-xl border border-slate-200 bg-white text-slate-950 shadow-sm",r),...a}));n.displayName="Card";const c=d.forwardRef(({className:r,...a},s)=>e.jsx("div",{ref:s,className:t("flex flex-col space-y-1.5 p-6",r),...a}));c.displayName="CardHeader";const l=d.forwardRef(({className:r,...a},s)=>e.jsx("h3",{ref:s,className:t("font-semibold leading-none tracking-tight",r),...a}));l.displayName="CardTitle";const p=d.forwardRef(({className:r,...a},s)=>e.jsx("p",{ref:s,className:t("text-sm text-slate-500",r),...a}));p.displayName="CardDescription";const m=d.forwardRef(({className:r,...a},s)=>e.jsx("div",{ref:s,className:t("p-6 pt-0",r),...a}));m.displayName="CardContent";const C=d.forwardRef(({className:r,...a},s)=>e.jsx("div",{ref:s,className:t("flex items-center p-6 pt-0",r),...a}));C.displayName="CardFooter";n.__docgenInfo={description:"",methods:[],displayName:"Card"};c.__docgenInfo={description:"",methods:[],displayName:"CardHeader"};C.__docgenInfo={description:"",methods:[],displayName:"CardFooter"};l.__docgenInfo={description:"",methods:[],displayName:"CardTitle"};p.__docgenInfo={description:"",methods:[],displayName:"CardDescription"};m.__docgenInfo={description:"",methods:[],displayName:"CardContent"};const T={title:"UI/Card",component:n,parameters:{layout:"centered"},tags:["autodocs"]},o={render:()=>e.jsxs(n,{className:"w-[350px]",children:[e.jsxs(c,{children:[e.jsx(l,{children:"Card Title"}),e.jsx(p,{children:"Card Description"})]}),e.jsx(m,{children:e.jsx("p",{children:"Card Content"})}),e.jsx(C,{children:e.jsx("p",{children:"Card Footer"})})]})},i={render:()=>e.jsxs(n,{className:"w-[350px]",children:[e.jsxs(c,{children:[e.jsx(l,{children:"Login"}),e.jsx(p,{children:"Enter your credentials to access your account."})]}),e.jsx(m,{children:e.jsxs("div",{className:"grid w-full items-center gap-4",children:[e.jsx("div",{className:"flex flex-col space-y-1.5",children:e.jsx(f,{id:"email",placeholder:"Email"})}),e.jsx("div",{className:"flex flex-col space-y-1.5",children:e.jsx(f,{id:"password",type:"password",placeholder:"Password"})})]})}),e.jsxs(C,{className:"flex justify-between",children:[e.jsx(x,{intent:"ghost",children:"Cancel"}),e.jsx(x,{children:"Submit"})]})]})};var h,u,j;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => <Card className="w-[350px]">
            <CardHeader>
                <CardTitle>Card Title</CardTitle>
                <CardDescription>Card Description</CardDescription>
            </CardHeader>
            <CardContent>
                <p>Card Content</p>
            </CardContent>
            <CardFooter>
                <p>Card Footer</p>
            </CardFooter>
        </Card>
}`,...(j=(u=o.parameters)==null?void 0:u.docs)==null?void 0:j.source}}};var N,y,g;i.parameters={...i.parameters,docs:{...(N=i.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => <Card className="w-[350px]">
            <CardHeader>
                <CardTitle>Login</CardTitle>
                <CardDescription>Enter your credentials to access your account.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid w-full items-center gap-4">
                    <div className="flex flex-col space-y-1.5">
                        <Input id="email" placeholder="Email" />
                    </div>
                    <div className="flex flex-col space-y-1.5">
                        <Input id="password" type="password" placeholder="Password" />
                    </div>
                </div>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button intent="ghost">Cancel</Button>
                <Button>Submit</Button>
            </CardFooter>
        </Card>
}`,...(g=(y=i.parameters)==null?void 0:y.docs)==null?void 0:g.source}}};const b=["Default","LoginCard"];export{o as Default,i as LoginCard,b as __namedExportsOrder,T as default};
