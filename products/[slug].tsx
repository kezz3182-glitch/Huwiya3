"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

// Navbar Component
function Navbar() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      const items = JSON.parse(savedCart);
      const totalQty = items.reduce((sum: number, item: any) => sum + item.quantity, 0);
      setCartCount(totalQty);
    }
  }, []);

  return (
    <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 40px", background: "#111", color: "#fff", position: "sticky", top: 0, zIndex: 1000 }}>
      <a href="/" style={{ fontSize: "24px", fontWeight: 700, color: "#fff", textDecoration: "none" }}>Huwiya</a>
      <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
        <a href="/" style={{ color: "#fff", textDecoration: "none" }}>Home</a>
        <a href="/products/1" style={{ color: "#fff", textDecoration: "none" }}>Products</a>
        <a href="/cart" style={{ position: "relative", color: "#fff", textDecoration: "none", fontWeight: 600 }}>
          Cart
          {cartCount > 0 && (
            <span style={{
              position: "absolute",
              top: "-8px",
              right: "-12px",
              background: "red",
              color: "#fff",
              borderRadius: "50%",
              width: "20px",
              height: "20px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "12px"
            }}>
              {cartCount}
            </span>
          )}
        </a>
      </div>
    </nav>
  );
}

// المنتجات
const allProducts = [
  { id:1, nameAr:"هودي هُوِيَّة الأساسي – أسود", price:600, images:["/products/1.jpg","/products/2.jpg","/products/3.jpg"] },
  { id:7, nameAr:"هودي هُوِيَّة الأساسي – أبيض", price:600, images:["/products/7.jpg","/products/8.jpg","/products/9.jpg"] },
  { id:11, nameAr:"هودي هُوِيَّة الأساسي – أزرق رمادي", price:600, images:["/products/11.jpg","/products/12.jpg","/products/13.jpg"] },
];

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const slugParam = Array.isArray(params.slug) ? params.slug[0] : params.slug;
  const productId = parseInt(slugParam || "1");

  const product = allProducts.find(p => p.id === productId);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    // تحديث عدد Cart عند إضافة منتجات
  }, []);

  if(!product) return <p>Product not found</p>;

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    const existingIndex = cart.findIndex((item: any) => item.id === product.id && item.size === size);
    if(existingIndex !== -1){
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.nameAr,
        price: product.price,
        size,
        quantity,
        image: product.images[0]
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    router.push("/cart");
  };

  return (
    <>
      <Navbar />
      <main style={{padding:"80px 24px", maxWidth:"1000px", margin:"0 auto"}}>
        <h1 style={{textAlign:"center", fontSize:"36px", marginBottom:"32px"}}>{product.nameAr}</h1>

        {/* الصور الرئيسية مع أزرار تنقل */}
        <div style={{display:"flex", gap:"24px", flexWrap:"wrap", marginBottom:"16px"}}>
          <div style={{position:"relative"}}>
            <img src={product.images[currentIndex]} alt={product.nameAr} style={{width:"400px", height:"400px", objectFit:"cover", borderRadius:"8px"}} />
            <button onClick={()=>setCurrentIndex(currentIndex === 0 ? product.images.length-1 : currentIndex-1)}
              style={{position:"absolute", top:"50%", left:"-40px", transform:"translateY(-50%)", padding:"8px 12px", cursor:"pointer"}}>‹</button>
            <button onClick={()=>setCurrentIndex(currentIndex === product.images.length-1 ? 0 : currentIndex+1)}
              style={{position:"absolute", top:"50%", right:"-40px", transform:"translateY(-50%)", padding:"8px 12px", cursor:"pointer"}}>›</button>
          </div>

          {/* الصور الصغيرة */}
          <div style={{display:"flex", flexDirection:"column", gap:"8px"}}>
            {product.images.map((img,i)=>(
              <img key={i} src={img} onClick={()=>setCurrentIndex(i)}
                style={{width:"60px", height:"60px", objectFit:"cover", borderRadius:"6px", cursor:"pointer", border: currentIndex===i ? "2px solid #111" : "1px solid #ccc"}} />
            ))}
          </div>
        </div>

        {/* السعر */}
        <p style={{marginTop:"24px", fontSize:"20px", fontWeight:"600"}}>Price: {product.price} EGP</p>

        {/* اختيار المقاس */}
        <div style={{margin:"16px 0"}}>
          <p>Size:</p>
          {["M","L","XL","2XL"].map(s=>(
            <button key={s} onClick={()=>setSize(s)}
              style={{
                marginRight:"8px",
                padding:"6px 12px",
                borderRadius:"6px",
                border: size===s ? "2px solid #111" : "1px solid #ccc",
                background: size===s ? "#111" : "#fff",
                color: size===s ? "#fff" : "#111",
                cursor:"pointer"
              }}>{s}</button>
          ))}
        </div>

        {/* كمية المنتج */}
        <div style={{marginBottom:"16px"}}>
          <label>
            Quantity:
            <input type="number" min={1} value={quantity} onChange={e=>setQuantity(Number(e.target.value))}
              style={{marginLeft:"8px", width:"60px", padding:"4px", borderRadius:"6px", border:"1px solid #ccc"}} />
          </label>
        </div>

        {/* زر Add to Cart */}
        <button onClick={addToCart}
          style={{padding:"12px 24px", background:"#111", color:"#fff", border:"none", borderRadius:"8px", cursor:"pointer", fontWeight:600}}>
          Add to Cart
        </button>
      </main>
    </>
  );
}