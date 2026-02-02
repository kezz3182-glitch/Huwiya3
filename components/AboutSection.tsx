export default function AboutSection() {
  return (
    <section
      id="about"
      style={{
        maxWidth: "800px",
        margin: "0 auto 120px",
        padding: "0 20px",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          fontSize: "32px",
          fontWeight: 700,
          marginBottom: "20px",
          lineHeight: "1.3",
        }}
      >
        We’re not a brand.
        <br />
        We’re an identity.
      </h2>

      <p
        style={{
          fontSize: "18px",
          color: "#555",
          lineHeight: "1.9",
          marginBottom: "32px",
        }}
      >
        Huwiya was created for people who know who they are — and don’t need
        to prove it. We believe clothing is not about standing out, but about
        feeling right. Every piece we design carries simplicity, confidence,
        and meaning.
      </p>

      <p
        style={{
          fontSize: "16px",
          color: "#777",
          lineHeight: "1.8",
        }}
      >
        Designed in Egypt. Made for those who value identity over trends.
      </p>
    </section>
  );
}
