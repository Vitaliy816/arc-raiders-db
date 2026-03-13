import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Items from "./pages/Items";
import ItemDetail from "./pages/ItemDetail";
import Quests from "./pages/Quests";
import QuestDetail from "./pages/QuestDetail";
import ARCs from "./pages/ARCs";
import Traders from "./pages/Traders";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/items" element={<Items />} />
        <Route path="/items/:id" element={<ItemDetail />} />
        <Route path="/quests" element={<Quests />} />
        <Route path="/quests/:id" element={<QuestDetail />} />
        <Route path="/arcs" element={<ARCs />} />
        <Route path="/traders" element={<Traders />} />
      </Routes>
    </BrowserRouter>
  );
}
