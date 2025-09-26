"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronDownIcon } from "@heroicons/react/24/solid";
import Image from "next/image";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="w-full mx-auto">
      {/* --- Top Announcement Bar --- */}
      <div className="bg-[#9b858b] text-white text-center py-2 text-sm">
        <p className="m-0 flex justify-center items-center gap-2 font-semibold">
          <span>
            Inscris-toi à la newsletter et sois-sûr de ne rien manquer
          </span>
          <Link href="/contact" className="text-white underline ml-1">
            ici
          </Link>
        </p>
      </div>

      {/* --- Main Navigation --- */}
      <nav className="bg-[#EDEBEC]">
        <div className="container mx-auto px-4 py-4 lg:py-5 flex items-center justify-between">
          {/* --- Logo (Desktop Only) --- */}
          <div className="hidden lg:block">
            <Link href="/" onClick={closeMenu}>
              <Image
                src="/mycolormatch-logo.png"
                width={200}
                height={100}
                alt="logo"
                priority
              />
            </Link>
          </div>

          {/* --- Desktop Nav Links --- */}
          <ul className="hidden lg:flex lg:items-center lg:space-x-6 text-gray-700 text-base">
            <li>
              <Link href="/" className="hover:text-[#3B252C]">
                Blog
              </Link>
            </li>
            <li className="relative group">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-1 hover:text-[#3B252C]"
              >
                <span>Quelle est ta saison ?</span>
                <ChevronDownIcon className="w-4 h-4" />
              </button>
              {dropdownOpen && (
                <ul className="absolute left-0 mt-2 w-44 bg-white border rounded shadow-lg z-50">
                  {["Page 1", "Page 2", "Page 3"].map((page, idx) => (
                    <li key={idx}>
                      <Link
                        href="/"
                        className="block px-4 py-2 hover:bg-gray-100"
                        onClick={() => setDropdownOpen(false)}
                      >
                        {page}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li>
              <Link href="/" className="hover:text-[#3B252C]">
                Newsletter
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:text-[#3B252C]">
                Palettes
              </Link>
            </li>
          </ul>

          {/* --- Desktop Buttons --- */}
          <div className="hidden lg:flex lg:space-x-3 text-sm">
            {[
              { label: "Essayages", primary: false },
              { label: "Réserver ma consultation", primary: false },
              { label: "Test Gratuit", primary: true },
            ].map((btn, idx) => (
              <Link
                key={idx}
                href="/"
                className={`border-2 border-[#3B252C] rounded-md px-4 py-2 duration-300 text-center
                  ${
                    btn.primary
                      ? "bg-[#3B252C] text-white hover:bg-[#3B252C]/90"
                      : "bg-white text-[#3B252C] hover:bg-[#3B252C] hover:text-white"
                  }`}
              >
                {btn.label}
              </Link>
            ))}
          </div>

          {/* --- Mobile Toggle --- */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-gray-700 focus:outline-none"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* --- Mobile Dropdown --- */}
        {menuOpen && (
          <div className="lg:hidden border-t border-gray-200">
            <ul className="flex flex-col px-4 py-3 space-y-2 text-gray-700 text-base">
              <li>
                <Link
                  href="/"
                  onClick={closeMenu}
                  className="block hover:text-[#3B252C]"
                >
                  Blog
                </Link>
              </li>
              <li>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-1 hover:text-[#3B252C]"
                >
                  <span>Quelle est ta saison ?</span>
                  <ChevronDownIcon className="w-4 h-4" />
                </button>
                {dropdownOpen && (
                  <ul className="ml-4 mt-1 border-l border-gray-200 pl-3 space-y-1">
                    {["Page 1", "Page 2", "Page 3"].map((page, idx) => (
                      <li key={idx}>
                        <Link
                          href="/"
                          onClick={() => {
                            closeMenu();
                            setDropdownOpen(false);
                          }}
                          className="block py-1 hover:text-[#3B252C]"
                        >
                          {page}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
              <li>
                <Link
                  href="/"
                  onClick={closeMenu}
                  className="block hover:text-[#3B252C]"
                >
                  Newsletter
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  onClick={closeMenu}
                  className="block hover:text-[#3B252C]"
                >
                  Palettes
                </Link>
              </li>
            </ul>

            <div className="flex flex-col px-4 pt-3 pb-5 space-y-2">
              {[
                { label: "Essayages", primary: false },
                { label: "Réserver ma consultation", primary: false },
                { label: "Test Gratuit", primary: true },
              ].map((btn, idx) => (
                <Link
                  key={idx}
                  href="/"
                  onClick={closeMenu}
                  className={`border-2 border-[#3B252C] rounded-md px-4 py-2 text-center duration-300
                    ${
                      btn.primary
                        ? "bg-[#3B252C] text-white hover:bg-[#3B252C]/90"
                        : "bg-white text-[#3B252C] hover:bg-[#3B252C] hover:text-white"
                    }`}
                >
                  {btn.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
