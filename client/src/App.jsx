import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import HomePage from "./pages/HomePage.jsx";
import ViewProductPage from "./pages/ViewProductPage.jsx";
import { UserDataProvider } from "./context/UserData.jsx";

function App() {
  return (
    <div className="App">
      <Router>
        <UserDataProvider>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/product/view/:id" element={<ViewProductPage />} />
          </Routes>
        </UserDataProvider>
      </Router>
    </div>
  );
}

export default App;
