import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="fixed top-4 right-4 z-[80] w-11 h-11 bg-primary text-primary-foreground border-3 border-primary shadow-[4px_4px_0px_0px_#C8FF00] hover:shadow-[2px_2px_0px_0px_#C8FF00] hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center justify-center"
    >
      {resolvedTheme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
