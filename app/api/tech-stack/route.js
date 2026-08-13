import { fetchAsBase64DataUri, sendSvg, sendErrorSvg } from '../../../lib/helpers.js';

export async function GET(request) {
  const url = new URL(request.url);
  const rawIcons = url.searchParams.get('i') || url.searchParams.get('icons') || url.searchParams.get('skills') || 'c,cpp,js,ts,py,rust,react,next,tailwind,nodejs,git,github,vscode,vercel';
  const options = Object.fromEntries(url.searchParams.entries());

  try {
    const skillsList = rawIcons.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);

    // Convert each skill icon from skillicons.dev into Base64 Data URI server-side for safe SVG embedding
    const skillsWithIcons = await Promise.all(
      skillsList.map(async (skill) => {
        const iconUrl = `https://skillicons.dev/icons?i=${skill}&theme=dark`;
        const iconUri = await fetchAsBase64DataUri(iconUrl);
        return { name: skill, iconUri };
      })
    );

    const mod = await import('../../../lib/cards.js');
    const cardsModule = mod.default ?? mod;
    return sendSvg(cardsModule.techStackCard(skillsWithIcons, options));
  } catch (err) {
    const mod = await import('../../../lib/cards.js');
    const cardsModule = mod.default ?? mod;
    return sendErrorSvg(cardsModule.errorCard(err.message, 'Tech Stack Error', options));
  }
}
