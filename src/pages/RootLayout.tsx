import React from "react";
import { Outlet } from "react-router-dom";
// import { url } from "../auth/general-data";
// import { useAuth } from "../services/user/user.service";
// import useForLocation from "../util/hooks/useForLocation";


const RootLayout: React.FC = () => {
//   const { data: auth } = useAuth();
//   const { currentURL } = useForLocation();

//   const isAuthenticated = auth?.isAuthenticated ?? false;

//   useEffect(() => {
//     if (!isAuthenticated) {
//       window.location.replace(url);
//     }
//   }, [isAuthenticated, currentURL]);

  return (
    <>
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default RootLayout;
