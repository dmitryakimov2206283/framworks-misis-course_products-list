import './App.css'
import ProductList from './components/ProductList'
import Header from './components/Header'
import { useState } from 'react'

function App() {

  const [products, setProducts] = useState([
    { id: 27, title: "Apple juice", price: 85, inStock: true, rating: 4},
    { id: 68, title: "Banana", price: 67, inStock: true, rating: 5},
    { id: 136, title: "Cookie", price: "Free", inStock: true, rating: 4.2, boughtEmoji: "🍪"},
    { id: 9, title: "Love", price: "Can't be bought", inStock: true, rating: 4.5, cantBeBought: true},
  ])

  return (
    <>
      <Header/>
      <ProductList products={products}/>
    </>
  )
}

export default App
