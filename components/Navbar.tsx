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
    title: "Factory Spaces",
    href: "/factory-spaces",
  },
  {
    title: "Signage & Facade",
    href: "/signage-facade",
  },
  {
    title: "Custom Kiosks",
    href: "/kiosks",
  },
   {
    title: "Commercial Interiors",
    href: "/commercial-interiors",
  },
  {
    title: "Retail Displays",
    href: "/retail-displays",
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

          <div className={styles.dropdown}>
            <button
              type="button"
              className={styles.dropdownButton}
              aria-haspopup="true"
            >
              What We Do

              <span className={styles.chevron}>⌄</span>
            </button>

            <div className={styles.dropdownMenu}>
              {/* <div className={styles.dropdownLabel}>
                <span>Our Expertise</span>

                <i>✦</i>
              </div> */}

              <div className={styles.dropdownLinks}>
                {services.map((service, index) => (
                  <Link href={service.href} key={service.title}>
                    {/* <small>0{index + 1}</small> */}

                    <span>{service.title}</span>

                    <i> </i>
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

          <i> </i>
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
            <small>01</small>

            <strong>Home</strong>

            <span> </span>
          </Link>

          <button
            type="button"
            className={styles.mobileServicesButton}
            onClick={() =>
              setMobileServicesOpen((previous) => !previous)
            }
            aria-expanded={mobileServicesOpen}
          >
            <small>02</small>

            <strong>What We Do</strong>

            <span>{mobileServicesOpen ? "−" : "+"}</span>
          </button>

          <div
            className={`${styles.mobileServices} ${
              mobileServicesOpen ? styles.mobileServicesOpen : ""
            }`}
          >
            {services.map((service, index) => (
              <Link
                href={service.href}
                key={service.title}
                onClick={closeMenu}
              >
                <small>0{index + 1}</small>

                <span>{service.title}</span>

                <i> </i>
              </Link>
            ))}
          </div>

          <Link
            href="/about"
            onClick={closeMenu}
            className={styles.mobileMainLink}
          >
            <small>03</small>

            <strong>About</strong>

            <span> </span>
          </Link>

          <Link
            href="/awards"
            onClick={closeMenu}
            className={styles.mobileMainLink}
          >
            <small>04</small>

            <strong>Awards</strong>

            <span> </span>
          </Link>

          <Link
            href="/career"
            onClick={closeMenu}
            className={styles.mobileMainLink}
          >
            <small>05</small>

            <strong>Career</strong>

            <span> </span>
          </Link>

          <Link
            href="/contact"
            onClick={closeMenu}
            className={styles.mobileContact}
          >
            <strong>Let&apos;s Talk</strong>

            <span>und</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}