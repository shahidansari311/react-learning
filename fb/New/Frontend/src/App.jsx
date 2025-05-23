import { useState, useEffect } from "react";
import "./App.css";
import axios from "axios";

function App() {
  // const [products,error,loading] =CustomReactQuery('/api/products');

  const [products, setproducts] = useState([]);
  const [error, seterror] = useState(false);
  const [loading, setLoading] = useState(false);
  const [search, setsearch] = useState("");

  // const urlPath='/api/products';

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      (async () => {
        try {
          setLoading(true);
          seterror(false);
          const response = await axios.get("/api/products?search=" + search, {
            signal: controller.signal,
          });
          setproducts(response.data);
          console.log(response.data);
          setLoading(false);
        } catch (error) {
          if (axios.isCancel(error)) {
            console.log("request cancelled", error.message);
            return;
          }
          seterror(true);
          setLoading(false);
        }
      })();
    }, 1000);

    //cleanup code
    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [search]);

  if (error) {
    return <h1>Something Went Wrong</h1>;
  }

  if (loading) {
    return <h1>Loading......</h1>;
  }

  return (
    <>
      {/* {loading && <h1>Loading....</h1>}
      {error && <h1>Something went wrong</h1>}
       */}
      <h1>API in react</h1>

      <input
        type="text"
        value={search}
        onChange={(e) => setsearch(e.target.value)}
        placeholder="Search"
      />
      <h2>Number of products are : {products.length}</h2>

      <hr />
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

// const CustomReactQuery=(urlPath)=>{
//   const [products, setproducts] = useState([]);
//   const [error, seterror] = useState(false);
//   const [loading, setLoading] = useState(false)

//   useEffect(() => {
//     (async () => {
//       try {
//         setLoading(true)
//         seterror(false);
//         const response = await axios.get(urlPath);
//         setproducts(response.data);
//         console.log(response.data);
//         setLoading(false)
//       } catch (error) {
//         seterror(true);
//         setLoading(false)
//       }
//     })();
//   }, []);

//     return [products,error,loading]
// }
