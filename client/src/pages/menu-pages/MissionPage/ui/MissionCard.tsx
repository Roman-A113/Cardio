import type { MissionItem } from "../model/missionData";

type Props = {
    item: MissionItem;
    index: number;
    isOpen: boolean;
    onToggle: (index: number) => void;
};

export function MissionCard({ item, index, isOpen, onToggle }: Props) {
    const toggleId = `mission-card-toggle-${index}`;
    const bodyId = `mission-card-body-${index}`;

    return (
        <article
            className={`mission-card${isOpen ? " mission-card--open" : ""}`}
        >
            <button
                id={toggleId}
                type="button"
                className="mission-card__toggle"
                aria-expanded={isOpen}
                aria-controls={bodyId}
                onClick={() => onToggle(index)}
            >
                <span className="mission-card__title">{item.title}</span>
                <span className="mission-card__icon" aria-hidden="true">
          <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
            </button>

            <div
                id={bodyId}
                className="mission-card__body"
                role="region"
                aria-labelledby={toggleId}
                aria-hidden={!isOpen}
            >
                <div className="mission-card__body-inner">
                    <p>{item.text}</p>
                </div>
            </div>
        </article>
    );
}