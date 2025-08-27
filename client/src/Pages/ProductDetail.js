import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const ProductDetail = () => {
    const { id } = useParams(); // lấy id từ route /detail/:id
    const [product, setProduct] = useState(null);
    const [error, setError] = useState("");
    const apiUrl = "http://localhost:3000/products";

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`${apiUrl}/${id}`);
                if (!res.ok) throw new Error("Sản phẩm không tồn tại");
                const data = await res.json();
                setProduct(data);
            } catch (err) {
                setError(err.message);
            }
        };

        fetchProduct();
    }, [id]);

    const formatPrice = (price) => Number(price).toLocaleString("vi-VN") + " ₫";

    if (error) {
        return (
            <div style={{ width: "80%", margin: "20px auto", fontFamily: "Arial, sans-serif" }}>
                <h2>Chi tiết sản phẩm</h2>
                <p>{error}</p>
                <Link to="/" style={{
                    display: "inline-block",
                    marginTop: "20px",
                    padding: "8px 15px",
                    backgroundColor: "#007BFF",
                    color: "white",
                    borderRadius: "4px",
                    textDecoration: "none",
                }}>Trở lại</Link>
            </div>
        );
    }

    if (!product) return <p>Đang tải...</p>;

    return (
        <div style={{ width: "80%", margin: "20px auto", fontFamily: "Arial, sans-serif" }}>
            <h2>Chi tiết sản phẩm</h2>
            <div style={{
                border: "1px solid #999",
                padding: "20px",
                borderRadius: "6px",
                backgroundColor: "#f9f9f9"
            }}>
                <p><strong>Tên sản phẩm:</strong> {product.title}</p>
                <p><strong>Giá:</strong> <span style={{ fontWeight: "bold", color: "#E53935" }}>{formatPrice(product.price)}</span></p>
                <p><strong>Mô tả:</strong> {product.description}</p>
            </div>
            <Link to="/" style={{
                display: "inline-block",
                marginTop: "20px",
                padding: "8px 15px",
                backgroundColor: "#007BFF",
                color: "white",
                borderRadius: "4px",
                textDecoration: "none",
            }}>Trở lại</Link>
        </div>
    );
};

export default ProductDetail;
