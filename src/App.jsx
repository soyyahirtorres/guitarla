import { useState, useEffect } from "react"
import Header from "./components/Header"
import Guitar from "./components/Guitar"
//Importar DB
import { db } from "./data/db"


function App() {

  //const [auth, setAuth] = useState(true)3
  //console.log(auth)
  /*const [auth, setAuth] = useState(false)

  useEffect(() => {
    if (auth) {
      console.log(" Autenticado")
    }

  }, [auth])

  setTimeout(() => {
    setAuth(true);
  }, 3000);*/
  const initialCart = () => {
    const localStorageCart = localStorage.getItem('cart')
    return localStorageCart ? JSON.parse(localStorageCart) : []
  }

  const [data] = useState(db)
  const [cart, setCart] = useState(initialCart)
  const MAX_ITEMS = 5;
  const MIN_ITEMS = 1;

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])



  function addToCart(item) {

    const itemExists = cart.findIndex(
      (guitar) => guitar.id === item.id
    )


    if (itemExists >= 0) {
      if (cart[itemExists].quantity >= MAX_ITEMS) return
      const updateCart = [...cart]
      updateCart[itemExists].quantity++
      setCart(updateCart)
    } else {
      item.quantity = 1
      console.log("No existe, agregando...")

      setCart([...cart, item])
    }


  }
  function removeFromCart(id) {
    setCart(prevCart => prevCart.filter(guitar => guitar.id !== id))
  }


  function increaseQuantity(id) {
    const updateCart = cart.map(item => {
      if (item.id === id && item.quantity < MAX_ITEMS) {
        return {
          ...item,
          quantity: item.quantity + 1
        }
      }
      return item
    })
    setCart(updateCart)
  }

  function reduceQuantity(id) {
    const updateCart = cart.map(item => {
      if (item.id === id && item.quantity > MIN_ITEMS) {
        return {
          ...item,
          quantity: item.quantity - 1
        }
      }
      return item
    })

    setCart(updateCart)
  }

  function clearCart() {
    setCart([])
  }




  return (
    <>
      <Header
        cart={cart}
        removeFromCart={removeFromCart}
        increaseQuantity={increaseQuantity}
        reduceQuantity={reduceQuantity}
        clearCart={clearCart}
      />



      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {
            data.map((guitar) => {

              return (
                <Guitar
                  key={guitar.id}
                  guitar={guitar}
                  cart={cart}
                  setCart={setCart}
                  addToCart={addToCart}
                />
              )
            })
          }



        </div>
      </main>


      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">GuitarLA - Todos los derechos Reservados</p>
        </div>
      </footer>
    </>
  )
}

export default App
