import './Menu.css'
import React, { useState } from "react";


type MenuItem = {
  label: string;
  subItems?: string[];
};

const menuData: MenuItem[] = [
  { label: "خانه" },
  { label: "محصولات", subItems: ["اسامی", "رده سنی", " آدرس"] },
  { label: "درباره ما" },
  { label: "تماس با ما" },
];

const Menu: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleMenu = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <nav className="menu">
      <ul>
        {menuData.map((item, index) => (
          <li key={index} className="menu-item">
            <button onClick={() => toggleMenu(index)} className="menu-button">
              {item.label}
            </button>

            {item.subItems && openIndex === index && (
              <ul className="submenu">
                {item.subItems.map((sub, i) => (
                  <li key={i} className="submenu-item">{sub}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;
