import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from '../store/useTheme';
import type { ThemePreference } from '../store/useTheme';

const SEQUENCE: ThemePreference[] = ['system', 'light', 'dark'];

const ICONS: Record<ThemePreference, typeof Sun> = {
  system: Monitor,
  light: Sun,
  dark: Moon,
};

const LABELS: Record<ThemePreference, string> = {
  system: 'System theme',
  light: 'Light theme',
  dark: 'Dark theme',
};

export default function ThemeToggle() {
  const [theme, setTheme] = useTheme();
  const Icon = ICONS[theme];

  function cycle() {
    const next = SEQUENCE[(SEQUENCE.indexOf(theme) + 1) % SEQUENCE.length];
    setTheme(next);
  }

  return (
    <button
      type="button"
      className="icon-btn"
      onClick={cycle}
      title={`${LABELS[theme]} (click to change)`}
      aria-label={`Theme: ${LABELS[theme]}. Click to switch.`}
    >
      <Icon size={16} aria-hidden="true" />
    </button>
  );
}
