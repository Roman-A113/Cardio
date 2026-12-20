import React from "react";
import type { NewsItem } from "../model/NewsData";

type Props = {
    news: NewsItem;
};

export const NewsCard: React.FC<Props> = ({ news }) => (
    <article className="news-card">
        <div className="news-card-header">
            <h3 className="news-title">{news.title}</h3>
        </div>

        <div className="news-card-body">
            <span className="news-date">{news.date}</span>
            <p className="news-text">{news.text}</p>
            <a href="#" className="news-link">
                Читать далее →
            </a>
        </div>
    </article>
);