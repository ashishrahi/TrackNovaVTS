import { Outlet } from "react-router-dom";
import Header from "./Header";


const Company = () => {
    return (
        <>
            <section className="w-full h-[100vh] bg-blue-200">

                <Header />
                <Outlet />
                <div>i am after outlet</div>
            </section>
        </>
    )
};

export default Company;
