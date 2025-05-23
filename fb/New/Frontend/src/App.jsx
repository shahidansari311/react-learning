import { useState, useEffect } from "react";
import "./App.css";
import axios from "axios";

function App() {
  
  const [products,error,loading] =CustomReactQuery('/api/products');

  if (error) {
    return <h1>Something Went Wrong</h1>;
  }

  if(loading){
    return <h1>Loading......</h1>
  }

  return (
    <>
      <h1>API in react</h1>
      <h2>Number of products are : {products.length}</h2>
      {products.map((p) => {
        return (
          <>
            <hr />
            <div key={p.id}>
              <p>Category : {p.category}</p>
              <p>{p.id}</p>
              <p>Name : {p.name}</p>
              <p>Price : {p.price}</p>
            </div>
          </>
        );
      })}
    </>
  );
}

export default App;





const CustomReactQuery=(urlPath)=>{
  const [products, setproducts] = useState([]);
  const [error, seterror] = useState(false);
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    (async () => {
      try {
        setLoading(true)
        seterror(false);
        const response = await axios.get(urlPath);
        setproducts(response.data);
        console.log(response.data);
        setLoading(false)
      } catch (error) {
        seterror(true);
        setLoading(false)
      }
    })();
  }, []);

    return [products,error,loading]
}