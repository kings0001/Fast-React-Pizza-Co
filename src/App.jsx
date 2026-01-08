import React from 'react'
import pizzaData from './data.js'



function App() {
  return (
    <div className="app">
     <Header/>
     <Menu />
     <Footer />
    </div>
  )
}

function Header() {
  return (
    <header className="header">
      <h1>Fast React Pizza Co.</h1>
    </header>
  )
}

function Menu() {

  const pizzas = pizzaData;
  // const pizzas =[];
  const numpizzas = pizzas.length;
  return (
    <main className="menu">
      <h2 >Our Menu</h2>


     { numpizzas > 0 ? (
       <>
       <p>Authentic Italian cuisine. 6 creative dishes to choose from. All made with organic, local ingredients.</p>
       
      <ul className="pizzas">
        {pizzaData.map((pizza) => (
          <Pizza 
            pizzaObj={pizza} 
            key={pizza.name}
          />
        )
        )}       
      </ul>
      </>
      ) :(<p>We are still working please come back later</p>)}
      </main>
  )
}

function Pizza ({pizzaObj}) {
  console.log(pizzaObj)

  // if (pizzaObj.soldOut) return null ;
  return (
    <li className={`pizza ${pizzaObj.soldOut ? "sold-out" : ""}`}>
     
      <img src={pizzaObj.photoName}  alt={pizzaObj.name} />
       <div>
      <h3>{pizzaObj.name}</h3>
      <p>{pizzaObj.ingredients}</p>
      <span>{pizzaObj.soldOut ? "Sold out" : pizzaObj.price}</span>
      </div>
    </li>
  )
}

function Footer() {

  const hour = new Date().getHours();
  const openHour = 0
  const closeHour = 22
  const isOpen = hour >= openHour && hour <= closeHour;
  console.log(isOpen)
  return (
    <footer className="footer">
      {isOpen ? (
      <Order closeHour={closeHour} />
      ) : (
        <p>We're happy to welcome you between {openHour}:00 and {closeHour}:00</p>
      )}
    </footer>

  )
}
function Order ({closeHour, openHour}) {
  return (
    <div className='order'>

         <p>We're open from {openHour}:00 to {closeHour}:00. come visit us or order online</p>
          <button className='btn'>Order</button>
      </div>
  )
}




export default App