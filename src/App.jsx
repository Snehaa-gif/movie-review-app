import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import HomePage from "./pages/HomePage.jsx";
import MovieDetailsPage from "./pages/MovieDetailsPage.jsx";
import MyRatingsPage from "./pages/MyRatingsPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

/** App shell: top navigation plus the page for the current URL */
function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movie/:id" element={<MovieDetailsPage />} />
          <Route path="/my-ratings" element={<MyRatingsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        Movie data from the OMDb API. Your ratings are saved in this browser.
      </footer>
    </div>
  );
}

export default App;
