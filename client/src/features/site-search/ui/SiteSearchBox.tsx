import React, {useState} from "react";
import {useNavigate} from "react-router-dom";
import {useSiteSearch} from "../model/siteSearch.ts";
import SiteSearchSuggestions from "./SiteSearchSuggestions.tsx";
import "./SiteSearchBox.css";

const SiteSearchBox: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const navigate = useNavigate();
    const searchResults = useSiteSearch(searchQuery);
    const suggestions = searchResults.slice(0, 5);

    const openSearchResults = () => {
        const query = searchQuery.trim();
        if (!query) {
            return;
        }

        setIsSearchOpen(false);
        navigate(`/search?q=${encodeURIComponent(query)}`);
    };

    const submitSearch = (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        openSearchResults();
    };

    return (
        <div
            className="site-search"
            onBlur={(event) => {
                const nextTarget = event.relatedTarget;
                if (
                    !(nextTarget instanceof Node) ||
                    !event.currentTarget.contains(nextTarget)
                ) {
                    setIsSearchOpen(false);
                }
            }}
        >
            <form className="site-search__form" onSubmit={submitSearch}>
                <input
                    type="search"
                    placeholder="Поиск по сайту..."
                    className="site-search__input"
                    value={searchQuery}
                    onChange={(event) => {
                        setSearchQuery(event.target.value);
                        setIsSearchOpen(true);
                    }}
                    onFocus={() => setIsSearchOpen(true)}
                    onKeyDown={(event) => {
                        if (event.key === "Escape") {
                            setIsSearchOpen(false);
                        }
                    }}
                    aria-label="Поиск по разделам и текстам сайта"
                />
                <button type="submit" className="site-search__button" aria-label="Найти">
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M21 21L16.65 16.65"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
            </form>
            {isSearchOpen && searchQuery.trim() && (
                <SiteSearchSuggestions
                    suggestions={suggestions}
                    searchQuery={searchQuery}
                    onSelect={() => setIsSearchOpen(false)}
                    onShowAll={openSearchResults}
                />
            )}
        </div>
    );
};

export default SiteSearchBox;