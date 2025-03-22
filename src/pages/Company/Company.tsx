import { Outlet } from "react-router-dom";
import Header from "./Header";


const Company = () => {
    return (
        <>
            <section className="w-full h-fit min-h-[100vh] pb-4 bg-blue-200">

                <Header />
                <Outlet />
            </section>
        </>
    )
};

export default Company;
