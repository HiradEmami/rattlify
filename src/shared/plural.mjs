// plural('ru', 3, { one: 'очко', few: 'очка', many: 'очков', other: 'очка' }): the right form for a number.
// English needs only one and other. Which forms a language has: https://www.unicode.org/cldr/charts/latest/supplemental/language_plural_rules.html
export function plural(lang, n, forms) {
  return forms[new Intl.PluralRules(lang).select(n)] ?? forms.other;
}
