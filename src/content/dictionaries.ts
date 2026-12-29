import { ar } from "./ar";
import { en, type Dictionary } from "./en";
import { fr } from "./fr";
import type { Lang } from "./site";
import { typeset } from "./typography";

export type { Dictionary };

const dictionaries: Record<Lang, Dictionary> = { en: typeset(en), fr: typeset(fr), ar: typeset(ar) };

export const dictionaryOf = (lang: Lang) => dictionaries[lang];
