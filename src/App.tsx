import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import WardrobePage from "./pages/WardrobePage";
import TryOnPage from "./pages/TryOnPage";
import SettingsPage from "./pages/SettingsPage";
const App = () => (
<BrowserRouter basename={import.meta.env.BASE_URL}>
<Routes>
<Route path="/" element={<Index />} />
<Route path="/wardrobe" element={<WardrobePage />} />
<Route path="/try-on" element={<TryOnPage />} />
<Route path="/settings" element={<SettingsPage />} />
</Routes>
</BrowserRouter>
);
export default App;


