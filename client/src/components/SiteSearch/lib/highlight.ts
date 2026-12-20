import { normalizeSearchText } from "../lib/normalizeSearchText"

export function buildHighlightTerms(query: string): string[] {
    return normalizeSearchText(query)
        .split(/\s+/)
        .filter(Boolean)
        .sort((left, right) => right.length - left.length);
}

export function buildHighlightPatterns(terms: string[]) {
    const pattern = terms
        .map((term) => term.replace(/е/g, "[её]"))
        .join("|");
    return {
        splitPattern: new RegExp(`(${pattern})`, "giu"),
        exactTermPattern: new RegExp(`^(?:${pattern})$`, "iu"),
    };
}