import { createBrowserRouter } from "react-router-dom";
import OAuth2RedirectHandler from "../../auth/OAuth2RedirectHandler";
import RootLayout from "../../pages/RootLayout";
import HomePage from "../../pages/home/HomePage";
import ManageCoursePlanPage from "../../pages/manage-course-plan/ManageCoursePlanPage";

export const Routes = createBrowserRouter([
  {
    path: "/login/oauth2/code/alumni",
    element: <OAuth2RedirectHandler />
  },
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "/manage-course-plan",
        element: <ManageCoursePlanPage />
      }
    ]
  }
]);
