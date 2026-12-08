import { getAllBots, getAllItems, getAllWorkflows } from '@/lib/content';
import { answerFirst, botUrl, itemUrl, workflowUrl } from '@/lib/seo';
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export function GET() {
  const items = getAllItems();
  const workflows = getAllWorkflows();
  const bots = getAllBots();

  const prompts = items.filter((i) => i.tier === 'prompt');
  const skills = items.filter((i) => i.tier === 'skill');
  const boosts = items.filter((i) => i.tier === 'boost');

  const lines: string[] = [
    `# ${SITE_NAME} — ${SITE_TAGLINE} (Full Index)`,
    `> ${SITE_DESCRIPTION}`,
    `> Canonical URL: ${SITE_URL}`,
    `> Native MCP Endpoint (JSON-RPC 2.0): ${SITE_URL}/api/mcp`,
    `> MCP Tools: tvt_search, tvt_get_prompt, tvt_get_skill, tvt_get_bot, tvt_list_workflows`,
    `> Updated: ${new Date().toISOString().slice(0, 10)}`,
    '',
    `## Multi-Agent Workflows (${workflows.length})`,
    ...workflows.map((wf) => `- [${wf.title}](${workflowUrl(wf.slug, SITE_URL)}): ${wf.summary}`),
    '',
    `## Agent Skills — SKILL.md (${skills.length})`,
    ...skills.map((s) => `- [${s.title}](${itemUrl(s.id, SITE_URL)}): ${answerFirst(s)}`),
    '',
    `## Strategic Boosts & Meta-Prompts (${boosts.length})`,
    ...boosts.map((b) => `- [${b.title}](${itemUrl(b.id, SITE_URL)}): ${answerFirst(b)}`),
    '',
    `## Actionable Micro-Prompts (${prompts.length})`,
    ...prompts.map((p) => `- [${p.title}](${itemUrl(p.id, SITE_URL)}): ${answerFirst(p)}`),
    '',
    `## AI Workforce & Specialist Bots (${bots.length})`,
    ...bots.map((bot) => `- [${bot.name} — ${bot.role}](${botUrl(bot.id, SITE_URL)}): ${bot.description}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
