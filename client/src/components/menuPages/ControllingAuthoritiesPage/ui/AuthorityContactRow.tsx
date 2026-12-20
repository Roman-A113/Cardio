import type {AuthorityContact} from "../model/authoritiesData";
import {getContactHref} from "../model/authoritiesData";

type Props = {
    contact: AuthorityContact;
};

export function AuthorityContactRow({contact}: Props) {
    return (
        <div className="authority-contact" key={`${contact.label}-${contact.value}`}>
            <span className="authority-contact__label">{contact.label}</span>
            <a href={getContactHref(contact)}>{contact.value}</a>
            {contact.note && (
                <span className="authority-contact__note">{contact.note}</span>
            )}
        </div>
    );
}