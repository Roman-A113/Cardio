import React from "react";
import { buildHighlightPatterns, buildHighlightTerms } from "../lib/highlight.ts";
import "./SiteSearchHighlight.css";

interface SiteSearchHighlightProps {
    text: string;
    query: string;
}

const SiteSearchHighlight: React.FC<SiteSearchHighlightProps> = ({
                                                                     text,
                                                                     query,
                                                                 }) => {
    const terms = buildHighlightTerms(query);

    if (terms.length === 0) {
        return <>{text}</>;
    }

    const {splitPattern, exactTermPattern} = buildHighlightPatterns(terms);

    return (
        <>
            {text.split(splitPattern).map((part, index) =>
                exactTermPattern.test(part) ? (
                    <mark className="site-search-highlight" key={index}>
                        {part}
                    </mark>
                ) : (
                    part
                ),
            )}
        </>
    );
};

export default SiteSearchHighlight;