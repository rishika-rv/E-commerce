import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();
   const [added, setAdded] = useState(false);


  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then(setProduct);
  }, [id]);

  function handleAddToCart(){
    dispatch(addToCart({ ...product, quantity: quantity }))
    setAdded(true);
    

  }

  return (
    <div className="product-detail-container">
      <h2>{product.title}</h2>
      <img src={product.image} alt={product.title} width={200} />
      <p>{product.description}</p>
      <p>Price: ₹ {product.price}</p>


        <select value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}>
          <option>1</option>
          <option>2</option>
          <option>3</option>
          <option>4</option>
          <option>5</option>
        </select>

      <button onClick={() => handleAddToCart()}> {added ? "Added!" : "Add to Cart"} </button>
    </div>
  );
}
