import type { Authority } from "../model/authoritiesData";
import { AuthorityContactRow } from "./AuthorityContactRow";

type Props = {
    authority: Authority;
};

export function AuthorityCard({ authority }: Props) {
    return (
        <article className="authority-card">
            <h2>{authority.name}</h2>
            {authority.leader && (
                <p className="authority-card__leader">{authority.leader}</p>
            )}
            {authority.address && (
                <address className="authority-card__address">
                    {authority.address}
                </address>
            )}
            <div className="authority-card__contacts">
                {authority.contacts.map((contact) => (
                    <AuthorityContactRow
                        key={`${contact.label}-${contact.value}`}
                        contact={contact}
                    />
                ))}
            </div>
        </article>
    );
}