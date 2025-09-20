import { useState } from 'react';
import './App.css';

function App() {

  const user = 'Marioneta';
const [nombre, setNombre] =useState('Mary')


    return (

    <section className='container'>
      <div>
      <h1> E-Commerce {nombre}</h1>
      <h2>Hello {user}</h2>
      <div className='cards'>
      <div className='producto1'>Producto1</div>
      <div className='producto2'>Producto2</div>
      <div className='producto3'>Producto3</div>
      </div>
      <div className='largo'>
        <h3><p>Lorem, ipsum dolor.</p></h3>
        <div className='cards'>
        <div><p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae.</p></div>
       <div><p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p></div>
       </div>
      </div>
      </div>
    </section> 

  );

}

export default App;
