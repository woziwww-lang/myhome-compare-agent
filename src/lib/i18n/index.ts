import { defaultLocale, type Locale } from "./config";
import { en } from "./dictionaries/en";
import { ja } from "./dictionaries/ja";
import { zh } from "./dictionaries/zh";

const dictionaries = { en, ja, zh };
type Dictionary = typeof en;

export function getDictionary(locale: Locale = defaultLocale): Dictionary {
  const dictionary = dictionaries[locale];
  return dictionary && Object.keys(dictionary).length ? (dictionary as Dictionary) : en;
}

export const copy: Dictionary = getDictionary("en");
