# 站点清单与专属注意事项

站点 URL 与行为以 `scripts/sites/<id>.mjs` 为准，`scripts/sites/index.mjs` 的数组顺序即调用优先级。下表是控件与坑的速查，DOM 改版时以当次诊断为准。

| 站点 | URL | 新会话 | 联网 / 档位 | 抓取与注意 |
| --- | --- | --- | --- | --- |
| Perplexity | `https://www.perplexity.ai/` | 首页即新会话 | 默认联网，无开关 | 来源卡片多，正文回退时按「个来源 / 提出后续问题 / Cookie 政策」截断 |
| ChatGPT | `https://chatgpt.com/` | 侧栏「新聊天」 | 工具菜单里选「网页搜索」 | 工具菜单可能往输入框插入标签，发送前清空编辑器；正文回退抓取 |
| Google AI Studio | `https://aistudio.google.com/prompts/new_chat` | URL 直达（`newChatUrl`） | Grounding with Google Search 默认已开（勿点 Remove X） | Enter 只换行不发送，`sendKey:'Control+Enter'` 提交；Thinking level 走 `clickSequence` 点 Low（mat-select 默认 High）；答案头 `edit more_vert Model HH:MM` 前缀与尾部 `thumb_up / Google AI models may make mistakes` 后面板 UI 已由引擎通用清洗 |
| Gemini | `https://gemini.google.com/app` | URL 直达 | 工具按钮 | 页脚/订阅 UI 可能混入，按尾部标记截断 |
| Grok | `https://grok.com/` | 首页即新会话 | 自动实时检索 | 首访可能有 CF 挑战，真点复选框；若确实遇到挑战则改为串行，已通过后可随批量模板并发 |
| Muse | `https://muse.ai/` | 侧栏「新旁聊」（异步渲染，需等待按钮出现） | 联网能力未确认 | 输入框 `textarea[placeholder="消息"]`；侧栏「搜索」是站内搜索，别当联网开关 |
| Claude | `https://claude.ai/new` | URL 直达 | 搜索网页 | 首次可能有 Cookie 同意菜单；答案含 Sources；英文流式占位 `Claude is responding` / `Searching the web` / `Write a message` 已纳入等待与 UI-only 检测，不会误判为已答 |
| 豆包 | `https://www.doubao.com/chat/` | `[data-testid="create_conversation_button"]`（新对话，Ctrl+Shift+K） | 参考多篇资料 | 不要用 `create_office_task_button`（新工作任务，Ctrl+J）；点击被遮挡时 `focus()` 回退 |
| Qwen | `https://chat.qwen.ai/` | 侧栏「新对话」 | 完成思考并附官方链接 | 尾部「自动生成」UI 需截断 |
| 千问 | `https://www.qianwen.com/`（落地 `…/chat/workbench`） | 侧栏「新对话」（`div[class*="newChatReveal"]`） | 档位按钮「选择模型或档位」默认「极速」；无显式联网开关，靠提示词触发检索 | 任务台式 composer（按钮是「发送任务」、无 placeholder 的 contenteditable）；是 `qwen`（chat.qwen.ai）的产品版下位替代，排其后；`minCleanChars:300`、`waitMs:240s` |
| DeepSeek | `https://chat.deepseek.com/` | 侧栏「新对话」 | 深度思考 + 联网 | 答案可能带完整思考链，抓取会剥离明确标注的思考段 |
| 阶跃 Studio | `https://studio.stepfun.com/` | 侧栏「新建任务」 | 模型按钮 `button[aria-label="选择模型"]` 默认 `Step 5`（思考强度「中」，可不点）；无显式联网开关 | 任务台式 composer（placeholder「从一个任务开始」，Enter 发送，`sendRetry`）；同家族上位 studio，排在 `stepfun` 之前；`waitMs:240s` |
| 阶跃 AI | `https://www.stepfun.com/chats/new` | URL 直达 | composer「搜索」按钮 | 答案位于末尾输入框提示文本**之前**：`answerFrom=before-first` + `answerStartMarks`；等待可能超时但答案已生成 |
| Z.ai | `https://zchat.z.ai/` | 首页直达 | `GLM-5.3-Flash` + 思考强度「低」 | 「思考强度」是滑块 `[data-slider-root]`，点最左端设低；高峰时段可能限流 |
| 智谱清言 | `https://chatglm.cn/` | 侧栏「新对话」（`button.sidebar-nav__item`） | composer「插件」按钮里的「联网搜索」项（通用工具菜单路径自动命中） | 输入框是 `textarea`（placeholder「和我聊聊天吧～」）；档位按钮 `button.think-mode-button`（`GLM-5.3 快速`）可不点；侧栏「搜索」是站内搜索别当联网开关；是 `zai` 的产品版下位替代，排其后 |
| 腾讯混元 | `https://aistudio.tencent.com/` | 侧栏新建会话 | 每次新会话都要点 `SPAN.online-tool-icon` 联网图标；档位 `No Think` | 不点联网会出现时间幻觉；联网工具会在答案前输出检索计划，按需截取结论 |
| 腾讯元宝 | `https://yuanbao.tencent.com/chat/` | `[class*="yb-new-chat-entry__item"]`（「新建对话」内层项） | 「更多」菜单里的「联网」项（`clickSequence`：先 `button[aria-label*="更多"]` 再点「联网」文本） | 是 `hunyuan`（aistudio）的产品版下位替代，排其后；工具条另有「AI 生图/深度研究/PPT/写作/解题」别误点；输入框是 Quill `contenteditable` |
| MiMo | `https://aistudio.xiaomimimo.com/#/` | 门户里点「新对话」 | 默认联网，无开关 | 落地页可能是**营销门户**（无输入框），`ask()` 会先按 `newChatText`（默认含「新对话」）真实点击入口进入 `#/ultra` 编辑器；若点「立即创建」会弹「温馨提示」同意框，优先走侧栏「新对话」绕开；默认联网，个别档位可能给推断式答案，如实标注 |
| Kimi | `https://kimi.moonshot.cn/` | `?chat_enter_method=new_chat` | 菜单「联网搜索」；思考强度「标准」 | 偶发新会话未跳转（`blocked-no-answer`）或站点限流，重试一轮；抓取已用通用 UI 噪声过滤，`thinkLevel` 可覆盖为「进阶」 |
| MiniMax Code | `https://agent.minimax.cn/` | 侧栏「新建任务」（`button[class*="mavis-sidebar-item"]`） | 模型按钮 `[class*="model-selector-trigger"]` 默认 `M3.1-Flash`（菜单含「调节推理强度」）；无显式联网开关 | 任务台式 composer（tiptap `contenteditable`，Enter 发送，`sendRetry`）；`[data-testid="attach-button"]` 是「添加附件或技能」菜单，不是联网开关；场景芯片（图片生成/视频生成/金融/插件/更多）别误点；新家族排末位；`waitMs:240s` |

## 通用坑

- 站点卡里的按钮名只是常见形态；一律以当次 `page.evaluate` 诊断或 `page.snapshot()` 为准。
- 不要在汇总里声称已开启联网，除非开关点击成功或按钮状态可见变化；默认联网站点标注「默认联网」。
- 联网证据看 `webEvidence`，不要只信 `webAction`；默认联网站点在配置里标 `defaultWeb`。
- 答案抓取先看 `answerQuality`：锚点未命中、脚本噪声、侧栏历史混入时按正文复核，不要整段引用。
- 复杂问题可在 round 脚本里覆盖 `site.thinkLevel` 或替换 `site.clickSequence`，不需要改 skill 文件。
