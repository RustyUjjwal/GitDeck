import JSZip from 'jszip';
import { MixtapeConfig } from '../types/mixtape';
import { generateAllSvgs } from './svgGenerators';
import { generateAllHoloSvgs } from './holoSvgGenerators';
import { generateAllMetroSvgs } from './metroSvgGenerators';
import { generateAllSolarSvgs } from './solarSvgGenerators';

export function generateReadmeMarkdown(config: MixtapeConfig): string {
  const username = config.username.trim() || 'username';
  const websiteLink = config.website.trim();

  const footerLinks = [
    `[GitHub](https://github.com/${username})`,
    websiteLink ? `[Website](${websiteLink})` : null,
  ]
    .filter(Boolean)
    .join(' · ');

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

<p align="left">
  ${footerLinks}<br />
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

<p align="left">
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

<p align="left">
  ${footerLinks}<br />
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

<p align="left">
  ${footerLinks}<br />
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
    templateId === 'solar'
      ? 'solar'
      : templateId === 'metro'
      ? 'metro'
      : templateId === 'holo'
      ? 'holo'
      : 'mixtape';
  const folder = zip.folder(folderName);

  const fileList: string[] = ['README.md'];

  if (folder) {
    if (templateId === 'solar') {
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
  }

  const label =
    templateId === 'solar'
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
