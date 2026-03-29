export function LoaderFour() {
  return (
    <div className="">
      <div
        className="relative w-16 h-16 rounded-[20px] p-[1px]"
        style={{
          background:
            "radial-gradient(134.78% 607.75% at 85.51% -94.93%, #FF6200 0%, rgba(170,0,255,0.5) 30%, transparent 100%)",
        }}
      >
        <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-[#1D2125]">
          {/* Image FIRST */}
          <img
            src="four.jpg"
            className="absolute inset-0 w-full h-full object-cover z-10"
          />

          {/* Blob 1 */}
          <div
            className="absolute z-20 top-[-8px] left-[-5px] w-[84px] h-[172px] opacity-40 bg-black"
            style={{
              filter: "blur(57px)",
              transform: "rotate(42deg)",
            }}
          />

          {/* Blob 2 */}
          <div
            className="absolute z-20 top-[25px] left-[-105px] w-[65px] h-[160px] opacity-70"
            style={{
              background: "linear-gradient(180deg, #AA00FF 0%, #8962FF 100%)",
              filter: "blur(50px)",
              transform: "rotate(42deg)",
            }}
          />

          {/* Blob 3 */}
          <div
            className="absolute z-20 top-[-41px] left-[-66px] w-[242px] h-[65px] opacity-70"
            style={{
              background: "linear-gradient(180deg, #FF6200 0%, #AA00FF 100%)",
              filter: "blur(40px)",
              transform: "rotate(6deg)",
            }}
          />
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
            75%
          </span>
        </div>
      </div>
    </div>
  );
}
