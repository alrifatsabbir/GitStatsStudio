import cardsModule from '../../../lib/cards.js';
import { getStreakStats } from '../../../lib/github.js';
import { checkAllowed, cached, sendSvg, sendErrorSvg } from '../../../lib/helpers.js';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const url = new URL(request.url);
  const username = url.searchParams.get('username');
  const options = Object.fromEntries(url.searchParams.entries());

  if (!username) {
    return sendErrorSvg(cardsModule.errorCard('username query param is required', 'Invalid Request', options));
  }

  const allowed = checkAllowed(username);
  if (!allowed.ok) {
    return sendErrorSvg(cardsModule.errorCard(allowed.message, 'Access Denied', options));
  }

  try {
    const streak = await cached(`streak:${username}`, () => getStreakStats(username));
    return sendSvg(cardsModule.streakCard(streak, username, options));
  } catch (err) {
    return sendErrorSvg(cardsModule.errorCard(err.message, 'Streak Error', options));
  }
}
