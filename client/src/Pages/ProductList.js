import React, { useEffect, useState } from "react";

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const apiUrl = "http://localhost:3000/products";

    const fetchProducts = async () => {
        try {
            const res = await fetch(apiUrl);
            const data = await res.json();
            setProducts(data);
        } catch (err) {
            console.error("Lỗi khi lấy dữ liệu:", err);
        }
    };

    const deleteProduct = async (id) => {
        if (window.confirm("Bạn có chắc muốn xoá sản phẩm này không?")) {
            try {
                const res = await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
                if (res.ok) {
                    alert("Xoá thành công!");
                    fetchProducts();
                } else {
                    alert("Xoá thất bại!");
                }
            } catch (err) {
                console.error(err);
            }
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const formatPrice = (price) => Number(price).toLocaleString("vi-VN");

    return (
        <div style={{ width: "90%", margin: "20px auto", fontFamily: "Arial, sans-serif" }}>
            <h2 style={{ textAlign: "left" }}>Danh sách sản phẩm</h2>

            <div style={{ textAlign: "left", marginBottom: "10px" }}>
                <a
                    href="/add"
                    style={{
                        display: "inline-block",
                        padding: "8px 12px",
                        backgroundColor: "#4CAF50",
                        color: "white",
                        borderRadius: "4px",
                        textDecoration: "none",
                    }}
                >
                    Thêm mới
                </a>
            </div>  

            <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px", textAlign: "center" }}>
                <thead>
                <tr style={{ backgroundColor: "#f2f2f2" }}>
                    <th style={{ border: "1px solid #999", padding: "8px 12px" }}>STT</th>
                    <th style={{ border: "1px solid #999", padding: "8px 12px" }}>Tên sản phẩm</th>
                    <th style={{ border: "1px solid #999", padding: "8px 12px" }}>Mô tả</th>
                    <th style={{ border: "1px solid #999", padding: "8px 12px", textAlign: "left" }}>Giá</th>
                    <th style={{ border: "1px solid #999", padding: "8px 12px" }}>Hành động</th>
                </tr>
                </thead>
                <tbody>
                {products.map((product, index) => (
                    <tr key={product.id}>
                        <td style={{ border: "1px solid #999", padding: "8px 12px" }}>{index + 1}</td>
                        <td style={{ border: "1px solid #999", padding: "8px 12px", textAlign: "left" }}>
                            <a href={`/detail/${product.id}`}>{product.title}</a>
                        </td>
                        <td style={{ border: "1px solid #999", padding: "8px 12px", textAlign: "left" }}>{product.description}</td>
                        <td style={{ border: "1px solid #999", padding: "8px 12px", textAlign: "left" }}>{formatPrice(product.price)}</td>
                        <td style={{ border: "1px solid #999", padding: "8px 12px" }}>
                            <button
                                onClick={() => deleteProduct(product.id)}
                                style={{
                                    marginRight: "5px",
                                    padding: "5px 10px",
                                    borderRadius: "4px",
                                    backgroundColor: "#E53935",
                                    color: "white",
                                    border: "none",
                                }}
                            >
                                Xoá
                            </button>
                            <a
                                href={`/edit/${product.id}`}
                                style={{
                                    padding: "5px 10px",
                                    borderRadius: "4px",
                                    backgroundColor: "#007BFF",
                                    color: "white",
                                    textDecoration: "none",
                                }}
                            >
                                Sửa
                            </a>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};

export default ProductList;
