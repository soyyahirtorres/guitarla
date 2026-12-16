import { useState } from "react"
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

  const [data, setData] = useState(db)
  const [cart, setCart] = useState([])

  function addToCart(item) {

    const itemExists = cart.findIndex(
      (guitar) => guitar.id === item.id
    )
    if (itemExists >= 0)


      setCart(prevCart => [...prevCart, item])
  }

  return (
    <>
      <Header />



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
