import React from "react";
import { Link } from "react-router-dom";
import SiteSearchHighlight from "./SiteSearchHighlight.tsx";

type Suggestion = {
    path: string;
    title: string;
    section: string;
    snippet: string;
};

type Props = {
    suggestions: Suggestion[];
    searchQuery: string;
    onSelect: () => void;
    onShowAll: () => void;
};

const SiteSearchSuggestions: React.FC<Props> = ({
                                                    suggestions,
                                                    searchQuery,
                                                    onSelect,
                                                    onShowAll,
                                                }) => {
    if (suggestions.length === 0) {
        return (
            <div
                className="site-search__suggestions"
                role="region"
                aria-label="Подходящие разделы"
                aria-live="polite"
            >
                <p className="site-search__empty">
                    Ничего не найдено. Попробуйте другое слово.
                </p>
            </div>
        );
    }

    return (
        <div
            className="site-search__suggestions"
            role="region"
            aria-label="Подходящие разделы"
            aria-live="polite"
        >
            <p className="site-search__label">Подходящие разделы</p>
            <ul>
                {suggestions.map((result) => (
                    <li key={result.path}>
                        <Link to={result.path} onClick={onSelect}>
              <span className="site-search__icon" aria-hidden="true">
                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                </svg>
              </span>
                            <span className="site-search__suggestion-text">
                <strong>{result.title}</strong>
                <small>{result.section}</small>
                <span className="site-search__snippet">
                  <SiteSearchHighlight
                      text={result.snippet}
                      query={searchQuery}
                  />
                </span>
              </span>
                            <span className="site-search__arrow" aria-hidden="true">
                →
              </span>
                        </Link>
                    </li>
                ))}
            </ul>
            <button
                className="site-search__all"
                type="button"
                onClick={onShowAll}
            >
                Показать все результаты
                <span aria-hidden="true">→</span>
            </button>
        </div>
    );
};

export default SiteSearchSuggestions;