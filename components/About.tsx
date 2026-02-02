"use client";

interface AboutProps {
  language: "ar" | "en";
}

export default function About({ language }: AboutProps) {
  return (
    <section style={{
      textAlign: "center",
      padding: "80px 20px",
      background: "#f7f7f7"
    }}>
      <h2 style={{ fontSize: "32px", marginBottom: "24px" }}>
        {language === "ar"
          ? "إحنا مش مجرد ماركة… إحنا هوية"
          : "We’re not a brand… we’re an identity."}
      </h2>
      <p style={{ maxWidth: "700px", marginInline: "auto" }}>
        {language === "ar"
          ? "الفكرة إن الهوية مش اللي تلبسه عشان حد يشوفك، لكن اللي جواك وانت ماشي في الشارع"
          : "The idea that identity is not what you wear to be seen, but what you carry within you wherever you go."}
      </p>
    </section>
  );
}
