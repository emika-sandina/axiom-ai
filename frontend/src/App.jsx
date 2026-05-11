import { BrowserRouter, Routes, Route } from "react-router-dom";
import DefineProblemPage from "./pages/DefineProblemPage/DefineProblemPage";
import LandingPage from "./pages/LandingPage/LandingPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/define-problem" element={<DefineProblemPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
