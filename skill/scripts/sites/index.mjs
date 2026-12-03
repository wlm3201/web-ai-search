// Site registry. Call priority lives in ./priority.mjs — one ordered id list is
// the single source of truth. One config file per site under sites/ (no
// priority numbers there); each exported site gets `priority` stamped from its
// position in that list. Import order here does not matter.
import priority from './priority.mjs';
import perplexity from './perplexity.mjs';
import chatgpt from './chatgpt.mjs';
import geminiStudio from './gemini-studio.mjs';
import gemini from './gemini.mjs';
import grok from './grok.mjs';
import muse from './muse.mjs';
import claude from './claude.mjs';
import doubao from './doubao.mjs';
import qwen from './qwen.mjs';
import qianwen from './qianwen.mjs';
import deepseek from './deepseek.mjs';
import stepfunStudio from './stepfun-studio.mjs';
import stepfun from './stepfun.mjs';
import zai from './zai.mjs';
import chatglm from './chatglm.mjs';
import hunyuan from './hunyuan.mjs';
import yuanbao from './yuanbao.mjs';
import mimo from './mimo.mjs';
import kimi from './kimi.mjs';
import minimax from './minimax.mjs';

const configs = {
  perplexity,
  chatgpt,
  'gemini-studio': geminiStudio,
  gemini,
  grok,
  muse,
  claude,
  doubao,
  qwen,
  qianwen,
  deepseek,
  'stepfun-studio': stepfunStudio,
  stepfun,
  zai,
  chatglm,
  hunyuan,
  yuanbao,
  mimo,
  kimi,
  minimax,
};

for (const [key, cfg] of Object.entries(configs)) {
  if (cfg.id !== key) throw new Error(`site config id mismatch: key "${key}" vs id "${cfg.id}"`);
}
const unknown = priority.filter((id) => !configs[id]);
const unordered = Object.keys(configs).filter((id) => !priority.includes(id));
const duplicated = priority.filter((id, i) => priority.indexOf(id) !== i);
if (unknown.length || unordered.length || duplicated.length) {
  throw new Error(
    `sites registry mismatch — unknown: ${unknown}; unordered: ${unordered}; duplicated: ${duplicated}`,
  );
}

export const sites = priority.map((id, i) => ({ ...configs[id], priority: i + 1 }));

export const siteIds = sites.map((s) => s.id);

export function resolveSites(selection) {
  if (!selection || selection === 'all' || (Array.isArray(selection) && !selection.length)) return sites.slice();
  const wanted = Array.isArray(selection) ? selection : [selection];
  return sites.filter((s) => wanted.includes(s.id));
}

export function applyOverrides(site, run = {}) {
  const out = { ...site };
  if (run.waitMs) out.waitMs = run.waitMs;
  if (run.stableMs) out.stableMs = run.stableMs;
  return out;
}
