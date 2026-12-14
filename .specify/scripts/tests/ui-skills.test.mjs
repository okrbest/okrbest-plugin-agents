// spec-workflow v1.5.0
// Runs check-ui-skills.mjs against a temporary repository, a fake home directory and a fake python3,
// so the result never depends on the skills installed on the machine that runs the test.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chmodSync, cpSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const scripts = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const AGENTS = ['claude', 'codex', 'cursor-agent'];
const INSTRUCTION_SKILLS = ['frontend-design', 'web-design-guidelines'];

// A skill as an installer writes it: SKILL.md, plus the search script and data for ui-ux-pro-max.
// `prefix` is the path SKILL.md tells the agent to run, which uipro rewrites for each install location.
function writeSkill(dir, { prefix = 'scripts', data = 'style,v1\n', bundle = true } = {}) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'SKILL.md'), `# skill\nrun: python3 ${prefix}/search.py\n`);
  if (!bundle) return;
  mkdirSync(join(dir, 'scripts'), { recursive: true });
  mkdirSync(join(dir, 'data'), { recursive: true });
  writeFileSync(join(dir, 'scripts/search.py'), 'print("search")\n');
  writeFileSync(join(dir, 'data/styles.csv'), data);
}

// The Skills CLI layout: one copy in ~/.agents/skills (read by Codex and Cursor) and a symlink for Claude Code.
function installPersonal(home, name, options) {
  writeSkill(join(home, '.agents/skills', name), options);
  mkdirSync(join(home, '.claude/skills'), { recursive: true });
  symlinkSync(join('../../.agents/skills', name), join(home, '.claude/skills', name));
}

// The Skills CLI project layout: one copy in .agents/skills (read by Codex and Cursor), a relative symlink for
// Claude Code, and skills-lock.json. `ref` is the release tag given as source#tag; uipro writes no lock file.
function installProject(repo, { ref = 'v2.15.0', data } = {}) {
  writeSkill(join(repo, '.agents/skills/ui-ux-pro-max'), { data });
  mkdirSync(join(repo, '.claude/skills'), { recursive: true });
  symlinkSync('../../.agents/skills/ui-ux-pro-max', join(repo, '.claude/skills/ui-ux-pro-max'));
  const entry = { commit: 'a'.repeat(40), source: 'nextlevelbuilder/ui-ux-pro-max-skill', sourceType: 'github' };
  if (ref) entry.ref = ref;
  writeFileSync(join(repo, 'skills-lock.json'), JSON.stringify({ skills: { 'ui-ux-pro-max': entry }, version: 2 }));
}

function setup(t, { adopted = true, personal = [...INSTRUCTION_SKILLS, 'ui-ux-pro-max'], python = true } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'spec-workflow ui skills '));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const [repo, bin, home] = ['repo', 'bin', 'home'].map(name => join(dir, name));
  for (const path of [repo, bin, home]) mkdirSync(path);

  const installed = adopted ? join(repo, '.specify/scripts') : join(dir, 'standard/scripts');
  mkdirSync(join(installed, 'lib'), { recursive: true });
  cpSync(join(scripts, 'check-ui-skills.mjs'), join(installed, 'check-ui-skills.mjs'));
  cpSync(join(scripts, 'lib/workflow-env.mjs'), join(installed, 'lib/workflow-env.mjs'));
  if (adopted) {
    writeFileSync(join(repo, '.specify/workflow.env'), [
      'WORKFLOW_MAIN_BRANCH=main', 'WORKFLOW_AGENTS="claude codex cursor-agent"', 'WORKFLOW_DEFAULT_AGENT=claude',
      'WORKFLOW_CONTEXT_FILES=AGENTS.md', 'WORKFLOW_PRESET_ID=project-workflow', 'WORKFLOW_DOC=docs/workflow.md',
      'WORKFLOW_FORK=false',
    ].join('\n') + '\n');
  }
  for (const name of personal) installPersonal(home, name);
  if (python) {
    writeFileSync(join(bin, 'python3'), "#!/bin/sh\nprintf '%s\\n' 'Python 3.12.0'\n");
    chmodSync(join(bin, 'python3'), 0o755);
  }

  return {
    repo,
    home,
    run: (...args) => spawnSync(process.execPath, [join(installed, 'check-ui-skills.mjs'), ...args],
      { cwd: repo, env: { PATH: bin, HOME: home }, encoding: 'utf8' }),
  };
}

const row = (agent, item, state) => new RegExp(`^${agent}\\s+${item}\\s+${state}\\b`, 'm');

