import{j as e}from"./iframe-1EdYOQMm.js";import{P as t,S as r,b as n}from"./feedback-TBoExbEr.js";import{S as i}from"./primitives-DO8yhIXf.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BrTzjJSL.js";import"./index-BhpjUvis.js";import"./index-g0tiylkk.js";import"./cn-B2E0e_yD.js";import"./index-BI3DIvbS.js";import"./index-BH5oioDE.js";const h={title:"DLS/06 Components/Loading/Progress",tags:["autodocs","canonical","component","beta"]},a={name:"Spinner",render:()=>e.jsxs("div",{className:"flex items-center gap-6",children:[e.jsx(n,{size:"small",label:"Loading compact control"}),e.jsx(n,{label:"Loading records"}),e.jsx(n,{size:"large",label:"Loading workspace"})]})},s={name:"Skeleton",render:()=>e.jsxs(i,{children:[e.jsx(r,{width:"quarter"}),e.jsx(r,{width:"half"}),e.jsx(r,{width:"threeQuarter"}),e.jsx(r,{})]})},o={name:"Progress bar",render:()=>e.jsx("div",{className:"max-w-xl",children:e.jsx(t,{label:"Uploading bank statement",value:68})})},b=["SpinnerSizes","SkeletonWidths","ProgressBarDefault"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Spinner',
  render: () => <div className="flex items-center gap-6"><Spinner size="small" label="Loading compact control" /><Spinner label="Loading records" /><Spinner size="large" label="Loading workspace" /></div>
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Skeleton',
  render: () => <Stack><Skeleton width="quarter" /><Skeleton width="half" /><Skeleton width="threeQuarter" /><Skeleton /></Stack>
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Progress bar',
  render: () => <div className="max-w-xl"><ProgressBar label="Uploading bank statement" value={68} /></div>
}`,...o.parameters?.docs?.source}}};export{o as ProgressBarDefault,s as SkeletonWidths,a as SpinnerSizes,b as __namedExportsOrder,h as default};
