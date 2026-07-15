import { useState, useEffect, useRef } from "react";
import {
  Outlet,
  useLocation,
} from "react-router-dom";

import Sidebar from "./Sidebar";

function MainLayout() {
  const [collapsed, setCollapsed] = useState(false);



  const location = useLocation();

  // ref for main scroll container
  const mainRef = useRef(null);

  // scroll to top on route change
  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [location.pathname]);

 

  return (
    <div className="flex h-screen bg-[#f5f7fb] dark:bg-[#0F172A] overflow-hidden">

      <div className="flex w-full pt-[64px]">

        {/* SIDEBAR */}
        <Sidebar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
        />

        {/* MAIN CONTENT */}
        <main
          ref={mainRef}
          className={`
            flex-1
            overflow-y-auto
            bg-[#f5f7fb]
            dark:bg-[#0F172A]
            transition-all duration-300
            smooth-scroll hide-scrollbar
            ${collapsed
  ? "ml-[78px] lg:ml-[84px]"
  : "ml-[220px] lg:ml-[235px] xl:ml-[255px]"
}
          `}
          style={{
            paddingTop: "25.52px",
            paddingLeft: "32.02px",
            paddingRight: "32.02px",
          }}
        >
          <Outlet />
        </main>

      </div>
    </div>
  );
}

export default MainLayout;
