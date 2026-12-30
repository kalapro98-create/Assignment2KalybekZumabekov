const HttpError = require('./HttpError');
const BASE_URL = 'https://date.nager.at/api/v3/PublicHolidays';
async function fetchHolidays(year) {
  try {
    const response = await fetch(`${BASE_URL}/${year}/KZ`, { signal: AbortSignal.timeout(5000) });
    if (response.status === 204 || response.status === 404) {
      throw new HttpError(404, 'No holiday data for this date');
    }
    if (!response.ok) throw new HttpError(502, 'Holiday service is unavailable');
    return await response.json();
  } catch (err) {
    if (err instanceof HttpError) throw err;
    if (err.name === 'TimeoutError') throw new HttpError(504, 'Holiday service did not respond in time');
    throw new HttpError(502, 'Holiday service is unavailable');
  }
}
async function findHoliday(date) {
  const list = await fetchHolidays(date.slice(0, 4));
  const holiday = list.find((item) => item.date === date);
  return { date, isHoliday: Boolean(holiday), holidayName: holiday?.name ?? null };
}

module.exports = { findHoliday };