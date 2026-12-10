import { Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { LiveDataLibrary } from "./pages/LiveDataLibrary";
import { ColorManagement } from "./pages/ColorManagement";
import { TypographyManagement } from "./pages/TypographyManagement";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/library" element={<LiveDataLibrary />} />
      <Route path="/colors" element={<ColorManagement />} />
      <Route path="/typography" element={<TypographyManagement />} />
    </Routes>
  );
}

export default App;
