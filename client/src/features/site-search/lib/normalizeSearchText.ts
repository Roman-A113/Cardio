export const normalizeSearchText = (value: string) =>
    value
        .toLocaleLowerCase("ru-RU")
        .replace(/ё/g, "е")
        .replace(/[^a-zа-я0-9]+/g, " ")
        .trim();

