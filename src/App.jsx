import './App.css'
import ProductList from './components/ProductList'
import Header from './components/Header'
import { useState } from 'react'

function App() {

  const [products, setProducts] = useState([
    { id: 27, title: "Apple juice", price: "85 USD", inStock: true},
    { id: 68, title: "Banana", price: "67 USD", inStock: true},
    { id: 136, title: "Cookie", price: "Free", inStock: true, boughtEmoji: "🍪"},
    { id: 9, title: "Love", price: "Can't be bought", inStock: true, cantBeBought: true},
  ])

  return (
    <>
      <Header/>
      <ProductList products={products}/>
    </>
  )
}

export default App
