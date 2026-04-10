import React, { useEffect, useState } from "react";
import Home from "./components/Home";
import About from "./components/About";
import axios from "axios";

const App = () => {
  const [toggle, settoggle] = useState(false);
  const [Product, setProducts] = useState([]);

  let data = async () => {
    try{
      let res = await axios.get("https://dummyjson.com/products");
    console.log(res);
    setProducts(res.data.products);
    }
    catch{
      console.log(error);
      
    }
  };
  useEffect(() => {
    data();
  }, [toggle]);

  return (
    <div>
      <h1>appp</h1>
      {toggle ? <Home /> : <About />}
      <button
        onClick={() => {
          settoggle((prev) => !prev);
        }}
      >
        change
      </button>

      {Product?.map((elem) => {
        return <h1>{elem.title}</h1>;
      })}
    </div>
  );
};

export default App;
