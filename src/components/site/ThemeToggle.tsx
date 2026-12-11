import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("iceroute-theme");
    const isDark = saved === "dark";
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("iceroute-theme", next ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
      title={dark ? "Light mode" : "Dark mode"}
      className="flex items-center gap-1 rounded-full border border-primary-foreground/30 px-2.5 py-1 text-xs font-semibold text-primary-foreground/90 transition hover:bg-primary-foreground/10"
    >
      {dark ? <Sun className="size-3.5 text-sky" /> : <Moon className="size-3.5 text-sky" />}
      <span>{dark ? "Light" : "Dark"}</span>
    </button>
  );
}