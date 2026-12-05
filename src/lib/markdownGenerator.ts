import JSZip from 'jszip';
import { MixtapeConfig } from '../types/mixtape';
import { generateAllSvgs } from './svgGenerators';
import { generateAllHoloSvgs } from './holoSvgGenerators';
import { generateAllMetroSvgs } from './metroSvgGenerators';
import { generateAllSolarSvgs } from './solarSvgGenerators';
import { generateAllGalaxySvgs } from './galaxySvgGenerators';
import { generateAllPixelSvgs } from './pixelSvgGenerators';
import { generateAllSignalSvgs } from './signalSvgGenerators';
import { generateAllCircuitSvgs } from './circuitSvgGenerators';
import { generateThemeLinkButtons } from './linkButtonSvgGenerator';

function renderFooterLinkButtons(
  folder: string,
  username: string,
  websiteLink: string
): string {
  const buttons = [
    `<a href="https://github.com/${username}"><img src="./${folder}/link-github.svg" alt="GitHub" height="36" /></a>`,
    websiteLink
      ? `<a href="${websiteLink}"><img src="./${folder}/link-website.svg" alt="Website" height="36" /></a>`
      : null,
  ].filter(Boolean);

  return buttons.join('&nbsp;&nbsp;');
}

export function generateReadmeMarkdown(config: MixtapeConfig): string {
  const username = config.username.trim() || 'username';
  const websiteLink = config.website.trim();

  const folder =
    config.templateId === 'circuit'
      ? 'circuit'
      : config.templateId === 'signal'
      ? 'signal'
      : config.templateId === 'pixel'
      ? 'pixel'
      : config.templateId === 'galaxy'
      ? 'galaxy'
      : config.templateId === 'solar'
      ? 'solar'
      : config.templateId === 'metro'
      ? 'metro'
      : config.templateId === 'holo'
      ? 'holo'
      : 'mixtape';

  const footerLinks = renderFooterLinkButtons(folder, username, websiteLink);

  if (config.templateId === 'circuit') {
    return `<p align="center">
  <img src="./circuit/circuit-hero.svg" alt="${config.displayName} Cyber Circuit Workstation" width="100%" />
</p>

<p align="left">
  <sub>Animated isometric PCB traces route signal to the core workstation — modules are repositories, channels are languages.</sub>
</p>

<p align="center">
  <img src="./circuit/circuit-core.svg" alt="${config.displayName} Processor Core" width="100%" /><br /><br />
  <img src="./circuit/circuit-modules.svg" alt="Mounted Modules — Featured Repositories" width="100%" /><br /><br />
  <img src="./circuit/circuit-bus.svg" alt="Signal Bus — Languages" width="100%" /><br /><br />
  <img src="./circuit/circuit-pulse.svg" alt="Clock Signal — 26 Weeks Activity" width="100%" />
</p>

<p align="center">
  ${footerLinks}<br /><br />
  <sub>Cyber Circuit · animated PCB developer profile</sub>
</p>
`;
  }

  if (config.templateId === 'signal') {
    const focusLangs = config.genres
      .slice(0, 3)
      .map((g) => `\`${g.name}\``)
      .join(' · ');
    const allTools = config.genres.map((g) => g.name).join(' · ');
    const activeDays = Math.min(
      365,
      Math.max(
        config.currentStreak,
        config.weeklyBars.reduce(
          (acc, w) => acc + Math.min(7, w > 0 ? Math.max(1, Math.round(w / 2)) : 0),
          0
        )
      )
    );
    const featured = config.tracks.slice(0, 4);
    const repoCells = featured
      .map((t) => {
        const repoUrl = t.url || `https://github.com/${username}/${t.name}`;
        return `    <td valign="top" width="25%">\n      <a href="${repoUrl}"><strong>${t.name}</strong></a><br /><br />\n      ${t.description}<br /><br />\n      <sub>${t.language} · ★ ${t.stars.toLocaleString()}</sub>\n    </td>`;
      })
      .join('\n');
    const roleLoc = [
      config.role.trim() ? `<strong>${config.role.trim()}</strong>` : null,
      config.location.trim() || null,
    ]
      .filter(Boolean)
      .join(' · ');

    return `<p align="center">
  <sub>LIVING IDENTITY · ${username.toUpperCase()} · LIVE</sub>
</p>

<p align="center">
  <img src="./signal/signal-hero.svg" alt="${config.displayName} Living Identity" width="100%" />
</p>

<p align="center">
  ${roleLoc}<br /><br />
  ${config.bio}<br /><br />
  ${footerLinks}
</p>

<p align="center">✦ ──────────────────────── ✦</p>

## Identity, with signal

<table>
  <tr>
    <td valign="top" width="54%">
      ${config.bio}<br /><br />
      <strong>Focus:</strong> ${focusLangs}<br /><br />
      <sub>Thoughtful collaboration, ambitious products, and useful open source.</sub>
    </td>
    <td valign="top" width="46%">
      <code>LIVE SIGNAL</code><br /><br />
      <strong>${config.repoCount.toLocaleString()}</strong> repos<br />
      <strong>${config.totalStars.toLocaleString()}</strong> stars<br />
      <strong>${config.totalContributions.toLocaleString()}</strong> contributions<br />
      <strong>${config.followers.toLocaleString()}</strong> followers
    </td>
  </tr>
</table>

<p align="center">✦ ──────────────────────── ✦</p>

## What moves the work

<p align="center">
  <img src="./signal/signal-focus.svg" alt="Current Focus — Ideas taking shape" width="100%" /><br /><br />
  <sub>Positioning is useful when the proof is close behind it.</sub>
</p>

<p align="center">✦ ──────────────────────── ✦</p>

## The tools behind the signal

<p align="center">
  <img src="./signal/signal-spectrum.svg" alt="Technology Spectrum" width="100%" /><br /><br />
  <sub>${allTools} · chosen for the work, not the trend</sub>
</p>

<p align="center">✦ ──────────────────────── ✦</p>

## Built, shipped, shared

<p align="center">
  <img src="./signal/signal-constellation.svg" alt="Project Constellation" width="100%" /><br /><br />
  <img src="./signal/signal-sequence.svg" alt="Project Launch Sequence" width="100%" />
</p>

<table>
  <tr>
${repoCells}
  </tr>
</table>

<p align="center">✦ ──────────────────────── ✦</p>

## Momentum, made visible

<p align="center">
  <img src="./signal/signal-momentum.svg" alt="Profile Signal — Momentum" width="100%" />
</p>

<p align="center">✦ ──────────────────────── ✦</p>

## The trail behind the work

<p align="center">
  <img src="./signal/signal-energy.svg" alt="Contribution Energy" width="100%" /><br /><br />
  <sub>${config.currentStreak} day current streak · ${activeDays} active days</sub>
</p>

<p align="center">✦ ──────────────────────── ✦</p>

<p align="center">
  <sub>KEEP THE SIGNAL MOVING</sub>
</p>

<h2 align="center">Make something worth noticing</h2>

<p align="center">
  I like working with people who care about craft, context, and shipping the useful version.
</p>

<p align="center">
  <img src="./signal/signal-channel.svg" alt="Open Channel — Build the next chapter" width="100%" />
</p>

<p align="center">
  ${footerLinks}<br /><br />
  <sub>${config.displayName} · Living Identity</sub>
</p>
`;
  }

  if (config.templateId === 'pixel') {
    const city = config.location.trim() || 'my city';
    return `<p align="center">
  <img src="./pixel/pixel-hero.svg" alt="${config.displayName} Pixel Studio" width="100%" />
</p>

<p align="left">
  <sub>The window shows the weather in ${city} right now. The monitor scrolls my latest commits; the shelf holds a book for each language I write.</sub>
</p>

<p align="center">
  <img src="./pixel/pixel-about.svg" alt="About ${config.displayName}" width="100%" /><br /><br />
  <img src="./pixel/pixel-stats.svg" alt="Developer Stats" width="100%" /><br /><br />
  <img src="./pixel/pixel-projects.svg" alt="Pixel Studio Projects" width="100%" /><br /><br />
  <img src="./pixel/pixel-activity.svg" alt="Pixel Studio Activity" width="100%" />
</p>

<p align="center">
  ${footerLinks}<br /><br />
  <sub>Pixel Studio</sub>
</p>
`;
  }

  if (config.templateId === 'galaxy') {
    return `<h1 align="center">${config.displayName}</h1>

<p align="center">${config.bio}</p>

<p align="center">
  <img src="./galaxy/galaxy-hero.svg" alt="${config.displayName} Repo Galaxy" width="100%" />
</p>

<p align="center">
  <strong>${config.repoCount.toLocaleString()}</strong> public repositories, <strong>${config.totalStars.toLocaleString()}</strong> stars, <strong>${config.totalContributions.toLocaleString()}</strong> contributions in the last year, a longest streak of <strong>${config.longestStreak}</strong> days and <strong>${config.followers.toLocaleString()}</strong> followers.
</p>

## Brightest stars

<p align="center">
  <img src="./galaxy/galaxy-projects.svg" alt="Brightest Stars — Projects List" width="100%" />
</p>

## Elements

<p align="center">
  <img src="./galaxy/galaxy-elements.svg" alt="Elements — Language Stack" width="100%" />
</p>

## Transmission

<p align="center">
  <img src="./galaxy/galaxy-transmission.svg" alt="Transmission" width="100%" />
</p>

<p align="center">
  ${footerLinks}<br /><br />
  <sub>${config.displayName} · Repo galaxy</sub>
</p>
`;
  }

  if (config.templateId === 'solar') {
    return `<p align="center">
  <img src="./solar/solar-hero.svg" alt="${config.displayName} Solar System" width="100%" />
</p>

<p align="left">
  <sub>I am the sun; my languages are the planets and my projects their moons.</sub>
</p>

<p align="center">
  <img src="./solar/solar-sun.svg" alt="${config.displayName} — The Sun" width="100%" /><br /><br />
  <img src="./solar/solar-moons.svg" alt="Solar System Moons" width="100%" /><br /><br />
  <img src="./solar/solar-planets.svg" alt="Solar System Planets" width="100%" /><br /><br />
  <img src="./solar/solar-orbit-log.svg" alt="Solar System Orbit Log" width="100%" />
</p>

<p align="center">
  ${footerLinks}<br /><br />
  <sub>Solar System · planets are languages, moons are repos</sub>
</p>
`;
  }

  if (config.templateId === 'metro') {
    return `<p align="center">
  <img src="./metro/metro-hero.svg" alt="${config.displayName} Commit Metro Map" width="100%" />
</p>

<p align="left">
  <sub>Every line is a language I write; every stop is one of my projects.</sub>
</p>

<p align="center">
  <img src="./metro/metro-interchange.svg" alt="${config.displayName} Interchange" width="100%" /><br /><br />
  <img src="./metro/metro-stations.svg" alt="Commit Metro Stations" width="100%" /><br /><br />
  <img src="./metro/metro-lines.svg" alt="Commit Metro Lines" width="100%" /><br /><br />
  <img src="./metro/metro-timetable.svg" alt="Commit Metro Timetable" width="100%" />
</p>

<p align="center">
  ${footerLinks}
</p>
`;
  }

  if (config.templateId === 'holo') {
    return `<p align="center">
  <img src="./holo/holo-hero.svg" alt="${config.displayName} Holo Collector Card" width="100%" /><br /><br />
  <img src="./holo/holo-profile.svg" alt="${config.displayName} Collector Profile" width="100%" /><br /><br />
  <img src="./holo/holo-cards.svg" alt="Collector Repository Cards" width="100%" /><br /><br />
  <img src="./holo/holo-powers.svg" alt="Powers Language Breakdown" width="100%" /><br /><br />
  <img src="./holo/holo-season.svg" alt="Season 26 Weeks Activity" width="100%" />
</p>

<p align="center">
  ${footerLinks}<br /><br />
  <sub>Holo Card · collector's edition</sub>
</p>
`;
  }

  const spineLine = config.showSpine
    ? `\n  <img src="./mixtape/spine.svg" alt="Tracklist Spine" width="100%" /><br /><br />`
    : '';

  return `<p align="center">
  <img src="./mixtape/cassette-hero.svg" alt="${config.displayName} Mixtape Cassette" width="100%" /><br /><br />
  <img src="./mixtape/liner-notes.svg" alt="${config.displayName} Liner Notes" width="100%" /><br /><br />
  <img src="./mixtape/tracks.svg" alt="Side B — The Tracks" width="100%" /><br /><br />${spineLine}
  <img src="./mixtape/genres.svg" alt="Genres Language Breakdown" width="100%" /><br /><br />
  <img src="./mixtape/equalizer.svg" alt="Equalizer 26 Weeks Activity" width="100%" />
</p>

<p align="center">
  ${footerLinks}<br /><br />
  <sub>Mixtape · tracks are my repos, plays are stars</sub>
</p>
`;
}

