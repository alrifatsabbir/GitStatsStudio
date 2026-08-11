import { getRepo } from '/lib/github.js';
import cards from '/lib/cards.js';
import { checkAllowed, cached, sendSvg } from '/lib/helpers.js';

export async function GET(request) {
  const url = new URL(request.url);
  const username = url.searchParams.get('username');
  const repo = url.searchParams.get('repo');
  const options = Object.fromEntries(url.searchParams.entries());

  if (!username || !repo) {
    const mod = await import('/lib/cards.js');
    const cardsModule = mod.default ?? mod;
    return sendSvg(cardsModule.errorCard('Both username and repo query params are required', 'Invalid Request', options));
  }

  const allowed = checkAllowed(username);
  if (!allowed.ok) {
    const mod = await import('/lib/cards.js');
    const cardsModule = mod.default ?? mod;
    return sendSvg(cardsModule.errorCard(allowed.message, 'Access Denied', options));
  }

  try {
    const data = await cached(`pin:${username}:${repo}`, () => getRepo(username, repo));
    const mod = await import('/lib/cards.js');
    const cardsModule = mod.default ?? mod;
    return sendSvg(cardsModule.pinCard(data, options));
  } catch (err) {
    const mod = await import('/lib/cards.js');
    const cardsModule = mod.default ?? mod;
    return sendSvg(cardsModule.errorCard(err.message, 'Repo Pin Error', options));
  }
}
