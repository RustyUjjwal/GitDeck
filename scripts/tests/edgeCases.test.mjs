import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import { pathToFileURL } from 'node:url';
import esbuild from 'esbuild';

let tempDir;
let mod;

before(async () => {
  tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gitdeck-edge-cases-'));
  const outfile = path.join(tempDir, 'bundle.mjs');
  const rawPlugin = {
    name: 'raw-and-virtual-stubs',
    setup(build) {
      build.onResolve({ filter: /^virtual:workflow-updater-script$/ }, () => ({
        path: 'virtual:workflow-updater-script',
        namespace: 'vstub',
      }));
      build.onLoad({ filter: /.*/, namespace: 'vstub' }, () => ({
        contents: 'export default "";',
        loader: 'js',
      }));
      build.onResolve({ filter: /\?raw$/ }, (args) => ({
        path: path.resolve(args.resolveDir, args.path.replace(/\?raw$/, '')),
        namespace: 'raw',
      }));
      build.onLoad({ filter: /.*/, namespace: 'raw' }, (args) => ({
        contents: `export default ${JSON.stringify(fs.readFileSync(args.path, 'utf8'))};`,
        loader: 'js',
      }));
    },
  };

  await esbuild.build({
    stdin: {
      contents: `
        export { DEFAULT_MIXTAPE_CONFIG, sanitizeConfig, decodeConfigFromHash, formatSocialLinks } from './src/config/defaults.ts';
        export { sanitizeGitBranch } from './src/config/sanitize.ts';
        export { TEMPLATE_LIST } from './src/config/templates.ts';
        export { generateActiveTemplateSvgs, generateHeroPreviewSvg, generateThemeLinkButtons } from './src/templates/index.ts';
        export { buildCustomFontFaceCss } from './src/templates/shared/customFont.ts';
        export { escapeXml, truncate, getInitials, formatCompactCount } from './src/templates/shared/svgUtils.ts';
        export { generateReadmeMarkdown } from './src/export/markdown.ts';
        export { generateWorkflowYaml } from './src/export/workflow.ts';
        export { fetchGitHubProfile } from './src/services/githubClient.ts';
        export { parseTrustProxySetting } from './server/github/rateLimit.ts';
        export { fetchSyncedGitHubProfile, clearGitHubSyncCache } from './server/github/syncProfile.ts';
        export { fetchAvatarAsDataUri } from './server/github/avatar.ts';
      `,
      resolveDir: process.cwd(),
      loader: 'ts',
    },
    bundle: true,
    format: 'esm',
    platform: 'node',
    target: 'node20',
    outfile,
    plugins: [rawPlugin],
    logLevel: 'silent',
  });

  mod = await import(pathToFileURL(outfile).href);
});

