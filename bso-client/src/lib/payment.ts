/** Card-form helpers for the demo checkout. Card details are never sent anywhere. */

export const TEST_CARD = {
  number: "4242 4242 4242 4242",
  expiry: "12/30",
  cvc: "123",
  postcode: "AB1 2CD",
};

export const digitsOnly = (v: string) => v.replace(/\D/g, "");

/** True only for the published test card. Any other number is treated as a real card. */
export const isTestCard = (number: string) => digitsOnly(number) === digitsOnly(TEST_CARD.number);

export function formatCardNumber(v: string) {
  return digitsOnly(v)
    .slice(0, 19)
    .replace(/(.{4})(?=.)/g, "$1 ");
}

export function formatExpiry(v: string) {
  const d = digitsOnly(v).slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
}

/** Luhn checksum, the check every real card number passes. */
export function passesLuhn(number: string) {
  const d = digitsOnly(number);
  if (d.length < 13 || d.length > 19) return false;
  let sum = 0;
  for (let i = 0; i < d.length; i++) {
    let n = Number(d[d.length - 1 - i]);
    if (i % 2 === 1) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
  }
  return sum % 10 === 0;
}

/** `todayKey` is "YYYY-MM-DD"; a card is valid up to and including the end of its expiry month. */
export function expiryProblem(expiry: string, todayKey: string): string | null {
  const m = /^(\d{2})\/(\d{2})$/.exec(expiry);
  if (!m) return "Enter the expiry as MM/YY.";
  const month = Number(m[1]);
  const year = 2000 + Number(m[2]);
  if (month < 1 || month > 12) return "Enter a valid month (01 to 12).";
  const [ty, tm] = todayKey.split("-").map(Number);
  if (todayKey && (year < ty || (year === ty && month < tm))) return "This card has expired.";
  return null;
}

export type CardFields = {
  name: string;
  number: string;
  expiry: string;
  cvc: string;
  postcode: string;
};

export type CardErrors = Partial<Record<keyof CardFields, string>>;

export function validateCard(f: CardFields, todayKey: string): CardErrors {
  const errors: CardErrors = {};
  if (f.name.trim().length < 2) errors.name = "Enter the name on the card.";
  if (!passesLuhn(f.number)) errors.number = "Enter a valid card number.";
  const exp = expiryProblem(f.expiry, todayKey);
  if (exp) errors.expiry = exp;
  if (!/^\d{3,4}$/.test(f.cvc)) errors.cvc = "Enter the 3 or 4 digit security code.";
  if (!/^[A-Za-z0-9 ]{5,8}$/.test(f.postcode.trim())) errors.postcode = "Enter a valid postcode.";
  return errors;
}

export function makeReference() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return `BSO-${out}`;
}
