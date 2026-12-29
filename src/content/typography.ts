/** Keeps French punctuation, amounts and percentages from being cut from their word at the end of a line. */
const keepTogether = (text: string) =>
  text
    .replace(/ ([?!:;»])/g, "\u00a0$1")
    .replace(/« /g, "«\u00a0")
    .replace(/(\d) %/g, "$1\u00a0%")
    .replace(/(\d) (?=\d{3})/g, "$1\u00a0")
    .replace(/(MAD|DH) (?=\d)/g, "$1\u00a0")
    .replace(/(\d) (?=(million|DH|درهم|ملايين|مليون))/g, "$1\u00a0");

/** Applies it to every string of a language file. */
export function typeset<T>(value: T): T {
  if (typeof value === "string") return keepTogether(value) as T;
  if (Array.isArray(value)) return value.map(typeset) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, typeset(item)])) as T;
  }
  return value;
}
