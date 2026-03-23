import ProductCard from "./ProductCard"

function ProductList({ products }) {

    return (
        <>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", textAlign: "center" }}>
                <div style={{ display: "flex", gap: "24px" }}>
                    <span style={{ width: "70px" }}>ID</span>
                    <span style={{ width: "160px" }}>Title</span>
                    <span style={{ width: "100px" }}>Price</span>
                    <span style={{ width: "100px" }}>In stock</span>
                    <span style={{ width: "100px" }}>Rating</span>
                    <span>Buy</span>
                </div>
                <hr style={{ width: "100%" }}/>
                {
                    products?.length === 0
                    ? "Нет продуктов 🥲"
                    : products.map(it =>
                        <ProductCard key={it.id} product={it} />
                    )
                }
                <hr style={{ width: "100%" }}/>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", textAlign: "right" }}>
                    <p>
                        <strong>Всего:</strong> { products.length }
                    </p>
                    <p>
                        <strong>В наличии:</strong> { products.filter(v => v.inStock).length }
                    </p>
                </div>
            </div>
        </>
    )
}

export default ProductList