test('personal installs made by the Skills CLI are ready for every agent', t => {
  const fixture = setup(t, { personal: INSTRUCTION_SKILLS });
  installProject(fixture.repo);
  const result = fixture.run();
  assert.equal(result.status, 0, result.stdout + result.stderr);
  for (const agent of AGENTS) {
    for (const skill of [...INSTRUCTION_SKILLS, 'ui-ux-pro-max']) assert.match(result.stdout, row(agent, skill, 'ok'));
  }
  assert.match(result.stdout, /^claude\s+frontend-design\s+ok\s+personal ~\/\.claude\/skills\/frontend-design/m);
  assert.match(result.stdout, /^codex\s+frontend-design\s+ok\s+personal ~\/\.agents\/skills\/frontend-design/m);
  assert.match(result.stdout, row('python3', 'cli', 'ok'));
  assert.match(result.stdout, /nothing missing/);
});

test('a skill that is installed nowhere is missing, with the install command for that agent', t => {
  const result = setup(t, { personal: ['web-design-guidelines', 'ui-ux-pro-max'] }).run();
  assert.equal(result.status, 1);
  assert.match(result.stdout,
    /^claude\s+frontend-design\s+missing\b.*npx skills add anthropics\/skills --skill frontend-design -a claude-code/m);
  assert.match(result.stdout, /^codex\s+frontend-design\s+missing\b.*-a codex/m);
  assert.match(result.stdout, /^cursor-agent\s+frontend-design\s+missing\b.*-a cursor\b/m);
  assert.match(result.stdout, row('claude', 'web-design-guidelines', 'ok'));
});

test('ui-ux-pro-max pinned to a release tag in the repository is read by every agent, Cursor through .agents/skills', t => {
  const fixture = setup(t, { personal: INSTRUCTION_SKILLS });
  installProject(fixture.repo);
  const result = fixture.run();
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /^claude\s+ui-ux-pro-max\s+ok\s+project \.claude\/skills\/ui-ux-pro-max \(v2\.15\.0\)/m);
  assert.match(result.stdout, /^codex\s+ui-ux-pro-max\s+ok\s+project \.agents\/skills\/ui-ux-pro-max \(v2\.15\.0\)/m);
  assert.match(result.stdout, /^cursor-agent\s+ui-ux-pro-max\s+ok\s+project \.agents\/skills\/ui-ux-pro-max \(v2\.15\.0\)/m);
});

test('a personal ui-ux-pro-max beside the project copy is compared for Cursor too', t => {
  const fixture = setup(t, { personal: [...INSTRUCTION_SKILLS, 'ui-ux-pro-max'] });
  installProject(fixture.repo, { data: 'style,NEW\n' });
  const result = fixture.run('--agents', 'cursor-agent');
  assert.equal(result.status, 1);
  assert.match(result.stdout,
    /^cursor-agent\s+ui-ux-pro-max\s+differs\s+personal ~\/\.agents\/skills\/ui-ux-pro-max differs from project \.agents\/skills\/ui-ux-pro-max/m);
});

test('ui-ux-pro-max only in the home directory is missing from the project, with the pinned project install', t => {
  const result = setup(t).run('--agents', 'claude');
  assert.equal(result.status, 1);
  assert.match(result.stdout, /^claude\s+ui-ux-pro-max\s+missing\s+only personal ~\/\.claude\/skills\/ui-ux-pro-max/m);
  assert.match(result.stdout, /npx skills add 'nextlevelbuilder\/ui-ux-pro-max-skill#<release tag>' --skill ui-ux-pro-max -a claude-code codex cursor -y/);
  assert.match(result.stdout, /npx skills remove ui-ux-pro-max -g -y/);
});

test('ui-ux-pro-max in the repository without a release tag in skills-lock.json is unpinned', t => {
  const fixture = setup(t, { personal: INSTRUCTION_SKILLS });
  installProject(fixture.repo, { ref: null });
  const noRef = fixture.run('--agents', 'codex');
  assert.equal(noRef.status, 1);
  assert.match(noRef.stdout, /^codex\s+ui-ux-pro-max\s+unpinned\s+skills-lock\.json does not pin ui-ux-pro-max to a release tag/m);

  // uipro: a separate copy for each agent and no lock file at all.
  rmSync(join(fixture.repo, 'skills-lock.json'));
  writeSkill(join(fixture.repo, '.cursor/skills/ui-ux-pro-max'));
  const uipro = fixture.run('--agents', 'cursor-agent');
  assert.equal(uipro.status, 1);
  assert.match(uipro.stdout, /^cursor-agent\s+ui-ux-pro-max\s+unpinned\b/m);
  assert.match(uipro.stdout, /1 unpinned/);
});

