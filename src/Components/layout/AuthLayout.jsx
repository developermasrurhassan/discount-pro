import { Outlet } from "react-router";
import Navbar from "../common/Header/Navbar";
import Footer from "../common/Footer";

const AuthLayout = () => {
    return (
        <div>
            <Navbar />
            <Outlet />
            <Footer />
        </div>
    );
};

export default AuthLayout;