import ProductCard from "./ProductCard"

function ProductList({ products }) {

    return (
        <>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", textAlign: "center" }}>
                <div style={{ display: "flex", gap: "24px" }}>
                    <span style={{ width: "70px" }}>ID</span>
                    <span style={{ width: "160px" }}>Title</span>
                    <span style={{ width: "100px" }}>Price</span>
                    <span>In stock</span>
                    <span>Buy</span>
                </div>
                <hr style={{ width: "100%" }}/>
                {
                    products.map(it =>
                        <ProductCard key={it.id} product={it} />
                    )
                }
            </div>
        </>
    )
}

export default ProductList