test('a personal copy that matches the project copy is fine, even when only the script path differs', t => {
  const fixture = setup(t, { personal: INSTRUCTION_SKILLS });
  installProject(fixture.repo);
  rmSync(join(fixture.repo, '.claude/skills/ui-ux-pro-max'));
  writeSkill(join(fixture.repo, '.claude/skills/ui-ux-pro-max'), { prefix: '.claude/skills/ui-ux-pro-max/scripts' });
  writeSkill(join(fixture.home, '.claude/skills/ui-ux-pro-max'), { prefix: '~/.claude/skills/ui-ux-pro-max/scripts' });
  const result = fixture.run('--agents', 'claude');
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /^claude\s+ui-ux-pro-max\s+ok\s+project \.claude\/skills\/ui-ux-pro-max \(v2\.15\.0\); personal copy matches/m);
});

test('a personal copy with other data than the project copy differs and fails', t => {
  const fixture = setup(t, { personal: INSTRUCTION_SKILLS });
  installProject(fixture.repo);
  rmSync(join(fixture.repo, '.claude/skills/ui-ux-pro-max'));
  writeSkill(join(fixture.repo, '.claude/skills/ui-ux-pro-max'), { prefix: '.claude/skills/ui-ux-pro-max/scripts' });
  writeSkill(join(fixture.home, '.claude/skills/ui-ux-pro-max'),
    { prefix: '~/.claude/skills/ui-ux-pro-max/scripts', data: 'style,OLD\n' });
  const result = fixture.run('--agents', 'claude');
  assert.equal(result.status, 1);
  assert.match(result.stdout,
    /^claude\s+ui-ux-pro-max\s+differs\s+personal ~\/\.claude\/skills\/ui-ux-pro-max differs from project \.claude\/skills\/ui-ux-pro-max/m);
  assert.match(result.stdout, /1 differ/);
  assert.match(result.stdout, /remove the personal copy/);
});

test('ui-ux-pro-max without its search script and data is missing', t => {
  const fixture = setup(t, { personal: INSTRUCTION_SKILLS });
  installProject(fixture.repo);
  rmSync(join(fixture.repo, '.agents/skills/ui-ux-pro-max/scripts'), { recursive: true });
  const result = fixture.run('--agents', 'claude');
  assert.equal(result.status, 1);
  assert.match(result.stdout, /^claude\s+ui-ux-pro-max\s+missing\b.*scripts\/search\.py/m);
});

test('python3 off PATH is missing because the ui-ux-pro-max search needs it', t => {
  const result = setup(t, { python: false }).run();
  assert.equal(result.status, 1);
  assert.match(result.stdout, row('python3', 'cli', 'missing'));
});

test('other project skills with a personal copy of the same name are compared too', t => {
  const fixture = setup(t, { personal: INSTRUCTION_SKILLS });
  installProject(fixture.repo);
  for (const name of ['design', 'brand']) {
    writeSkill(join(fixture.repo, '.claude/skills', name), { bundle: false });
    writeSkill(join(fixture.home, '.claude/skills', name), { bundle: false });
  }
  const same = fixture.run('--agents', 'claude');
  assert.equal(same.status, 0, same.stdout + same.stderr);
  assert.match(same.stdout, /^claude\s+same-name\s+ok\s+2 personal copies match/m);

  writeFileSync(join(fixture.home, '.claude/skills/design/SKILL.md'), '# older prose\n');
  const stale = fixture.run('--agents', 'claude');
  assert.equal(stale.status, 1);
  assert.match(stale.stdout, /^claude\s+same-name\s+differs\s+~\/\.claude\/skills\/design\b/m);
  assert.doesNotMatch(stale.stdout, /skills\/brand/);
});

test('an agent without same-name copies says so', t => {
  const fixture = setup(t, { personal: INSTRUCTION_SKILLS });
  installProject(fixture.repo);
  const result = fixture.run('--agents', 'claude');
  assert.match(result.stdout, /^claude\s+same-name\s+ok\s+no personal copies of other project skills/m);
});

test('--agents narrows the report and rejects an unknown agent', t => {
  const fixture = setup(t, { personal: INSTRUCTION_SKILLS });
  installProject(fixture.repo);
  const narrowed = fixture.run('--agents', 'claude,codex');
  assert.equal(narrowed.status, 0, narrowed.stdout + narrowed.stderr);
  assert.doesNotMatch(narrowed.stdout, /^cursor-agent\b/m);
  const unknown = fixture.run('--agents', 'claude,copilot');
  assert.equal(unknown.status, 1);
  assert.match(unknown.stderr, /unknown agent copilot/);
});

test('a repository without the workflow still gets every agent checked from the current directory', t => {
  const fixture = setup(t, { adopted: false, personal: INSTRUCTION_SKILLS });
  installProject(fixture.repo);
  const result = fixture.run();
  assert.equal(result.status, 0, result.stdout + result.stderr);
  for (const agent of AGENTS) assert.match(result.stdout, row(agent, 'frontend-design', 'ok'));
});
