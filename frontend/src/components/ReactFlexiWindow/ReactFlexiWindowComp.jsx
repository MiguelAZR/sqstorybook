const ReactFlexiWindowComp = ({ entityTypeDisplay, title, avatar, items }) => {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: "900px",
        background: "#1f2937",
        borderRadius: "12px",
        padding: "24px",
        color: "white",
        display: "flex",
        gap: "32px",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <div style={{ flex: 1 }}>
        <span
          style={{
            background: "#ff6b6b",
            padding: "4px 10px",
            borderRadius: "6px",
            fontSize: "12px",
            fontWeight: 600,
          }}
        >
          {entityTypeDisplay}
        </span>

        <h2 style={{ margin: "16px 0 24px", fontSize: "28px" }}>{title}</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "16px 32px",
          }}
        >
          {items.map((item, index) => (
            <div key={index}>
              <div
                style={{
                  fontSize: "11px",
                  opacity: 0.6,
                  letterSpacing: "0.08em",
                  marginBottom: "4px",
                }}
              >
                {item.label}
              </div>
              <div style={{ fontSize: "15px" }}>{item.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          width: "160px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <img
          src={avatar?.url}
          alt={avatar?.alt}
          style={{
            width: "140px",
            height: "140px",
            borderRadius: "50%",
            objectFit: "cover",
            border: "3px solid rgba(255,255,255,0.2)",
          }}
        />
      </div>
    </div>
  );
};

export default ReactFlexiWindowComp;
