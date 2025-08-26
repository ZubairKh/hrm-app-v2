export function simplePolish(text: string): string {
  // Trim extra spaces
  let t = text.replace(/\s+/g, ' ').trim();
  // Capitalize first letter
  t = t.charAt(0).toUpperCase() + t.slice(1);
  // Ensure ending punctuation
  if (!/[.!?]$/.test(t)) t += '.';
  // Minor niceties
  t = t.replace(/\bi\b/g, 'I'); // fix lowercase i
  return t;
}