export async function downloadMixtapeZip(config: MixtapeConfig): Promise<void> {
  const zip = new JSZip();
  const readme = generateReadmeMarkdown(config);
  const templateId = config.templateId;

  zip.file('README.md', readme);

  const folderName =
    templateId === 'circuit'
      ? 'circuit'
      : templateId === 'signal'
      ? 'signal'
      : templateId === 'pixel'
      ? 'pixel'
      : templateId === 'galaxy'
      ? 'galaxy'
      : templateId === 'solar'
      ? 'solar'
      : templateId === 'metro'
      ? 'metro'
      : templateId === 'holo'
      ? 'holo'
      : 'mixtape';
  const folder = zip.folder(folderName);

  const fileList: string[] = ['README.md'];

  if (folder) {
    if (templateId === 'circuit') {
      const circuitSvgs = generateAllCircuitSvgs(config);
      Object.entries(circuitSvgs).forEach(([filename, content]) => {
        folder.file(filename, content);
        fileList.push(`${folderName}/${filename}`);
      });
    } else if (templateId === 'signal') {
      const signalSvgs = generateAllSignalSvgs(config);
      Object.entries(signalSvgs).forEach(([filename, content]) => {
        folder.file(filename, content);
        fileList.push(`${folderName}/${filename}`);
      });
    } else if (templateId === 'pixel') {
      const pixelSvgs = generateAllPixelSvgs(config);
      Object.entries(pixelSvgs).forEach(([filename, content]) => {
        folder.file(filename, content);
        fileList.push(`${folderName}/${filename}`);
      });
    } else if (templateId === 'galaxy') {
      const galaxySvgs = generateAllGalaxySvgs(config);
      Object.entries(galaxySvgs).forEach(([filename, content]) => {
        folder.file(filename, content);
        fileList.push(`${folderName}/${filename}`);
      });
    } else if (templateId === 'solar') {
      const solarSvgs = generateAllSolarSvgs(config);
      Object.entries(solarSvgs).forEach(([filename, content]) => {
        folder.file(filename, content);
        fileList.push(`${folderName}/${filename}`);
      });
    } else if (templateId === 'metro') {
      const metroSvgs = generateAllMetroSvgs(config);
      Object.entries(metroSvgs).forEach(([filename, content]) => {
        folder.file(filename, content);
        fileList.push(`${folderName}/${filename}`);
      });
    } else if (templateId === 'holo') {
      const holoSvgs = generateAllHoloSvgs(config);
      Object.entries(holoSvgs).forEach(([filename, content]) => {
        folder.file(filename, content);
        fileList.push(`${folderName}/${filename}`);
      });
    } else {
      const mixtapeSvgs = generateAllSvgs(config);
      Object.entries(mixtapeSvgs).forEach(([filename, content]) => {
        if (filename === 'spine.svg' && !config.showSpine) return;
        folder.file(filename, content);
        fileList.push(`${folderName}/${filename}`);
      });
    }

    const linkButtons = generateThemeLinkButtons(config);
    folder.file('link-github.svg', linkButtons['link-github.svg']);
    fileList.push(`${folderName}/link-github.svg`);
    if (config.website.trim()) {
      folder.file('link-website.svg', linkButtons['link-website.svg']);
      fileList.push(`${folderName}/link-website.svg`);
    }
  }

  const label =
    templateId === 'circuit'
      ? 'CYBER CIRCUIT'
      : templateId === 'signal'
      ? 'LIVING SIGNAL'
      : templateId === 'pixel'
      ? 'PIXEL STUDIO'
      : templateId === 'galaxy'
      ? 'REPO GALAXY'
      : templateId === 'solar'
      ? 'SOLAR SYSTEM'
      : templateId === 'metro'
      ? 'COMMIT METRO'
      : templateId === 'holo'
      ? 'HOLO CARD'
      : 'MIXTAPE';
  const instructions = `${label} GITHUB PROFILE README — QUICK SETUP
============================================

1. Create (or open) your special GitHub profile repository:
   https://github.com/${config.username || 'your-username'}/${config.username || 'your-username'}
   (Make sure the repository name matches your GitHub username exactly and is Public.)

2. Upload the contents of this archive to the root of that repository:
${fileList.map((f) => `   - ${f}`).join('\n')}

3. Commit & push. Visit https://github.com/${config.username || 'your-username'} to see your animated README live!
`;

  zip.file('SETUP.txt', instructions);

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${config.username || 'profile'}-${folderName}-readme.zip`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadSingleSvg(filename: string, svgContent: string): void {
  const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
