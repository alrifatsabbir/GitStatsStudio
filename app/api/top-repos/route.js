import { getTopRepos } from '../../../lib/github.js';
import { checkAllowed, cached, sendSvg, sendErrorSvg } from '../../../lib/helpers.js';

export async function GET(request) {
  const url = new URL(request.url);
  const username = url.searchParams.get('username');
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
    const limit = Math.min(6, Math.max(1, parseInt(url.searchParams.get('limit') || '6', 10) || 6));
    const repos = await cached(`top-repos:${username}:${limit}`, () => getTopRepos(username, limit));
    const mod = await import('../../../lib/cards.js');
    const cardsModule = mod.default ?? mod;
    return sendSvg(cardsModule.topReposCard(repos, options));
  } catch (err) {
    const mod = await import('../../../lib/cards.js');
    const cardsModule = mod.default ?? mod;
    return sendErrorSvg(cardsModule.errorCard(err.message, 'Top Repos Error', options));
  }
}
