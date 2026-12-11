import { Link, useLocation } from "react-router-dom";
import { socialLinks } from "../data/social";

export default function Footer() {
  const location = useLocation();
  const isTr = location.pathname.startsWith("/tr");
  const prefix = isTr ? "/tr" : "";

  return (
    <footer className="mt-12 border-t border-white/10 bg-iyigray py-10">
      <div className="container mx-auto px-4 text-center">
        <ul className="flex justify-center gap-6 mb-6" aria-label="IYI Studios on social media">
          {socialLinks.map(({ name, href, Icon, className, iconClass }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`IYI Studios on ${name}`}
                className={`${className} block rounded-lg p-2.5 transition-colors duration-300`}
              >
                <Icon className={iconClass} />
              </a>
            </li>
          ))}
        </ul>
        <nav aria-label="Footer navigation" className="mb-6 flex flex-wrap justify-center gap-x-2 text-sm font-semibold text-gray-300">
          <Link to={`${prefix}/press`} className="tap-target px-3 hover:text-white transition-colors">
            {isTr ? "Basın Kiti" : "Press Kit"}
          </Link>
          <Link to={`${prefix}/creators`} className="tap-target px-3 hover:text-white transition-colors">
            {isTr ? "İçerik Üreticileri" : "Creators"}
          </Link>
          <Link to={`${prefix}/devlog`} className="tap-target px-3 hover:text-white transition-colors">
            {isTr ? "Geliştirici Günlüğü" : "Devlog"}
          </Link>
          <Link to={`${prefix}/links`} className="tap-target px-3 hover:text-white transition-colors">
            {isTr ? "Bağlantılar" : "Links"}
          </Link>
        </nav>
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} IYI Studios. {isTr ? "Tüm hakları saklıdır." : "All rights reserved."} <br />
          <span className="text-xs italic">
            {isTr ? "Ruh ve atmosfere sahip bağımsız oyunlar." : "Indie games with soul and atmosphere."}
          </span>
        </p>
        <div className="mt-2 text-xs text-gray-400">
          <a href="/privacy-policies/" className="tap-target px-3 underline decoration-gray-600 underline-offset-4 hover:text-white">
            {isTr ? "Gizlilik Politikaları" : "Privacy Policies"}
          </a>
        </div>
      </div>
    </footer>
  );
}
