import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import { createContext } from "react";

import HomePage from "./pages/HomePage.jsx";
import ViewProductPage from "./pages/ViewProductPage.jsx";
import AppHeader from "./components/AppHeader.jsx";

export const dataPost = createContext({}) 

function App() {
  const userData = {
    username: "John",
    avatar: "https://placedog.net/100/100",
    level: "platinum",
  };

  


  return (
    <dataPost.Provider value={userData}>
      <div className="App">
        <Router>
          <AppHeader/>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/product/view/:id" element={<ViewProductPage />} />
          </Routes>
        </Router>
      </div>
    </dataPost.Provider>
  );
}

export default App;
