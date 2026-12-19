import React, { useState } from "react";
import { menuData } from "@/data/MenuData";
import { NavItem } from "./NavItem";
import "./MainNav.css";

const MainNav: React.FC = () => {
    const [openItem, setOpenItem] = useState<string | null>(null);

    return (
        <nav className="main-nav">
            <ul>
                {menuData.map((menuItem) => (
                    <NavItem
                        key={menuItem.title}
                        item={menuItem}
                        isOpen={openItem === menuItem.title}
                        onOpen={setOpenItem}
                        onClose={() => setOpenItem(null)}
                    />
                ))}
            </ul>
        </nav>
    );
};

export default MainNav;