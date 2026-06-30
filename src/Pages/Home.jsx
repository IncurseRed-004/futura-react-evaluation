import React from "react";
import Banner from "../components/Banner";
import Products from "./Products";

function Home({ products, search }) {
    return (
        <div>
            <Banner />
            <Products products={products}
            search={search}
             />
        </div>
    )
}
export default Home;