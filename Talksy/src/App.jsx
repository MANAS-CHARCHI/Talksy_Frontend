import "./App.css";
import { AuthProvider } from "./Context/AuthContext";
import { RouterProvider } from "react-router-dom";
import router from "./router";

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;
