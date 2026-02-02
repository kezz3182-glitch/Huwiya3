"use client";

import { useParams } from "next/navigation";
import { useState } from "react";

const allProducts = [
  {
    id: 1,
    name: "Huwiya Basic Hoodie – Black",
    price: "600 EGP",
    color: "#111111",
    images: ["/products/1.jpg","/products/2.jpg","/products/3.jpg","/products/4.jpg","/products/5.jpg","/products/6.jpg"]
  },
  {
    id: 7,
    name: "Huwiya Basic Hoodie – White",
    price: "600 EGP",
    color: "#ffffff",
    images: ["/products/7.jpg","/products/8.jpg","/products/9.jpg","/products/10.jpg"]
  },
  {
    id: 11,
    name: "Huwiya Basic Hoodie – Blue Gray",
    price: "600 EGP",
    color: "#7b8a9b",
    images: ["/products/11.jpg","/products/12.jpg","/products/13.jpg","/products/14.jpg","/products/15.jpg"]
  },
];

export default function ProductPage() {
  const params = useParams();
  const slugParam = Array.isArray(params.id) ? params.id[0] : params.id;
  const productId = parseInt(slugParam || "1");

  const product = allProducts.find(p => p.id === productId);
  const [mainImageIndex, setMainImageIndex] = useState(0);
  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState("");

  if(!product) return <p>Product not found</p>;

  const mainImage = product.images[mainImageIndex];

  const nextImage = () => setMainImageIndex((mainImageIndex + 1) % product.images.length);
  const prevImage = () => setMainImageIndex((mainImageIndex - 1 + product.images.length) % product.images.length);

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingIndex = cart.findIndex((item:any)=> item.id===product.id && item.size===size);
    if(existingIndex !== -1){
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({ id:product.id, name:product.name, price:product.price, size, quantity, image:mainImage });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    setAddedMessage("Product added to cart ✅");
    setTimeout(()=>setAddedMessage(""), 2000);
  }

  return (
    <main style={{ padding:"40px 20px", maxWidth:"1100px", margin:"0 auto", fontFamily:"Inter, sans-serif" }}>
      <h1 style={{ textAlign:"center", fontSize:"38px", fontWeight:700, marginBottom:"40px" }}>{product.name}</h1>

      <div style={{ display:"flex", flexDirection:"row", flexWrap:"wrap", gap:"40px", justifyContent:"center" }}>

        {/* Images Section */}
        <div style={{ textAlign:"center", flex:1, minWidth:"320px", position:"relative" }}>
          <img src={mainImage} alt={product.name} style={{ width:"100%", maxWidth:"450px", height:"auto", borderRadius:"12px", objectFit:"cover" }}/>

          {/* Navigation Buttons */}
          <button onClick={prevImage} style={navButtonStyleLeft}>‹</button>
          <button onClick={nextImage} style={navButtonStyleRight}>›</button>

          {/* Thumbnails */}
          <div style={{ display:"flex", gap:"10px", marginTop:"15px", justifyContent:"center", flexWrap:"wrap" }}>
            {product.images.map((img,i)=>(
              <img key={i} src={img} alt={product.name} onClick={()=>setMainImageIndex(i)}
                style={{
                  width:"60px", height:"60px", objectFit:"cover", borderRadius:"6px", cursor:"pointer",
                  border: mainImageIndex===i ? "2px solid #111" : "1px solid #ccc"
                }}/>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div style={{ flex:1, minWidth:"320px", display:"flex", flexDirection:"column", gap:"20px" }}>
          <p style={{ fontSize:"22px", fontWeight:"700" }}>Price: {product.price}</p>

          {/* Color Display */}
          <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
            <span style={{ fontWeight:500 }}>Color:</span>
            <div style={{ width:"28px", height:"28px", borderRadius:"50%", background:product.color, border:"1px solid #ccc" }}/>
          </div>

          {/* Size Selection */}
          <div style={{ display:"flex", alignItems:"center", gap:"10px", flexWrap:"wrap" }}>
            <span style={{ fontWeight:500 }}>Size:</span>
            {["M","L","XL","2XL"].map(s=>(
              <button key={s} onClick={()=>setSize(s)} 
                style={{
                  padding:"8px 16px",
                  border: size===s ? "2px solid #111" : "1px solid #ccc",
                  borderRadius:"8px",
                  background: size===s ? "#111" : "#fff",
                  color: size===s ? "#fff" : "#111",
                  cursor:"pointer",
                  fontWeight:500
                }}>{s}</button>
            ))}
          </div>

          {/* Quantity */}
          <div>
            <label style={{ fontWeight:500 }}>
              Quantity: 
              <input type="number" min={1} value={quantity} onChange={e=>setQuantity(Number(e.target.value))}
                style={{ marginLeft:"10px", width:"70px", padding:"6px", borderRadius:"6px", border:"1px solid #ccc" }}/>
            </label>
          </div>

          {/* Add to Cart */}
          <button onClick={addToCart} style={{ padding:"14px 28px", background:"#111", color:"#fff", border:"none", borderRadius:"10px", cursor:"pointer", fontWeight:600, marginTop:"10px" }}>
            Add to Cart
          </button>

          {addedMessage && <p style={{color:"#007700", marginTop:"10px", fontWeight:500}}>{addedMessage}</p>}
        </div>

      </div>
    </main>
  );
}

/* Navigation button styles */
const navButtonStyleLeft: React.CSSProperties = {
  position: "absolute",
  top: "50%",
  left: 0,
  transform: "translateY(-50%)",
  background: "#111",
  color: "#fff",
  border: "none",
  borderRadius: "50%",
  width: 36,
  height: 36,
  cursor: "pointer",
  fontSize: 20
};

const navButtonStyleRight: React.CSSProperties = {
  position: "absolute",
  top: "50%",
  right: 0,
  transform: "translateY(-50%)",
  background: "#111",
  color: "#fff",
  border: "none",
  borderRadius: "50%",
  width: 36,
  height: 36,
  cursor: "pointer",
  fontSize: 20
};