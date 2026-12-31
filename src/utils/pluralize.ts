export function pluralizeRu(
  count: number,
  forms: [one: string, few: string, many: string]
): string {
  const abs = Math.abs(Math.trunc(count));
  const mod100 = abs % 100;
  if (mod100 >= 11 && mod100 <= 19) {
    return forms[2];
  }

  const mod10 = abs % 10;
  if (mod10 === 1) return forms[0];
  if (mod10 >= 2 && mod10 <= 4) return forms[1];
  return forms[2];
}

export function formatReviewsCount(count: number): string {
  return `${count} ${pluralizeRu(count, ["отзыв", "отзыва", "отзывов"])}`;
}

export function toDativeName(name: string): string {
  const trimmed = name.trim();
  const known: Record<string, string> = {
    Дмитрий: "Дмитрию",
    Даниил: "Даниилу",
    Артём: "Артёму",
    Ярослав: "Ярославу",
  };

  if (known[trimmed]) return known[trimmed];
  if (trimmed.endsWith("ий")) return `${trimmed.slice(0, -1)}ю`;
  if (trimmed.endsWith("й") || trimmed.endsWith("ь")) {
    return `${trimmed.slice(0, -1)}ю`;
  }
  if (trimmed.endsWith("а") || trimmed.endsWith("я")) {
    return `${trimmed.slice(0, -1)}е`;
  }
  return `${trimmed}у`;
}
