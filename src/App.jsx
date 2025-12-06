import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";     // <-- we will remove this later
import Login from "./pages/Login";
import NewsList from "./pages/NewsList";
import NewsCreate from "./pages/NewsCreate";
import NewsEdit from "./pages/NewsEdit";
import NewsDetail from "./pages/NewsDetail";

function App() {
  return (
    <Router>
      <Routes>
        {/* Homepage = Login */}
        <Route path="/" element={<Login />} />

        <Route path="/news" element={<NewsList />} />
        <Route path="/news/create" element={<NewsCreate />} />
        <Route path="/news/edit/:id" element={<NewsEdit />} />
        <Route path="/news/:id" element={<NewsDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
