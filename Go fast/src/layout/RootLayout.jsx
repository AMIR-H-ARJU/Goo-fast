import { Outlet } from "react-router-dom";
import Navbar from "../pages/shared/NavBar";

const RootLayout = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
            
        </div>
    );
};

export default RootLayout;