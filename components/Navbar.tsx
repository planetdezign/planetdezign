"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import styles from "./Navbar.module.css";

const services = [
  {
    title: "Retail Projects",
    href: "/retail-projects",
  },
  {
    title: "Signage & Facade",
    href: "/signage-facade",
  },
  {
    title: "Retail Displays",
    href: "/retail-displays",
  },
  {
    title: "Custom Kiosks",
    href: "/kiosks",
  },
  {
    title: "Commercial Spaces",
    href: "/commercial-spaces",
  },
  {
    title: "Factory Spaces",
    href: "/factory-spaces",
  },
  
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={styles.navbar}>
        {/* LOGO */}
        <Link href="/" className={styles.logo} onClick={closeMenu}>
          <Image
            src="/logo/planet-dezign.png"
            alt="Planet Dezign"
            width={220}
            height={90}
            priority
          />
        </Link>

        {/* DESKTOP NAV */}
        <nav className={styles.desktopNav}>
          <Link href="/" className={styles.navLink}>
            Home
          </Link>

         <div
  className={styles.dropdown}
  onMouseLeave={(event) => {
    if (event.currentTarget.contains(document.activeElement)) {
      (document.activeElement as HTMLElement).blur();
    }
  }}
>
            <button
              type="button"
              className={styles.dropdownButton}
              aria-haspopup="true"
            >
              What We Do
            </button>

            <div className={styles.dropdownMenu}>
              <div className={styles.dropdownLinks}>
               {services.map((service) => (
  <Link
    href={service.href}
    key={service.title}
    onClick={(event) => {
      event.currentTarget.blur();
    }}
  >
    <span>{service.title}</span>
  </Link>
))}
              </div>
            </div>
          </div>

          <Link href="/about" className={styles.navLink}>
            About
          </Link>

          <Link href="/awards" className={styles.navLink}>
            Awards
          </Link>

          <Link href="/career" className={styles.navLink}>
            Career
          </Link>
        </nav>

        {/* CONTACT */}
        <Link href="/contact" className={styles.contactButton}>
          <span>Let&apos;s Talk</span>
        </Link>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>

          <i
            className={`${styles.menuDot} ${
              menuOpen ? styles.menuDotActive : ""
            }`}
          />
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`${styles.mobileMenu} ${
          menuOpen ? styles.mobileMenuOpen : ""
        }`}
      >
        <nav>
          <Link
            href="/"
            onClick={closeMenu}
            className={styles.mobileMainLink}
          >
            <strong>Home</strong>
          </Link>

          {/* WHAT WE DO */}
          <button
            type="button"
            className={styles.mobileServicesButton}
            onClick={() =>
              setMobileServicesOpen((previous) => !previous)
            }
            aria-expanded={mobileServicesOpen}
          >
            <strong>What We Do</strong>

            <span>{mobileServicesOpen ? "−" : "+"}</span>
          </button>

          {/* SERVICES */}
          <div
            className={`${styles.mobileServices} ${
              mobileServicesOpen ? styles.mobileServicesOpen : ""
            }`}
          >
            {services.map((service) => (
              <Link
                href={service.href}
                key={service.title}
                onClick={closeMenu}
              >
                <span>{service.title}</span>
              </Link>
            ))}
          </div>

          <Link
            href="/about"
            onClick={closeMenu}
            className={styles.mobileMainLink}
          >
            <strong>About</strong>
          </Link>

          <Link
            href="/awards"
            onClick={closeMenu}
            className={styles.mobileMainLink}
          >
            <strong>Awards</strong>
          </Link>

          <Link
            href="/career"
            onClick={closeMenu}
            className={styles.mobileMainLink}
          >
            <strong>Career</strong>
          </Link>

          <Link
            href="/contact"
            onClick={closeMenu}
            className={styles.mobileContact}
          >
            <strong>Let&apos;s Talk</strong>

            <span>↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}