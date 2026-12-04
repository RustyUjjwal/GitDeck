import JSZip from 'jszip';
import { MixtapeConfig } from '../types/mixtape';
import { generateAllSvgs } from './svgGenerators';

export function generateReadmeMarkdown(config: MixtapeConfig): string {
  const username = config.username.trim() || 'username';
  const websiteLink = config.website.trim();

  const footerLinks = [
    `[GitHub](https://github.com/${username})`,
    websiteLink ? `[Website](${websiteLink})` : null,
  ]
    .filter(Boolean)
    .join(' · ');

  const spineLine = config.showSpine
    ? `\n  <img src="./mixtape/spine.svg" alt="Tracklist Spine" width="100%" /><br /><br />`
    : '';

  return `<p align="center">
  <img src="./mixtape/cassette-hero.svg" alt="${config.displayName} Mixtape Cassette" width="100%" /><br /><br />
  <img src="./mixtape/liner-notes.svg" alt="${config.displayName} Liner Notes" width="100%" /><br /><br />
  <img src="./mixtape/tracks.svg" alt="Side B — The Tracks" width="100%" /><br /><br />${spineLine}
  <img src="./mixtape/genres.svg" alt="Genres Language Breakdown" width="100%" /><br /><br />
  <img src="./mixtape/equalizer.svg" alt="Equalizer 52 Weeks Activity" width="100%" />
</p>

<p align="left">
  ${footerLinks}<br />
  <sub>Mixtape · tracks are my repos, plays are stars</sub>
</p>
`;
}

export async function downloadMixtapeZip(config: MixtapeConfig): Promise<void> {
  const zip = new JSZip();
  const svgs = generateAllSvgs(config);
  const readme = generateReadmeMarkdown(config);

  zip.file('README.md', readme);

  const folder = zip.folder('mixtape');
  if (folder) {
    Object.entries(svgs).forEach(([filename, content]) => {
      if (filename === 'spine.svg' && !config.showSpine) return;
      folder.file(filename, content);
    });
  }

  const instructions = `MIXTAPE GITHUB PROFILE README — QUICK SETUP
============================================

1. Create (or open) your special GitHub profile repository:
   https://github.com/${config.username || 'your-username'}/${config.username || 'your-username'}
   (Make sure the repository name matches your GitHub username exactly and is Public.)

2. Upload the contents of this archive to the root of that repository:
   - README.md
   - mixtape/cassette-hero.svg
   - mixtape/liner-notes.svg
   - mixtape/tracks.svg
   - mixtape/spine.svg
   - mixtape/genres.svg
   - mixtape/equalizer.svg

3. Commit & push. Visit https://github.com/${config.username || 'your-username'} to see your animated Cassette Mixtape README live!
`;

  zip.file('SETUP.txt', instructions);

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${config.username || 'mixtape'}-github-readme.zip`;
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
