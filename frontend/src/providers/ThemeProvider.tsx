import React, { createContext, useState, useContext, ReactNode } from 'react';
import { useColorScheme } from 'react-native';

interface Theme {
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  accent: string;
  accentSecondary: string;
  border: string;
  success: string;
  danger: string;
}

export const lightTheme: Theme = {
  background: '#F8F9FA',
  surface: '#FFFFFF',
  text: '#212529',
  textSecondary: '#6C757D',
  accent: '#0D6EFD',
  accentSecondary: '#6610F2',
  border: '#DEE2E6',
  success: '#198754',
  danger: '#DC3545',
};

export const darkTheme: Theme = {
  background: '#121212',
  surface: '#1E1E1E',
  text: '#F8F9FA',
  textSecondary: '#ADB5BD',
  accent: '#0D6EFD',
  accentSecondary: '#6610F2',
  border: '#343A40',
  success: '#198754',
  danger: '#DC3545',
};

interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: darkTheme,
  isDark: true,
  toggleTheme: () => {},
});

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const systemColorScheme = useColorScheme();
  const [isDark, setIsDark] = useState<boolean>(systemColorScheme === 'dark');

  const toggleTheme = () => setIsDark(!isDark);

  const theme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
