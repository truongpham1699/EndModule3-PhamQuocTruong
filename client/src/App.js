import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductList from "./Pages/ProductList";
import ProductDetail from "./Pages/ProductDetail";
import ProductEdit from "./Pages/ProductEdit";
import ProductAdd from "./Pages/ProductAdd";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<ProductList />} />
                <Route path="/detail/:id" element={<ProductDetail />} />
                <Route path="/edit/:id" element={<ProductEdit />} />
                <Route path="/add/" element={<ProductAdd />} />
            </Routes>
        </Router>
    );
}

export default App;
