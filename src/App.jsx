import { Suspense } from 'react'
import './App.css'
import Products from './Components/Countries/Products/Products'

function App() {

  const productsPromise = fetch("https://fakestoreapi.com/products")
  .then(res => res.json())


  return (
    <>
    <Suspense fallback = { <h4>nadir on the go.............</h4>}>
      <Products productsPromise={productsPromise}></Products>
    </Suspense>
 
    </>
  )
}

export default App
