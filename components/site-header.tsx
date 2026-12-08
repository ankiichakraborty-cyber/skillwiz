"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

// Logo from the assessment email – save "SVG File- logo.svg" as
// public/images/logo.svg
const LOGO_SRC = "/images/logo.png";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

function Logo() {
  return (
    <span className="flex items-center gap-2 rounded-full bg-white pl-2 pr-4 py-1.5 shadow-sm">
      <Image
        src={LOGO_SRC}
        alt=""
        width={44}
        height={44}
        priority
        unoptimized
        className="h-8 md:h-9 w-auto"
      />
      <span className="flex flex-col leading-none">
        <span className="text-lg md:text-xl font-extrabold">
          <span className="text-[#00418d]">Skill</span>
          <span className="text-[#f73e5d]">Kwiz</span>
        </span>
        <span className="text-[10px] md:text-[11px] text-gray-500">
          How much do you know?
        </span>
      </span>
    </span>
  );
}

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const linkClass = (href: string) =>
    `relative group py-4 px-2 md:px-3 lg:px-4 text-sm lg:text-base transition-all ${
      pathname === href ? "text-yellow-400 font-semibold" : "text-white"
    }`;

  return (
    <header className="w-full fixed top-0 left-0 z-50">
      <nav className="relative w-full md:w-11/12 lg:w-4/5 xl:w-3/5 mx-auto bg-[#335f92] text-white rounded-b-3xl shadow-md">
        <div className="flex items-center gap-2 px-4 py-2 min-h-[64px] md:min-h-[72px]">
          {/* Logo – visible on every screen size */}
          <Link href="/" aria-label="SkillKwiz home" className="shrink-0">
            <Logo />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:justify-center md:flex-1">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className={linkClass(l.href)}>
                <span>{l.label}</span>
                <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </div>

          {/* Sign Up (desktop) */}
          <Link
            href="/services?mode=signup"
            className="hidden md:inline-flex shrink-0 items-center rounded-full bg-[#f73e5d] px-5 py-2 text-sm font-medium text-white hover:bg-opacity-90 transition"
          >
            Sign Up
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden ml-auto text-white focus:outline-none z-20 p-2"
            onClick={() => setIsMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation – drops down BELOW the bar so the logo stays visible */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col items-center pb-4 border-t border-white/20 animate-in slide-in-from-top-2 fade-in duration-200">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`py-3 text-lg w-full text-center ${
                  pathname === l.href ? "text-yellow-400 font-semibold" : "text-white"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/services?mode=signup"
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 rounded-full bg-[#f73e5d] px-8 py-2 font-medium text-white"
            >
              Sign Up
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
