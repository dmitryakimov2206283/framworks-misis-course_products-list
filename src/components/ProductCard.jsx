import { useEffect, useState } from "react"
import cursorImage from "../assets/pink-heart.svg"

function ProductCard({ product, onClick }) {

    const [item, setItem] = useState(product)

    return (
        <>
            <div style={{ display: "flex", gap: "24px" }}>
                <p style={{ width: "70px" }}>
                    { item.id }
                </p>
                <p style={{ width: "160px" }}>
                    { item.title }
                </p>
                <p style={{ width: "100px" }}>
                    { item.price }
                </p>
                <p>
                    { item.inStock === true ? "✅" : (item.boughtEmoji ?? "❌")}
                </p>
                <button disabled={ item.cantBeBought === true } 
                        className={ item.cantBeBought === true ? "heart-cursor" : "" }
                        style={{ 
                            marginLeft: "8px"
                        }}
                        onClick={() => {
                            const newItem = { ...item }
                            newItem.inStock = false
                            setItem(newItem)
                        }}>
                    Buy
                </button>
            </div>
        </>
    )
}

export default ProductCard
