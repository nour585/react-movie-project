import React, { createContext, useState } from "react";

export const mySettings = createContext();

export const AppSettings = ({ children }) => {
  const [theme, setTheme] = useState("light");
  const [lang, setLang] = useState("ar");

  const changetheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const changelang = (e) => {
    setLang(e.target.value);
  };

  return (
    <mySettings.Provider value={{ theme, changetheme, lang, changelang }}>
      {children}
    </mySettings.Provider>
  );
};

// مش ضروري قوي دلوقتي، بس لو حابة تستخدمي الـ Consumer بدل الـ useContext
export const AppSettingsConsumer = mySettings.Consumer;