after(() => {
  if (tempDir) {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

function assertStrictSvg(svg, label) {
  assert.equal(typeof svg, 'string', `${label}: must be string`);
  const trimmed = svg.trim();
  assert.ok(trimmed.startsWith('<svg') && trimmed.endsWith('</svg>'), `${label}: invalid root`);
  assert.ok(!/\bNaN\b/.test(trimmed), `${label}: contains NaN`);
  assert.ok(!/\bInfinity\b/.test(trimmed), `${label}: contains Infinity`);
  assert.ok(!/>undefined</.test(trimmed) && !/="undefined"/.test(trimmed), `${label}: contains undefined`);
  assert.ok(!/>null</.test(trimmed) && !/="null"/.test(trimmed), `${label}: contains null`);
  assert.ok(!/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(trimmed), `${label}: contains illegal XML 1.0 control char`);

  const noStyle = trimmed.replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
  assert.ok(
    !/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/.test(noStyle),
    `${label}: contains bare unescaped ampersand`
  );

  const tags = noStyle.match(/<[a-zA-Z/][^>]*>/g) || [];
  for (const tag of tags) {
    assert.ok(!/^<script\b/i.test(tag), `${label}: unescaped <script> tag`);
    assert.ok(!/\son[a-z]+\s*=/i.test(tag), `${label}: event handler attribute in tag ${tag.slice(0, 80)}`);
    const attrs = [...tag.matchAll(/\s([a-zA-Z_:][\w:.-]*)\s*=/g)].map((m) => m[1]);
    const seen = new Set();
    for (const attr of attrs) {
      assert.ok(!seen.has(attr), `${label}: duplicate attribute "${attr}" in ${tag.slice(0, 80)}`);
      seen.add(attr);
    }
  }
}

describe('extreme edge cases across all 23 themes', () => {
  it('renders strictly valid SVGs across empty, zero, negative, NaN, huge, unicode, and control-char inputs', () => {
    const base = mod.DEFAULT_MIXTAPE_CONFIG;
    const scenarios = {
      emptyArrays: { ...base, tracks: [], genres: [], recentCommits: [], weeklyBars: [] },
      emptyStrings: {
        ...base,
        username: '',
        displayName: '',
        bio: '',
        location: '',
        role: '',
        website: '',
        email: '',
        twitter: '',
        linkedin: '',
        customFooter: '',
        sideALabel: '',
        sideBLabel: '',
        avatarDataUri: '',
        tracks: [{ id: '1', name: '', description: '', language: '', languageColor: '', stars: 0, url: '', duration: '' }],
        genres: [{ name: '', percent: 0, color: '' }],
        recentCommits: [''],
      },
      whitespaceOnly: {
        ...base,
        username: '   ',
        displayName: '   ',
        bio: '   ',
        location: '   ',
        role: '   ',
        tracks: [{ id: '1', name: '   ', description: '   ', language: '   ', languageColor: 'notacolor', stars: 0, url: '   ', duration: '' }],
        genres: [{ name: '   ', percent: 0, color: 'bad' }],
        recentCommits: ['   '],
      },
      zeroNumbers: {
        ...base,
        followers: 0,
        repoCount: 0,
        totalStars: 0,
        yearsActive: 0,
        pullRequests: 0,
        totalContributions: 0,
        currentStreak: 0,
        longestStreak: 0,
        nowPlayingIndex: 0,
        weeklyBars: Array(52).fill(0),
        genres: [{ name: 'TS', percent: 0, color: '#3178c6' }],
      },
      negativeAndHuge: {
        ...base,
        followers: -5,
        repoCount: 99999999,
        totalStars: 123456789,
        yearsActive: -1,
        pullRequests: -10,
        totalContributions: 9999999,
        currentStreak: -3,
        longestStreak: 9999,
        nowPlayingIndex: 999,
        weeklyBars: Array(52).fill(-10).map((v, i) => (i === 51 ? 1000000 : v)),
        tracks: [{ ...base.tracks[0], stars: -42 }],
        genres: [
          { name: 'TS', percent: -20, color: '#3178c6' },
          { name: 'JS', percent: 500, color: '#f7df1e' },
        ],
      },
      nanAndInfinity: {
        ...base,
        followers: Number.NaN,
        repoCount: Number.NaN,
        totalStars: Number.POSITIVE_INFINITY,
        yearsActive: Number.NEGATIVE_INFINITY,
        pullRequests: Number.NaN,
        totalContributions: Number.NaN,
        currentStreak: Number.NaN,
        longestStreak: Number.NaN,
        nowPlayingIndex: -1,
        weeklyBars: Array(52).fill(Number.NaN),
      },
      unicodeAndLong: {
        ...base,
        username: 'a'.repeat(39),
        displayName: '🚀🔥 日本語 العربية ' + 'LongWord'.repeat(30),
        bio: 'Building 🛠️\u200d💻 distributed systems with 日本語 & C++ & 🚀 ' + 'x'.repeat(400),
        location: 'München, 東京, São Paulo 🌍',
        role: 'Staff Engineer / スタッフエンジニア',
        customFooter: 'Made with ♥ & ☕ & <3',
        tracks: Array.from({ length: 12 }, (_, i) => ({
          id: `t${i}`,
          name: `repo-${i}-` + 'superlong'.repeat(8),
          description: '✨ Desc ' + 'word '.repeat(60),
          language: 'C++',
          languageColor: '#f34b7d',
          stars: 100000 + i,
          url: 'https://github.com/test/repo',
          duration: '99:59',
        })),
        recentCommits: Array.from({ length: 15 }, (_, i) => `feat(scope): commit #${i} 🚀 ` + 'abc'.repeat(40)),
      },
      controlCharsAndHostileFont: {
        ...base,
        displayName: 'Bad\x00\x01\x08\x0b\x0cName & Co',
        bio: 'Test\x00Bio <script>alert(1)</script> ]]> </style>',
        tracks: [null, undefined, { ...base.tracks[0], name: 'valid\x00repo' }],
        genres: [null, { name: 'TS\x07', percent: Number.NaN, color: 'bad' }],
        customFonts: {
          global: {
            dataUri: 'data:font/woff2;base64,AAA");}</style><script>alert(1)</script><style>{',
            name: 'Evil.woff2',
            scope: 'full',
          },
        },
      },
      singleItem: {
        ...base,
        tracks: [base.tracks[0]],
        genres: [base.genres[0]],
        recentCommits: ['only one commit'],
        weeklyBars: [5, ...Array(51).fill(0)],
      },
    };

    for (const [name, cfgBase] of Object.entries(scenarios)) {
      for (const tpl of mod.TEMPLATE_LIST) {
        const cfg = { ...cfgBase, templateId: tpl.id };
        const svgs = mod.generateActiveTemplateSvgs(cfg);
        for (const [file, svg] of Object.entries(svgs)) {
          assertStrictSvg(svg, `${name}/${tpl.id}/${file}`);
        }
        assertStrictSvg(mod.generateHeroPreviewSvg(cfg), `${name}/${tpl.id}/hero`);
        const buttons = mod.generateThemeLinkButtons(cfg);
        for (const [file, svg] of Object.entries(buttons)) {
          assertStrictSvg(svg, `${name}/${tpl.id}/${file}`);
        }
      }
    }
  });

  it('escapes HTML/XSS inside generated README markdown for all 23 themes', () => {
    const hostile = {
      ...mod.DEFAULT_MIXTAPE_CONFIG,
      displayName: '<script>alert(1)</script> & "Dev"',
      bio: '<img src=x onerror=alert(1)>',
      customFooter: '<a href="javascript:alert(1)">click</a>',
      repoCount: Number.NaN,
      totalStars: Number.POSITIVE_INFINITY,
      totalContributions: -50,
      longestStreak: Number.NaN,
      followers: Number.NaN,
    };

    for (const tpl of mod.TEMPLATE_LIST) {
      const md = mod.generateReadmeMarkdown({ ...hostile, templateId: tpl.id });
      const tags = md.match(/<[^>]+>/g) || [];
      for (const tag of tags) {
        assert.ok(!/^<script\b/i.test(tag), `${tpl.id}: unescaped <script> tag in README.md`);
        assert.ok(!/\son[a-z]+\s*=/i.test(tag), `${tpl.id}: event handler attribute in README.md tag ${tag}`);
        assert.ok(!/javascript:/i.test(tag), `${tpl.id}: unescaped javascript: URI in README.md tag ${tag}`);
      }
      assert.ok(!/\bNaN\b|\bInfinity\b/.test(md), `${tpl.id}: NaN/Infinity in README.md`);
    }
  });

  it('blocks CSS/XML injection in buildCustomFontFaceCss directly', () => {
    assert.equal(
      mod.buildCustomFontFaceCss({
        dataUri: 'data:font/woff2;base64,AAA");}</style><script>alert(1)</script><style>{',
        name: 'Evil.woff2',
        scope: 'full',
      }),
      ''
    );
    assert.equal(
      mod.buildCustomFontFaceCss(
        { dataUri: 'data:font/woff2;base64,AAAA', name: 'Ok.woff2', scope: 'display' },
        "Bad'; } </style>"
      ).includes('</style>'),
      false
    );
  });

  it('handles malformed share URLs, sanitizeConfig non-objects, invalid git branches, and control-char URLs', () => {
    for (const payload of ['null', '[]', '"str"', '123']) {
      const hash = `#preset=${Buffer.from(payload).toString('base64url')}`;
      assert.equal(mod.decodeConfigFromHash(hash), null);
    }
    assert.equal(mod.decodeConfigFromHash('#preset=!!!bad!!!'), null);
    assert.equal(mod.decodeConfigFromHash(''), null);

    const messy = mod.sanitizeConfig({
      username: 123,
      displayName: null,
      followers: Number.NaN,
      totalStars: -99,
      repoCount: Number.POSITIVE_INFINITY,
      avatarDataUri: 'data:image/svg+xml;base64,PHN2Zz4=',
      nowPlayingIndex: 999,
      tracks: [null, 'bad', { name: 'ok', stars: -5, languageColor: 'javascript:x' }],
      genres: [null, { name: 'Go', percent: Number.NaN, color: 'bad' }],
      weeklyBars: Array(52).fill(null),
      recentCommits: [123, null, 'valid'],
      workflow: { branch: '../../etc/passwd', commitMessage: 'line1\n  - run: evil\n"quoted"' },
    });
    assert.equal(typeof messy.username, 'string');
    assert.equal(typeof messy.displayName, 'string');
    assert.equal(messy.followers, mod.DEFAULT_MIXTAPE_CONFIG.followers);
    assert.equal(messy.totalStars, 0);
    assert.equal(messy.repoCount, mod.DEFAULT_MIXTAPE_CONFIG.repoCount);
    assert.equal(messy.avatarDataUri, '');
    assert.equal(messy.tracks.length, 1);
    assert.equal(messy.tracks[0].stars, 0);
    assert.equal(messy.tracks[0].languageColor, '#8b949e');
    assert.equal(messy.nowPlayingIndex, 0);
    assert.equal(messy.genres.length, 1);
    assert.equal(messy.genres[0].percent, 0);
    assert.ok(messy.weeklyBars.every((v) => v === 0));
    assert.deepEqual(messy.recentCommits, ['valid']);

    assert.equal(mod.sanitizeConfig(null).templateId, 'mixtape');
    assert.equal(mod.sanitizeConfig([]).templateId, 'mixtape');

    assert.ok(!mod.sanitizeGitBranch('../../etc/passwd').includes('..'));
    assert.ok(!mod.sanitizeGitBranch('-evil').startsWith('-'));
    assert.ok(!mod.sanitizeGitBranch('/leading').startsWith('/'));
    assert.ok(!mod.sanitizeGitBranch('main.lock').endsWith('.lock'));

    const yml = mod.generateWorkflowYaml(messy);
    assert.ok(!yml.includes('line1\n'));

    const links = mod.formatSocialLinks({
      ...mod.DEFAULT_MIXTAPE_CONFIG,
      username: null,
      website: 'java\x00\tscript:alert(1)',
      linkedin: 'da\x01ta:text/html,x',
      twitter: 'vb\x0bscript:msgbox(1)',
      email: 'user@example.com',
    });
    assert.deepEqual(
      links.map((l) => l.kind),
      ['github', 'email']
    );
  });

  it('hardens svgUtils helpers against extreme inputs', () => {
    assert.equal(mod.escapeXml('a\x00b\x08c\x0bd\x1fe&<>'), 'abcde&amp;&lt;&gt;');
    assert.equal(mod.truncate('hello', 0), '');
    assert.equal(mod.truncate('hello', -3), '');
    assert.equal(mod.truncate('hello', Number.NaN), '');
    assert.equal(mod.getInitials('   ', 'octocat'), 'OC');
    assert.equal(mod.formatCompactCount(Number.NaN), '0');
    assert.equal(mod.formatCompactCount(Number.POSITIVE_INFINITY), '0');
    assert.equal(mod.formatCompactCount(-50), '0');
    assert.equal(mod.formatCompactCount(1500), '1.5K');
    assert.equal(mod.formatCompactCount(2_000_000), '2M');
  });

  it('hardens server rateLimit, avatar MIME allowlist, syncProfile, and githubClient', async () => {
    assert.equal(mod.parseTrustProxySetting('-1'), false);
    assert.equal(mod.parseTrustProxySetting('0'), false);
    assert.equal(mod.parseTrustProxySetting('2'), 2);
    assert.equal(mod.parseTrustProxySetting('true'), true);

    await assert.rejects(() => mod.fetchGitHubProfile('   '), /valid GitHub username/i);

    const origFetch = globalThis.fetch;
    try {
      // Non-JSON 502 HTML error page
      globalThis.fetch = async () =>
        new Response('<html>502 Bad Gateway</html>', {
          status: 502,
          headers: { 'content-type': 'text/html' },
        });
      await assert.rejects(() => mod.fetchGitHubProfile('octocat'), /HTTP 502/);

      // Reject SVG avatar MIME type
      globalThis.fetch = async () =>
        new Response('<svg onload="alert(1)"></svg>', {
          status: 200,
          headers: { 'content-type': 'image/svg+xml; charset=utf-8' },
        });
      const svgAvatar = await mod.fetchAvatarAsDataUri('https://avatars.githubusercontent.com/u/1', 'octocat');
      assert.equal(svgAvatar, '');

      // syncProfile: unsafe blog scheme, non-array repos, null events, avatar cache separation
      mod.clearGitHubSyncCache();
      let avatarFetchCount = 0;
      globalThis.fetch = async (input) => {
        const url = String(input);
        if (url.includes('/repos?')) {
          return new Response(JSON.stringify({ message: 'unexpected object' }), {
            status: 200,
            headers: { 'content-type': 'application/json' },
          });
        }
        if (url.includes('/events/public')) {
          return new Response(
            JSON.stringify([
              null,
              { type: 'PushEvent', repo: { name: 'a/b' }, payload: { commits: [null, { message: 'fix: ok' }] } },
            ]),
            { status: 200, headers: { 'content-type': 'application/json' } }
          );
        }
        if (url.includes('/contributions')) {
          return new Response('', { status: 404 });
        }
        if (url.includes('avatars.githubusercontent.com') || url.endsWith('.png?size=200')) {
          avatarFetchCount += 1;
          return new Response(Buffer.from([137, 80, 78, 71]), {
            status: 200,
            headers: { 'content-type': 'image/png' },
          });
        }
        return new Response(
          JSON.stringify({
            login: 'EdgeUser',
            name: 'Edge User',
            blog: 'javascript:alert(1)',
            avatar_url: 'https://avatars.githubusercontent.com/u/9',
            followers: Number.NaN,
            public_repos: -4,
            created_at: 'not-a-date',
          }),
          { status: 200, headers: { 'content-type': 'application/json' } }
        );
      };

      const noAvatar = await mod.fetchSyncedGitHubProfile('EdgeUser', '', { fetchAvatar: false });
      assert.equal(noAvatar.status, 200);
      assert.equal(noAvatar.body.avatarDataUri, '');
      assert.equal(noAvatar.body.website, '');
      assert.equal(noAvatar.body.followers, 0);
      assert.equal(noAvatar.body.repoCount, 0);
      assert.equal(noAvatar.body.yearsActive, 1);
      assert.deepEqual(noAvatar.body.recentCommits, ['b: fix: ok']);
      assert.equal(avatarFetchCount, 0);

      const withAvatar = await mod.fetchSyncedGitHubProfile('EdgeUser', '', { fetchAvatar: true });
      assert.equal(withAvatar.status, 200);
      assert.equal(withAvatar.cached, false);
      assert.ok(withAvatar.body.avatarDataUri.startsWith('data:image/png;base64,'));
      assert.equal(avatarFetchCount, 1);
    } finally {
      globalThis.fetch = origFetch;
      mod.clearGitHubSyncCache();
    }
  });
});
