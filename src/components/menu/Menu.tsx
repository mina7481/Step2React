import { useNavigate } from "react-router-dom";
import "./Menu.css";
import React, { useState } from "react";

type MenuItem = {
  label: string;
  link: string;
  subItems?: string[];
};

const menuData: MenuItem[] = [
  { label: "خانه", link: "Home" },
  { label: "داشبورد", link: "Dashboard" },
  { label: "مشخصات", subItems: ["نام", "رده سنی", " آدرس"], link: "" },
  { label: "ثبتنام شدگان", link: "" },
  { label: "جدول", link: "" },
  { label: "ثبت نام", link: "login" },
];

const Menu: React.FC = () => {
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleMenu = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const clickHandler = (item: MenuItem) => {
    navigate(`/${item.link}`);
  };

  return (
    <nav className="menu">
      <ul>
        {menuData.map((item, index) => (
          <li key={index} className="menu-item" onClick={()=>clickHandler(item)}>
            <button onClick={() => toggleMenu(index)} className="menu-button">
              {item.label}
            </button>

            {item.subItems && openIndex === index && (
              <ul className="submenu">
                {item.subItems.map((sub, i) => (
                  <li key={i} className="submenu-item" >
                    {sub}
                  </li>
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
