import React from "react";
import {Link , Outlet} from "react-router-dom";
const Product = () => {
    return (
        <>
            <div className="flex justify-center gap-24 text-3xl p-5 font-bold">
                <Link to="/products/men">Men's</Link>
                <Link to="/products/women">Women's</Link>
            </div>
            <Outlet />
        </>
    );
};

export default Product;
