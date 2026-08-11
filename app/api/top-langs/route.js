import { getTopLanguages } from '/lib/github.js';
import cards from '/lib/cards.js';
import { checkAllowed, cached, sendSvg } from '/lib/helpers.js';

export async function GET(request) {
  const url = new URL(request.url);
  const username = url.searchParams.get('username');
  const exclude_repo = url.searchParams.get('exclude_repo') || '';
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

  const exclude = exclude_repo.split(',').filter(Boolean);
  try {
    const langs = await cached(`langs:${username}:${exclude.join(',')}`, () => getTopLanguages(username, exclude));
    const mod = await import('/lib/cards.js');
    const cardsModule = mod.default ?? mod;
    return sendSvg(cardsModule.topLangsCard(langs, options));
  } catch (err) {
    const mod = await import('/lib/cards.js');
    const cardsModule = mod.default ?? mod;
    return sendSvg(cardsModule.errorCard(err.message, 'Languages Error', options));
  }
}
