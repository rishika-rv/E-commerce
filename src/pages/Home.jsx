import { useEffect, useState } from "react";
import {  useNavigate } from "react-router-dom";

export default function Home() {

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState("");

  const navigate =useNavigate();

  useEffect(() => {

    fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data =>setProducts(data));

    fetch("https://fakestoreapi.com/products/categories")
    .then(res => res.json())
    .then(data=>setCategories(data));
  }, []);

  console.log(products);
  console.log(categories);

  function handleDetail(id){
     window.open(`/product/${id}`);
  }

  const handleCategory = async (cat) => {
    setSelectedCat(cat);
    if (cat === "") {
      const res = await fetch("https://fakestoreapi.com/products");
      const data= await res.json()
      setProducts(data)

    } else
       {
      const res = await fetch(`https://fakestoreapi.com/products/category/${cat}`);
      const data=await res.json()
      setProducts(data)
    }
  };

  return (
   <div className="home-container">
      <div className="sidebar">
        <h3>Categories</h3>
        
        {categories.map(cat => (
          <div >
            <input
              type="radio"
              name="category"
              checked={selectedCat === cat}
              onChange={() => handleCategory(cat)}
            /> {cat}
          </div>
        ))}
      </div>

      {selectedCat && (<button onClick={() => handleCategory("")
         }>Clear Filter</button>
        )}
         <br />
         <br />



      <div className="product-grid" >
        <h3>Products </h3>
         
        {products.map(product=> (
          <div key={product.id} >
            <img src={product.image} alt="image" width={100} />
            <p>{product.title}</p>
            <p>₹{product.price}</p>
             <button onClick={()=>handleDetail(product.id)}>View detail </button>
          </div>
        ))}
      </div>


    </div>
  );
}