import { createBrowserRouter } from "react-router-dom";
import LoginPage from "./Pages/Login";
import SignupPage from "./Pages/Signin";
// import ForgotPasswordPage from "./Pages/Forgetpassword";
// import ResetPasswordPage from "./Pages/ChangeResetPassword";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginPage />,
  },
  {
    path: "/signup",
    element: <SignupPage />,
  },
  // {
  //   path: "/forgetpassword",
  //   element: <ForgotPasswordPage />,
  // },
  // {
  //   path: "/resetpassword",
  //   element: <ResetPasswordPage />,
  // },
]);

export default router;
