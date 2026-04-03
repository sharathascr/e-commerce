import { createContext, useState } from "react";

export const AppContext = createContext();

function AppContextWrapper({ children }) {
  const [inputValue, setInputValue] = useState("");
  const [cartItems, setCartItems] = useState([]);
  return (
    <AppContext.Provider value={{ inputValue, setInputValue, cartItems, setCartItems }}>
      {children}
    </AppContext.Provider>
  );
}

export default AppContextWrapper;
