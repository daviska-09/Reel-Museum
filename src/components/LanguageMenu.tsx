import { Check, Globe } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage, type Lang } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

const LANGUAGES: { code: Lang; name: string }[] = [
  { code: "en", name: "English" },
  { code: "fr", name: "Français" },
  { code: "nl", name: "Nederlands" },
  { code: "es", name: "Español" },
];

interface LanguageMenuProps {
  /** Classes for the globe button (colour, size). */
  triggerClassName?: string;
  /** Classes for the open menu (e.g. a higher z-index above the landing overlay). */
  contentClassName?: string;
  side?: "top" | "bottom";
}

/** A single globe icon that opens a small menu to choose the site language. */
const LanguageMenu = ({ triggerClassName, contentClassName, side = "bottom" }: LanguageMenuProps) => {
  const { lang, setLang } = useLanguage();

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        aria-label="Choose language"
        className={cn(
          "flex items-center gap-1.5 text-xs tracking-widest transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring rounded",
          triggerClassName,
        )}
      >
        <Globe className="w-4 h-4" strokeWidth={1.5} />
        <span>{lang.toUpperCase()}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent side={side} align="end" className={cn("min-w-[9rem]", contentClassName)}>
        {LANGUAGES.map(({ code, name }) => (
          <DropdownMenuItem
            key={code}
            onSelect={() => setLang(code)}
            className="flex items-center justify-between gap-3 text-sm cursor-pointer"
          >
            <span lang={code}>{name}</span>
            {lang === code && <Check className="w-3.5 h-3.5" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageMenu;
