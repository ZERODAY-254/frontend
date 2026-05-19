import Dashboard from "./components/Dashboard";
import Sales from "./components/Sales";
import Customers from "./components/Customers";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/sales"
          element={<Sales />}
        />

        <Route
          path="/customers"
          element={<Customers />}
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;