export function normalizeIndianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  let national = digits;
  if (national.startsWith('91') && national.length === 12) {
    national = national.slice(2);
  } else if (national.startsWith('0') && national.length === 11) {
    national = national.slice(1);
  }
  return /^[6-9]\d{9}$/.test(national) ? national : null;
}

export function formatIndianPhone(national: string): string {
  return `+91 ${national.slice(0, 5)} ${national.slice(5)}`;
}
