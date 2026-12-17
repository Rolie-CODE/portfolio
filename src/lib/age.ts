// Ghana is on UTC all year, so UTC dates match the local birthday.
const BIRTH = { year: 2004, month: 5, day: 10 };

export function getAge(now = new Date()) {
  const month = now.getUTCMonth() + 1;
  const hadBirthday =
    month > BIRTH.month ||
    (month === BIRTH.month && now.getUTCDate() >= BIRTH.day);
  return now.getUTCFullYear() - BIRTH.year - (hadBirthday ? 0 : 1);
}
