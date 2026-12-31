import { BrowserRouter, Routes, Route } from "react-router-dom";
import DefineProblemPage from "./pages/DefineProblemPage/DefineProblemPage";
import LandingPage from "./pages/LandingPage/LandingPage";
import ApproachPage from "./pages/ApproachPage/ApproachPage";
import CodePage from "./pages/CodePage/CodePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/define-problem" element={<DefineProblemPage />} />
        <Route path="/approach" element={<ApproachPage />} />
        <Route path="/code" element={<CodePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
