import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const ProductEdit = () => {
    const { id } = useParams(); // lấy id từ route /edit/:id
    const navigate = useNavigate();
    const [product, setProduct] = useState({ title: "", price: "", description: "" });
    const [loading, setLoading] = useState(true);
    const apiUrl = "http://localhost:3000/products";

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`${apiUrl}/${id}`);
                if (!res.ok) throw new Error("Sản phẩm không tồn tại");
                const data = await res.json();
                setProduct(data);
            } catch (err) {
                alert(err.message);
                navigate("/"); // trở về trang danh sách nếu lỗi
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { title, price, description } = product;
        if (!title || !price || !description) {
            alert("Vui lòng nhập đầy đủ thông tin.");
            return;
        }

        try {
            const res = await fetch(`${apiUrl}/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title, price, description }),
            });
            if (!res.ok) throw new Error("Cập nhật thất bại");
            const data = await res.json();
            alert(`Cập nhật thành công!\nTên: ${data.title}\nGiá: ${Number(data.price).toLocaleString("vi-VN")} ₫`);
            navigate("/"); // trở về danh sách sản phẩm
        } catch (err) {
            alert(err.message);
        }
    };

    if (loading) return <p>Đang tải...</p>;

    return (
        <div style={{ width: "80%", margin: "20px auto", fontFamily: "Arial, sans-serif" }}>
            <h2>Cập nhật sản phẩm</h2>
            <form onSubmit={handleSubmit} style={{
                border: "1px solid #999",
                padding: "20px",
                borderRadius: "6px",
                backgroundColor: "#f9f9f9"
            }}>
                <label>Tên sản phẩm:</label>
                <input
                    type="text"
                    name="title"
                    value={product.title}
                    onChange={handleChange}
                    required
                    style={{ width: "100%", padding: "8px", marginTop: "5px", borderRadius: "4px", border: "1px solid #ccc" }}
                />

                <label>Giá:</label>
                <input
                    type="text"
                    name="price"
                    value={product.price}
                    onChange={handleChange}
                    required
                    style={{ width: "100%", padding: "8px", marginTop: "5px", borderRadius: "4px", border: "1px solid #ccc" }}
                />

                <label>Mô tả:</label>
                <textarea
                    name="description"
                    rows="4"
                    value={product.description}
                    onChange={handleChange}
                    required
                    style={{ width: "100%", padding: "8px", marginTop: "5px", borderRadius: "4px", border: "1px solid #ccc" }}
                ></textarea>

                <div style={{ marginTop: "20px" }}>
                    <button type="submit" style={{ padding: "8px 15px", borderRadius: "4px", backgroundColor: "#007BFF", color: "white", border: "none", marginRight: "10px" }}>
                        Sửa
                    </button>
                    <button type="button" onClick={() => navigate("/")} style={{ padding: "8px 15px", borderRadius: "4px", backgroundColor: "#6c757d", color: "white", border: "none" }}>
                        Trở lại
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ProductEdit;
