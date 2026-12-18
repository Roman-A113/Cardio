type Props = {
    search: string;
    onSearchChange: (v: string) => void;
    specialty: string;
    onSpecialtyChange: (v: string) => void;
    specialties: { id: number; name: string }[];
};

export function DoctorFilters({
                                  search,
                                  onSearchChange,
                                  specialty,
                                  onSpecialtyChange,
                                  specialties,
                              }: Props) {
    return (
        <div className="filters">
            <label className="search-filter">
                <svg
                    width="18" height="18" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
                >
                    <circle cx="11" cy="11" r="8"/>
                    <path d="m21 21-4.35-4.35"/>
                </svg>
                <input
                    type="text"
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="ФИО, должность, отделение"
                    aria-label="Поиск по ФИО, должности или отделению"
                />
            </label>
            <label>
                <select
                    value={specialty}
                    onChange={(e) => onSpecialtyChange(e.target.value)}
                    aria-label="Специальность"
                >
                    <option value="">Все специальности</option>
                    {specialties.map((s) => (
                        <option key={s.id} value={s.name.trim()}>
                            {s.name}
                        </option>
                    ))}
                </select>
            </label>
        </div>
    );
}