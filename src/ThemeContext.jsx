import { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [color, setColor] = useState("#4caf50");

  useEffect(() => {
    const saved = localStorage.getItem("themeColor");
    if (saved) setColor(saved);
  }, []);

  const changeThemeColor = (newColor) => {
    setColor(newColor);
    localStorage.setItem("themeColor", newColor);
  };

  return (
    <ThemeContext.Provider value={{ color, changeThemeColor }}>
      <div
        className="app"
        style={{
          backgroundColor: color + "20", // light background
          color: "#222"
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
};