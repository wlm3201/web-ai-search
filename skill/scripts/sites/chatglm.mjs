export default {
  id: 'chatglm',
  priority: 14,
  name: '智谱清言',
  url: 'https://chatglm.cn/',
  freshClick: true,
  newChatText: ['新对话'],
  freshInSidebar: true,
  minCleanChars: 300,
  clickSequence: [
    { sel: 'button[class*="tool-icon-button--add-menu"]' },
    { sel: 'button[class*="sender-add-menu__row"]:nth-of-type(2)' },
    { sel: 'button[class*="sender-network-menu__row"]:first-of-type' },
  ],
};
