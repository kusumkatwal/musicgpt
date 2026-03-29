export function LoaderTwo() {
  return (
    <div
      className="h-16 w-16 rounded-[16px] p-[1px]"
      style={{
        background:
          "radial-gradient(381.16% 99.21% at 83.33% 78.99%, #FF6200 0%, rgba(170, 0, 255, 0.5) 48.76%, rgba(0, 0, 0, 0) 100%)",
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
        {/* Top left — purple gradient */}
        <div
          style={{
            position: "absolute",
            width: "58px",
            height: "131px",
            top: "-56px",
            left: "-99px",
            transform: "rotate(49.3deg)",
            background: "linear-gradient(180deg, #AA00FF 0%, #8962FF 100%)",
            filter: "blur(18px)",
            opacity: 1,
          }}
        />

        {/* Bottom left — black overlay */}
        <div
          style={{
            position: "absolute",
            width: "75px",
            height: "141px",
            top: "-2px",
            left: "-78px",
            transform: "rotate(49.3deg)",
            background: "#000000",
            mixBlendMode: "overlay",
            filter: "blur(16px)",
            opacity: 1,
          }}
        />

        {/* Bottom right — orange to purple */}
        <div
          style={{
            position: "absolute",
            width: "193px",
            height: "64px",
            top: "9px",
            left: "-52px",
            transform: "rotate(-9.61deg)",
            background: "linear-gradient(180deg, #FF6200 0%, #AA00FF 100%)",
            filter: "blur(15px)",
            opacity: 1,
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
            color: "#ffffffaa",
          }}
        >
          25%
        </span>
      </div>
    </div>
  );
}
