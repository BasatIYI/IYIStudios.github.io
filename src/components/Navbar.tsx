import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CloseIcon, GamepadIcon, MenuIcon } from "./icons";
import { responsive } from "../images";

const textLink = (active: boolean) =>
  `rounded-full px-3 py-2 text-sm font-bold tracking-wide uppercase transition-colors ${
    active ? "bg-white/10 text-white" : "text-gray-300 hover:bg-white/5 hover:text-white"
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isTr = location.pathname.startsWith("/tr");

  const links = isTr
    ? [
        { to: "/tr/gokboru", label: "Gökbörü" },
        { to: "/tr/games", label: "Oyunlar" },
        { to: "/tr#about", label: "Hakkımızda" },
        { to: "/tr#contact", label: "Basın / İletişim" },
      ]
    : [
        { to: "/gokboru", label: "Gökbörü" },
        { to: "/games", label: "Games" },
        { to: "/#about", label: "About" },
        { to: "/#contact", label: "Press / Contact" },
      ];

  // Language switch targets
  const normalizedPath = location.pathname === "/" ? "" : location.pathname.replace(/\/+$/, "");
  const targetTr = isTr
    ? location.pathname
    : normalizedPath === ""
      ? "/tr"
      : `/tr${normalizedPath}`;
  const targetEn = !isTr
    ? location.pathname
    : normalizedPath === "/tr"
      ? "/"
      : normalizedPath.replace(/^\/tr/, "") || "/";

  // Close the mobile menu after navigating or on Esc.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav
      aria-label="Main"
      className="sticky top-0 z-50 border-b border-white/10 bg-iyiblack/80 px-4 py-3 backdrop-blur-md supports-[backdrop-filter]:bg-iyiblack/70"
    >
      <div className="container mx-auto flex justify-between items-center">
        <Link
          to={isTr ? "/tr" : "/"}
          className="flex items-center gap-3 text-2xl font-bold tracking-tighter text-white hover:text-gray-300 transition group"
        >
          <img
            {...responsive("/media/branding/companylogo.png", "40px")}
            width={40}
            height={40}
            alt="IYI Studios Logo"
            className="w-10 h-10 object-contain brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity"
          />
          <span>IYI Studios</span>
        </Link>

        <div className="hidden md:flex items-center gap-4">
          <ul className="flex items-center gap-2">
            {links.map(({ to, label }) => (
              <li key={to}>
                {to === "/games" || to === "/tr/games" ? (
                  <NavLink
                    to={to}
                    className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-full hover:from-blue-600 hover:to-purple-600 text-gray-200 hover:text-white transition-all duration-300 shadow-lg hover:shadow-blue-500/20 group/nav"
                  >
                    <GamepadIcon className="w-4 h-4 motion-safe:group-hover/nav:animate-bounce" />
                    <span className="text-sm font-bold tracking-wide uppercase">{label}</span>
                  </NavLink>
                ) : to.includes("#") ? (
                  <Link to={to} className={textLink(false)}>
                    {label}
                  </Link>
                ) : (
                  <NavLink to={to} className={({ isActive }) => textLink(isActive)}>
                    {label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>

          {/* Language Switcher */}
          <div className="flex items-center border border-gray-700/80 rounded-full p-0.5 bg-gray-900/60 text-xs font-bold text-gray-300">
            <Link
              to={targetEn}
              className={`px-2.5 py-1 rounded-full transition-all ${
                !isTr ? "bg-blue-600 text-white shadow-sm" : "hover:text-white"
              }`}
              aria-label="Switch to English"
            >
              EN
            </Link>
            <Link
              to={targetTr}
              className={`px-2.5 py-1 rounded-full transition-all ${
                isTr ? "bg-blue-600 text-white shadow-sm" : "hover:text-white"
              }`}
              aria-label="Türkçe sürümüne geç"
            >
              TR
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {/* Mobile Language Switcher */}
          <div className="flex items-center border border-gray-700/80 rounded-full p-0.5 bg-gray-900/60 text-xs font-bold text-gray-300">
            <Link
              to={targetEn}
              className={`flex min-h-[36px] min-w-[40px] items-center justify-center rounded-full px-2.5 ${!isTr ? "bg-blue-600 text-white" : "text-gray-300"}`}
              aria-label="Switch to English"
              aria-current={!isTr ? "true" : undefined}
            >
              EN
            </Link>
            <Link
              to={targetTr}
              className={`flex min-h-[36px] min-w-[40px] items-center justify-center rounded-full px-2.5 ${isTr ? "bg-blue-600 text-white" : "text-gray-300"}`}
              aria-label="Türkçe sürümüne geç"
              aria-current={isTr ? "true" : undefined}
            >
              TR
            </Link>
          </div>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-lg text-gray-200 hover:bg-white/10"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <ul
        id="mobile-menu"
        hidden={!open}
        className="md:hidden container mx-auto mt-4 flex-col gap-1 border-t border-gray-800 pt-4 [&:not([hidden])]:flex"
      >
        {links.map(({ to, label }) => (
          <li key={to}>
            <Link
              to={to}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-base font-bold tracking-wide uppercase text-gray-200 hover:bg-white/5 hover:text-white"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
