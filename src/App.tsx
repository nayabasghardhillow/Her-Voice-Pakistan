import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navigation } from "./components/Navigation";
import { PanicButton } from "./components/PanicButton";
import { Home } from "./views/Home";
import { Rights } from "./views/Rights";
import { Helplines } from "./views/Helplines";
import { Chat } from "./views/Chat";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#fcfdfd] font-sans text-gray-900">
        <Navigation />
        
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rights" element={<Rights />} />
            <Route path="/helplines" element={<Helplines />} />
            <Route path="/chat" element={<Chat />} />
          </Routes>
        </main>

        <PanicButton />
      </div>
    </Router>
  );
}

