import { BrowserRouter, Routes, Route } from "react-router-dom";
import DefineProblemPage from "./pages/DefineProblemPage/DefineProblemPage";
import LandingPage from "./pages/LandingPage/LandingPage";
import ApproachPage from "./pages/ApproachPage/ApproachPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/define-problem" element={<DefineProblemPage />} />
        <Route path="/approach" element={<ApproachPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
