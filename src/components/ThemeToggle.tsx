import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import UISoundManager from '@/lib/audio';

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => {
        setTheme(theme === 'light' ? 'dark' : 'light');
        UISoundManager.playClick();
      }}
      className="theme-toggle-btn rounded-full w-12 h-12 p-0 border-border bg-background transition-colors duration-300 md:hover:bg-foreground md:hover:text-background active:bg-foreground active:text-background active:scale-95"
    >
      {theme === 'light' ? (
        <Moon className="h-4 w-4" />
      ) : (
        <Sun className="h-4 w-4" />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
};

export default ThemeToggle;