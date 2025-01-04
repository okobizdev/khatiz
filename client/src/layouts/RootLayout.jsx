import React, { useEffect, Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/shared/header/Header";
import Footer from "../components/shared/footer/Footer";
import "@radix-ui/themes/styles.css";
import { Theme } from "@radix-ui/themes";
import FixedCart from "../components/floatcart/FixedCart";
import ScrollToTop from "react-scroll-to-top";
import whatsAppIcon from "../assets/logos/whatsAppIcon.png";
import MessengerBtn from "../components/MessengerBtn";
import FooterMenu from "../pages/FooterMenu";

const RootLayout = () => {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Loader component
  const Loader = () => (
    <div className="flex justify-center items-center h-screen">
      <div className="rounded-full h-20 w-20 bg-violet-800 animate-ping"></div>
    </div>
  );

  return (
    <div className="font-inter">
      <Theme>
        <div className="fixed right-10 bottom-16 z-50">
          <MessengerBtn />
        </div>

        {location.pathname != "/cart" && <FixedCart />}
        <Header />
        {/* Suspense with a Loader */}
        <Suspense
          fallback={
            <div className="flex justify-center items-center h-screen">
              <div className="rounded-full h-20 w-20 bg-violet-800 animate-ping"></div>
            </div>
          }
        >
          <Outlet />
        </Suspense>
        <Footer />
        <FooterMenu />
      </Theme>
    </div>
  );
};

export default RootLayout;
