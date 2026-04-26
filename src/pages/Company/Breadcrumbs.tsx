import { Breadcrumbs, Link, Typography } from "@mui/material";
import { Link as RouterLink, useLocation } from "react-router-dom";

const BreadcrumbsComponent = () => {
    const location = useLocation();
    const pathnames = location.pathname.split("/").filter((x) => x);

    return (
        <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
            {/* Home Link */}
            <Link component={RouterLink} to="/company/list" color="inherit" underline="hover">
                Company
            </Link>

            {/* Dynamically generated breadcrumb links */}
            {pathnames.map((value, index) => {
                const to = `/${pathnames.slice(0, index + 1).join("/")}`;
                const isLast = index === pathnames.length - 1;

                return isLast ? (
                    <Typography key={to} color="text.primary">
                        {value.charAt(0).toUpperCase() + value.slice(1)}
                    </Typography>
                ) : (
                    <Link key={to} component={RouterLink} to={to} color="inherit" underline="hover">
                        {value.charAt(0).toUpperCase() + value.slice(1)}
                    </Link>
                );
            })}
        </Breadcrumbs>
    );
};

export default BreadcrumbsComponent;
