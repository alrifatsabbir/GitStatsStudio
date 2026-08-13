import { getContributionCalendar } from '../../../lib/github.js';
import { checkAllowed, cached, sendSvg, sendErrorSvg } from '../../../lib/helpers.js';

export async function GET(request) {
  const url = new URL(request.url);
  const username = url.searchParams.get('username') || 'alrifatsabbir';
  const options = Object.fromEntries(url.searchParams.entries());

  if (!username) {
    const mod = await import('../../../lib/cards.js');
    const cardsModule = mod.default ?? mod;
    return sendErrorSvg(cardsModule.errorCard('username query param is required', 'Invalid Request', options));
  }

  const allowed = checkAllowed(username);
  if (!allowed.ok) {
    const mod = await import('../../../lib/cards.js');
    const cardsModule = mod.default ?? mod;
    return sendErrorSvg(cardsModule.errorCard(allowed.message, 'Access Denied', options));
  }

  try {
    const data = await cached(`contributions:${username}`, () => getContributionCalendar(username));
    const mod = await import('../../../lib/cards.js');
    const cardsModule = mod.default ?? mod;
    return sendSvg(cardsModule.contributionsCard(data, options));
  } catch (err) {
    const mod = await import('../../../lib/cards.js');
    const cardsModule = mod.default ?? mod;
    return sendErrorSvg(cardsModule.errorCard(err.message, 'Contributions Error', options));
  }
}
