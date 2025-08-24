"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const links = [
  { path: "#home", name: "Home" },
  { path: "#tentang", name: "Tentang" },
  { path: "#layanan", name: "Layanan" },
  { path: "#galeri", name: "Galeri" },
  { path: "#kontak", name: "Kontak" },
];

const Nav = ({ containerStyles, linkStyles, underlineStyles, onNavClick }) => {
  return (
    <nav className={`${containerStyles}`}>
      {links.map((link, index) => {
        const isAnchor = link.path.startsWith("#");

        if (isAnchor) {
          // Anchor scroll
          return (
            <a
              href={link.path}
              key={index}
              className={`relative capitalize ${linkStyles}`}
              onClick={(e) => {
                e.preventDefault();
                const targetId = link.path.replace("#", "");
                const element = document.getElementById(targetId);
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                }
                if (onNavClick) onNavClick();
              }}
            >
              <motion.span
                className={`${underlineStyles} absolute left-0 bottom-0 w-full h-[2px] bg-amber-400`}
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
              {link.name}
            </a>
          );
        } else {
          // Route baru
          return (
            <Link
              href={link.path}
              key={index}
              className={`relative capitalize ${linkStyles}`}
              onClick={onNavClick}
            >
              <motion.span
                className={`${underlineStyles} absolute left-0 bottom-0 w-full h-[2px] bg-amber-400`}
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
              {link.name}
            </Link>
          );
        }
      })}
    </nav>
  );
};

export default Nav;
