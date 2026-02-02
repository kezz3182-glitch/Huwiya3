"use client";

interface MainHeroProps {
  language: "ar" | "en";
}

export default function MainHero({ language }: MainHeroProps) {
  return (
    <section className="hero">
      <p>{language === "ar" ? "صنع في مصر" : "Made in Egypt"}</p>
      <h1>{language === "ar" ? "هُوِيَّة" : "Huwiya"}</h1>
      <h3>{language === "ar" ? "مش بس هدوم… إحساس" : "Not clothing… a feeling"}</h3>
      <p>
        {language === "ar"
          ? "براند مصري للناس اللي عارفين هما مين ومش محتاجين يثبتوا نفسهم"
          : "An Egyptian brand for those who know who they are, and don’t need to prove themselves."}
      </p>
    </section>
  );
}
