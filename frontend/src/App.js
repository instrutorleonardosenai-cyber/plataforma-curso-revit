import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "@/pages/Dashboard";
import LessonDetail from "@/pages/LessonDetail";

function App() {
  return (
    <div className="App min-h-screen bg-[#F7FAFC] text-[#1A1A2E]">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/lesson/:id" element={<LessonDetail />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
