export const readPageText = (root: HTMLElement) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const textParts: string[] = [];
    let node = walker.nextNode();

    while (node) {
        const text = node.textContent?.replace(/\s+/g, " ").trim();
        if (text) {
            textParts.push(text);
        }
        node = walker.nextNode();
    }

    return textParts.join(" ");
};