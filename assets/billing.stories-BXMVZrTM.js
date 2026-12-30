import{p as o}from"./poc-story-meta-JrLXzcOP.js";import"./poc-experience-vPYlnb3E.js";import"./iframe-C0Gt1fmq.js";import"./preload-helper-PPVm8Dsz.js";import"./poc-catalogue-DI9zhtSF.js";import"./badge-BUiTzF28.js";import"./index-g0tiylkk.js";import"./cn-B2E0e_yD.js";import"./button-DkOh1jRB.js";import"./index-mNZq2Cbr.js";import"./modal-dialog-DwwNR56W.js";const{expect:i,userEvent:n,within:c}=__STORYBOOK_MODULE_TEST__,w={...o,title:"POC/08 Billing second slice"},e={args:{initialPage:"billing"},play:async({canvasElement:a})=>{const t=c(a);await n.click(t.getByRole("button",{name:"Simulate test invoice event"})),await n.click(t.getByRole("button",{name:"Replay sample event"})),await i(t.getByRole("status")).toHaveTextContent("Duplicate demo webhook ignored")}},S=["StripeSandbox"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    initialPage: 'billing'
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('button', {
      name: 'Simulate test invoice event'
    }));
    await userEvent.click(c.getByRole('button', {
      name: 'Replay sample event'
    }));
    await expect(c.getByRole('status')).toHaveTextContent('Duplicate demo webhook ignored');
  }
}`,...e.parameters?.docs?.source}}};export{e as StripeSandbox,S as __namedExportsOrder,w as default};
