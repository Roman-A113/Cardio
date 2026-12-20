import { useState } from "react";

export function useMissionAccordion() {
    const [openItems, setOpenItems] = useState<Set<number>>(new Set());

    const toggleItem = (index: number) => {
        setOpenItems((prev) => {
            const next = new Set(prev);
            if (next.has(index)) {
                next.delete(index);
            } else {
                next.add(index);
            }
            return next;
        });
    };

    const isOpen = (index: number) => openItems.has(index);

    return { toggleItem, isOpen };
}