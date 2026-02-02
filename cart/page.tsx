"use client";

import { useState, useEffect } from "react";

export default function CartPage() {
  const [cart, setCart] = useState<any[]>([]);

  // جلب البيانات من localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(storedCart);
  }, []);

  // تحديث الكمية
  const updateQuantity = (index: number, quantity: number) => {
    const newCart = [...cart];
    newCart[index].quantity = quantity;
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  // حذف عنصر
  const removeItem = (index: number) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  // احسب المجموع
  const total = cart.reduce((acc, item) => {
    const price = parseInt(item.price.replace(/[^0-9]/g, ""));
    return acc + price * item.quantity;
  }, 0);

  // رابط WhatsApp
  const phone = "+201124602905"; // رقمك
  const whatsappMessage = encodeURIComponent(
    "Hello, I want to order:\n" +
      cart.map((item) => `${item.name} - Size: ${item.size} - Quantity: ${item.quantity}`).join("\n") +
      `\nTotal: ${total} EGP`
  );
  const whatsappLink = `https://wa.me/${phone}?text=${whatsappMessage}`;

  return (
    <main style={{ padding:"40px 20px", maxWidth:"1000px", margin:"0 auto", fontFamily:"Inter, sans-serif" }}>
      <h1 style={{ textAlign:"center", fontSize:"38px", fontWeight:700, marginBottom:"40px" }}>Your Cart</h1>

      {cart.length === 0 ? (
        <p style={{ textAlign:"center", fontSize:"20px" }}>Your cart is empty 🛒</p>
      ) : (
        <div style={{ display:"flex", flexDirection:"column", gap:"20px" }}>
          {cart.map((item, index) => (
            <div key={index} style={{ display:"flex", flexWrap:"wrap", gap:"20px", border:"1px solid #e5e5e5", borderRadius:"12px", padding:"16px", alignItems:"center" }}>
              <img src={item.image} alt={item.name} style={{ width:"120px", height:"120px", objectFit:"cover", borderRadius:"8px" }} />
              
              <div style={{ flex:1, minWidth:"200px", display:"flex", flexDirection:"column", gap:"8px" }}>
                <h3 style={{ margin:0, fontSize:"18px", fontWeight:600 }}>{item.name}</h3>
                <p style={{ margin:0, fontWeight:500 }}>Price: {item.price}</p>
                <p style={{ margin:0, fontWeight:500 }}>Size: {item.size}</p>
                <p style={{ margin:0, display:"flex", alignItems:"center", gap:"8px" }}>
                  Quantity: 
                  <input type="number" min={1} value={item.quantity} onChange={e => updateQuantity(index, Number(e.target.value))}
                    style={{ width:"60px", padding:"6px", borderRadius:"6px", border:"1px solid #ccc" }}/>
                </p>
              </div>

              <button onClick={()=>removeItem(index)} style={{ background:"#ff4d4d", color:"#fff", border:"none", borderRadius:"8px", padding:"8px 12px", cursor:"pointer", fontWeight:500 }}>Remove</button>
            </div>
          ))}

          {/* Total */}
          <div style={{ textAlign:"right", fontSize:"20px", fontWeight:600, marginTop:"20px" }}>
            Total: {total} EGP
          </div>

          {/* WhatsApp Button */}
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
            style={{ display:"inline-block", marginTop:"20px", padding:"14px 28px", background:"#25D366", color:"#fff", borderRadius:"10px", textDecoration:"none", fontWeight:600, textAlign:"center" }}>
            Order via WhatsApp
          </a>
        </div>
      )}
    </main>
  );
}