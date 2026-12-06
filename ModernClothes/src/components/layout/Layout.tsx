import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnnouncementBar } from "./AnnouncementBar";
import { Navbar } from "./Navbar";
import { NavDrawer } from "./NavDrawer";
import { SearchOverlay } from "./SearchOverlay";
import { CartDrawer } from "./CartDrawer";
import { Footer } from "./Footer";
import { OpeningAnimation } from "./OpeningAnimation";
import { BackToTop } from "../common/BackToTop";
import { ToastViewport } from "../ui/ToastViewport";
import { QuickViewModal } from "../product/QuickViewModal";
import { VariantModal } from "../product/VariantModal";
import { useUiStore } from "../../store/uiStore";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [pathname]);
  return null;
}

/** Closes transient panels whenever the route changes. */
function CloseOnNavigate() {
  const { pathname } = useLocation();
  useEffect(() => {
    const ui = useUiStore.getState();
    ui.setNavOpen(false);
    ui.closeQuickView();
  }, [pathname]);
  return null;
}

export function Layout() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[110] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary">
        Lewati ke konten utama
      </a>
      <ScrollToTop />
      <CloseOnNavigate />
      <AnnouncementBar />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <NavDrawer />
      <SearchOverlay />
      <CartDrawer />
      <QuickViewModal />
      <VariantModal />
      <ToastViewport />
      <BackToTop />
      <OpeningAnimation />
    </>
  );
}
