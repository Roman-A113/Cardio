import React from "react";
import { Link } from "react-router-dom";
import type {MenuItem} from "@/data/MenuData.ts";

type Props = {
    item: MenuItem;
    isOpen: boolean;
    onOpen: (title: string) => void;
    onClose: () => void;
};

export const NavItem: React.FC<Props> = ({ item, isOpen, onOpen, onClose }) => {
    return (
        <li
            className={`nav-item${isOpen ? " is-open" : ""}`}
            onMouseEnter={() => onOpen(item.title)}
            onMouseLeave={onClose}
        >
            <span className="nav-item__label">{item.title}</span>

            {item.links.length > 0 && (
                <ul className="dropdown">
                    {item.links.map((link) => (
                        <li key={link.title}>
                            {link.path ? (
                                <Link to={link.path} onClick={onClose}>
                                    {link.title}
                                </Link>
                            ) : (
                                <Link
                                    to="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onClose();
                                    }}
                                >
                                    {link.title}
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </li>
    );
};