"use client";

import Link from "next/link";

interface ProductPreviewProps {
  id: number;
  nameAr: string;
  nameEn: string;
  price: string;
  img: string;
  language: "ar" | "en";
}

export default function ProductPreview({ id, nameAr, nameEn, price, img, language }: ProductPreviewProps) {
  return (
    <div className="product-card">
      <img className="product-img" src={img} alt={language === "ar" ? nameAr : nameEn} />
      <div style={{ padding: "16px" }}>
        <h3 style={{ fontWeight: 600, marginBottom: "8px" }}>
          {language === "ar" ? nameAr : nameEn}
        </h3>
        <p style={{ fontWeight: 700 }}>{price}</p>
        <Link href={`/products/${id}`}>
          <button className="cta-button" style={{ marginTop: "12px" }}>
            {language === "ar" ? "شوف المنتج" : "View Product"}
          </button>
        </Link>
      </div>
    </div>
  );
}
