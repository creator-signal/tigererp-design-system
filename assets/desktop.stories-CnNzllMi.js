import{p as s}from"./poc-story-meta-D6hilY7V.js";import"./poc-experience-CFUSGHBU.js";import"./iframe-DiZwZeaM.js";import"./preload-helper-PPVm8Dsz.js";import"./poc-catalogue-DI9zhtSF.js";import"./badge-B_4KFlyi.js";import"./index-g0tiylkk.js";import"./cn-B2E0e_yD.js";import"./button-DARYJQwY.js";import"./index-DFABitSY.js";import"./modal-dialog-y0IvdKla.js";const{expect:n,userEvent:o,within:i}=__STORYBOOK_MODULE_TEST__,k={...s,title:"POC/07 Desktop and settings"},e={args:{initialPage:"desktop"}},t={args:{initialPage:"settings"},play:async({canvasElement:r})=>{const a=i(r);await o.selectOptions(a.getByLabelText("Source retention"),"archive"),await o.click(a.getByRole("button",{name:"Save demo preferences"})),await n(a.getByRole("status")).toHaveTextContent("browser memory only")}},x=["DesktopServices","WorkspaceSettings"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    initialPage: 'desktop'
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    initialPage: 'settings'
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.selectOptions(c.getByLabelText('Source retention'), 'archive');
    await userEvent.click(c.getByRole('button', {
      name: 'Save demo preferences'
    }));
    await expect(c.getByRole('status')).toHaveTextContent('browser memory only');
  }
}`,...t.parameters?.docs?.source}}};export{e as DesktopServices,t as WorkspaceSettings,x as __namedExportsOrder,k as default};
