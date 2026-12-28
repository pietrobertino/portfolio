import { Outlet } from "react-router-dom";
import AppHeader from "../components/AppHeader";
import AppFooter from "../components/AppFooter";
import SiteCursor from "../components/SiteCursor";
import ScrollToTop from "../components/ScrollToTop";

export default function DefaultLayout() {
    return (
        <>
            <AppHeader />
            <div className="page-scroll">
                <main>
                    <ScrollToTop />
                    <Outlet />
                </main>
                <AppFooter />
                <SiteCursor />
            </div>
        </>
    )
}