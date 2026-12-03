export default {
  id: 'gemini-studio',
  name: 'Google AI Studio',
  url: 'https://aistudio.google.com/prompts/new_chat',
  newChatUrl: 'https://aistudio.google.com/prompts/new_chat',
  defaultWeb: true,
  sendKey: 'Control+Enter',
  clickSequence: [
    { sel: 'ms-thinking-level-setting .mat-mdc-select-min-line' },
    { sel: '.mat-mdc-select-panel mat-option:first-of-type' },
  ],
  minCleanChars: 200,
  stableMs: 6000,
  waitMs: 240000,
};
