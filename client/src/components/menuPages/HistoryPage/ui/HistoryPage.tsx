import React from "react";
import { historyPeriods } from "../model/historyData";
import "./HistoryPage.css";
import {HistoryPeriod} from "./HistoryPeriod.tsx";

const HistoryPage: React.FC = () => {
  return (
      <section className="history-page">
        <div className="history-page__content">
          <h1>История</h1>

          <div className="history-timeline">
            {historyPeriods.map((period) => (
                <HistoryPeriod key={period.years} period={period} />
            ))}
          </div>
        </div>
      </section>
  );
};

export default HistoryPage;