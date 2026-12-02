export default {
  id: 'yuanbao',
  priority: 16,
  name: '腾讯元宝',
  url: 'https://yuanbao.tencent.com/chat/',
  freshSel: '[class*="yb-new-chat-entry__item"]',
  minCleanChars: 300,
  clickSequence: [
    { sel: 'button[aria-label="添加"]' },
    { sel: 'div[class*="min-w-[164px]"] > button[role="menuitem"]:first-of-type' },
  ],
};
