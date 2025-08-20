import React, { useState } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { Outlet } from "react-router-dom";
import Header from "../components/header/Header";
import Sidebar from "../components/sidebar/Sidebar";
// import { url } from "../auth/general-data";
// import { useAuth, useUserDetails } from "../services/user/user.service";
// import useForLocation from "../util/hooks/useForLocation";
// import useGlobalValueStore from "../util/hooks/useGlobalValueStore";

const RootLayout: React.FC = () => {
  const [isPinned, setIsPinned] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  // const { currentURL } = useForLocation();
  // const { data: auth, isPending: isPendingToken, isFetching: isFetchingToken } = useAuth();
  // const { accessToken } = auth || {};
  // const {
  //   data: loggedInUserData,
  //   isSuccess,
  //   isPending: isPendingUserDetails,
  //   isFetching: isFetchingUserDetails
  // } = useUserDetails(accessToken);


  // const { setGlobalValues } = useGlobalValueStore();
  // const isAuthenticated = auth?.isAuthenticated ?? false;

  // useEffect(() => {
  //   if (!isAuthenticated) {
  //     window.location.replace(url);
  //   }

  //   if (isAuthenticated && isSuccess) {
  //     setGlobalValues({ userDetails: loggedInUserData })
  //   }
  // }, [isAuthenticated, currentURL, isSuccess, loggedInUserData]);

  const expanded = isPinned || isHovered;

  const handleToggle = () => {
    setIsPinned(!isPinned);
  };


  // const isLoading =
  //   isPendingToken ||
  //   isFetchingToken ||
  //   isPendingUserDetails ||
  //   isFetchingUserDetails ||
  //   isPendingStudent;

  // if (isLoading) {
  //   return <DashboardSkeleton />; // one consistent skeleton
  // }

  return (
    <>
      <div style={{}} className="min-h-screen relative">
        <div className="w-full sticky top-0 z-50 bg-white shadow-sm">
          <Header />
        </div>

        <div
          className={`fixed top-[72px] left-0  z-40  bg-white shadow-md  "
          }`}
        >
          <div className="absolute top-[137px] -translate-y-1/2 right-[-12px] z-50">
            <button onClick={handleToggle} className="bg-white text-gray-600  rounded-full p-1 shadow-lg border border-gray-200 cursor-pointer">
              {expanded ? <IoIosArrowBack /> : <IoIosArrowForward />}
            </button>
          </div>
          <div onMouseEnter={() => !isPinned && setIsHovered(true)} onMouseLeave={() => !isPinned && setIsHovered(false)}>
            <div className={`transition-all duration-300   ${expanded ? "w-[220px]" : "w-[60px]"}`}>
              <Sidebar expanded={expanded} />
            </div>
          </div>
        </div>

        <main
          className="ml-[60px]"
          style={{
            padding: "20px",
            minHeight: "calc(100vh - 64px)",
          }}
        >
          <Outlet />
        </main>
      </div>
    </>

  );
};

export default RootLayout;
