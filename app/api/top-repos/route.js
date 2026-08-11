import { getTopRepos } from '/lib/github.js';
import cards from '/lib/cards.js';
import { checkAllowed, cached, sendSvg } from '/lib/helpers.js';

export async function GET(request) {
  const url = new URL(request.url);
  const username = url.searchParams.get('username');
  const limit = Number(url.searchParams.get('limit')) || 6;
  const options = Object.fromEntries(url.searchParams.entries());

  if (!username) {
    const mod = await import('/lib/cards.js');
    const cardsModule = mod.default ?? mod;
    return sendSvg(cardsModule.errorCard('username query param is required', 'Invalid Request', options));
  }

  const allowed = checkAllowed(username);
  if (!allowed.ok) {
    const mod = await import('/lib/cards.js');
    const cardsModule = mod.default ?? mod;
    return sendSvg(cardsModule.errorCard(allowed.message, 'Access Denied', options));
  }

  try {
    const repos = await cached(`toprepos:${username}:${limit}`, () => getTopRepos(username, limit));
    const mod = await import('/lib/cards.js');
    const cardsModule = mod.default ?? mod;
    return sendSvg(cardsModule.topReposCard(repos, options));
  } catch (err) {
    const mod = await import('/lib/cards.js');
    const cardsModule = mod.default ?? mod;
    return sendSvg(cardsModule.errorCard(err.message, 'Top Repos Error', options));
  }
}
