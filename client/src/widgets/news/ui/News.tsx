import React from "react";
import { newsData } from "../model/NewsData";
import { NewsCard } from "./NewsCard.tsx";
import "./News.css";

const News: React.FC = () => {
    return (
        <section className="news-section">
            <div className="news-container">
                <h2 className="news-main-title">Новости и события</h2>

                <div className="news-grid">
                    {newsData.map((news) => (
                        <NewsCard key={news.id} news={news} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default News;