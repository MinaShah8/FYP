import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Intro from "./components/Start";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import Searchbar from "./components/Searchbar";
import SelectedItems from "./components/SelectedItems";
import AboutUs from "./components/AboutUs";
import Profile from "./components/Profile";
import UrlList from "./components/UrlList";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Intro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/search" element={<Searchbar />} />
        <Route path="/selected-items" element={<SelectedItems />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/urls" element={<UrlList />} />
      </Routes>
    </Router>
  );
}

export default App;
