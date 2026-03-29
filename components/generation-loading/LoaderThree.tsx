export function LoaderThree() {
  return (
    <div
      className="h-16 w-16 rounded-[16px] p-[1px]"
      style={{
        background:
          "radial-gradient(256.72% 316.94% at -26.81% 115.94%, #FF6200 0%, rgba(170, 0, 255, 0.5) 30.42%, rgba(0, 0, 0, 0) 100%)",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "14px",
          background: "#1D2125",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* Purple — floods entire card */}
        <div
          style={{
            position: "absolute",
            width: "62px",
            height: "148px",
            top: "-9px",
            left: "-10px",
            transform: "rotate(45.23deg)",
            background: "linear-gradient(180deg, #AA00FF 0%, #8962FF 100%)",
            filter: "blur(35px)", // very high blur to flood the whole card
            opacity: 1,
          }}
        />

        {/* Orange→purple — bottom right corner only */}
        <div
          style={{
            position: "absolute",
            width: "60px",
            height: "60px",
            bottom: "-20px",
            right: "-20px",
            background: "linear-gradient(180deg, #FF6200 0%, #AA00FF 100%)",
            filter: "blur(25px)",
            opacity: 0.8,
          }}
        />

        {/* Text */}
        <span
          style={{
            position: "relative",
            zIndex: 10,
            fontFamily: "Inter",
            fontWeight: 500,
            fontSize: "12px",
            textAlign: "center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            height: "100%",
            color: "#FFFFFF80",
          }}
        >
          50%
        </span>
      </div>
    </div>
  );
}
