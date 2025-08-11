import logo from './logo.svg';
import './App.css';
import axios from 'axios';
import { useEffect, useState } from 'react';

function App() {
  const [productName, setProductName] = useState("");
  const[products, setProducts] = useState([]);

  console.log(products, "products");

  const handleClick = (e) =>{
  
  }

  const fetchData = async () =>{
    try {
      const reponse = await axios.get("https://fakestoreapi.com/products");
      setProducts(reponse.data);
    } catch(error){
      console.log("Error fetch data", error);
    }
  };

  useEffect(()=>{
    fetchData();
  },
  [productName])

  return(
    <div>
      <input
          type="text"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
      />

      {products.map((product)=>(
        <div key={product.id}
        className='product'
        >
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <p>Price: ${product.price}</p>
          <img src={product.img} alt={product.title}/>

        </div>
      ))}

    </div>
  );
}

export default App;