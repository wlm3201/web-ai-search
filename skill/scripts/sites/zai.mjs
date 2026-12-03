export default {
  id: 'zai',
  name: 'Z.ai',
  url: 'https://zchat.z.ai/',
  newChatUrl: 'https://zchat.z.ai/',
  minCleanChars: 300,
  clickSequence: [
    { sel: 'button.modelSelectorButton' },
    { text: 'GLM-5.3-Flash' },
    { slider: 'low' },
  ],
};
