import { BrowserRouter } from "react-router-dom";
import AppNavbar from "./components/AppNavbar";
import AppRouter from "./components/AppRouter";
import AppContextWrapper from "./contextApi/AppContextWrapper";

function App() {
  return (
    <AppContextWrapper>
      <BrowserRouter>
        <AppNavbar />
        <AppRouter />
      </BrowserRouter>
    </AppContextWrapper>
  );
}

export default App;
