import type { HistoryPeriodItem } from "../model/historyData";

type Props = {
    period: HistoryPeriodItem;
};

export function HistoryPeriod({ period }: Props) {
    return (
        <article className="history-period">
            <header className="history-period__header">
                <span className="history-period__years">{period.years}</span>
                <h2>{period.title}</h2>
            </header>

            {period.paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
            ))}

            {period.highlight && (
                <p className="history-period__highlight">{period.highlight}</p>
            )}
        </article>
    );
}