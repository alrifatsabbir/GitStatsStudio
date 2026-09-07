import cardsModule from '../../../lib/cards.js';
import { sendSvg, sendErrorSvg } from '../../../lib/helpers.js';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const url = new URL(request.url);
  const options = Object.fromEntries(url.searchParams.entries());

  try {
    const rawLines = url.searchParams.get('lines') || 'Building Next-Gen Web Experiences;Full-Stack Engineer & Designer;Open Source Builder';
    const lines = rawLines
      .split(/[;\n\r]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    return sendSvg(cardsModule.typingCard(lines, options));
  } catch (err) {
    return sendErrorSvg(cardsModule.errorCard(err.message, 'Typing Banner Error', options));
  }
}
