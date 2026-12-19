import { NavLink } from "react-router-dom";
import { useT } from "@/contexts/LanguageContext";
import LanguageMenu from "@/components/LanguageMenu";

const Header = () => {
  const t = useT();

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-sm">
      <div className="flex items-center justify-between px-6 md:px-10 py-3 md:py-5 overflow-x-hidden">
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-1 md:gap-x-8 text-sm tracking-wide">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `whitespace-nowrap ${isActive ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground transition-colors"}`
            }
          >
            {t.nav.mainArchive}
          </NavLink>
          <NavLink
            to="/lace-archive"
            className={({ isActive }) =>
              `whitespace-nowrap ${isActive ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground transition-colors"}`
            }
          >
            {t.nav.laceArchive}
          </NavLink>
          <NavLink
            to="/explored"
            className={({ isActive }) =>
              `whitespace-nowrap ${isActive ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground transition-colors"}`
            }
          >
            {t.nav.explored}
          </NavLink>
          <NavLink
            to="/field-notes"
            className={({ isActive }) =>
              `whitespace-nowrap ${isActive ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground transition-colors"}`
            }
          >
            {t.nav.fieldNotes}
          </NavLink>
          <a
            href="https://daviska-09.github.io/reel-lab/"
            className="whitespace-nowrap text-muted-foreground hover:text-foreground transition-colors"
          >
            {t.nav.reelLab}
          </a>
        </nav>
        <LanguageMenu triggerClassName="text-muted-foreground hover:text-foreground" />
      </div>
    </header>
  );
};

export default Header;
