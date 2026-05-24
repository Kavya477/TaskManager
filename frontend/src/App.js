import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Landing";

function App() {
  const token = localStorage.getItem("token");

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* ✅ DASHBOARD ROUTE */}
        <Route
          path="/dashboard"
          element={
            token ? <Dashboard /> : <Navigate to="/login" />
          }
        />

        {/* ✅ LOGIN */}
        <Route
          path="/login"
          element={
            !token ? <Login /> : <Navigate to="/" />
          }
        />

        {/* ✅ REGISTER */}
        <Route
          path="/register"
          element={
            !token ? <Register /> : <Navigate to="/" />
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;