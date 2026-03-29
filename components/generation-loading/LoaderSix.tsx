export function LoaderSix() {
  return (
    <div className="">
      {/* Gradient Border */}
      <div
        className="relative w-16 h-16 rounded-[20px] p-[1px]"
        style={{
          background:
            "radial-gradient(555.92% 279.47% at 41.3% 100%, #FF6200 0%, rgba(170,0,255,0.5) 30.42%, transparent 100%)",
        }}
      >
        {/* Card */}
        <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-[#1D2125]">
          {/* Image (dimmed) */}
          <img
            src="four.jpg"
            alt="icon"
            className="absolute inset-0 w-full h-full object-cover z-10 brightness-75"
          />

          {/* Dark overlay (makes gradients visible) */}
          <div className="absolute inset-0 z-20 bg-black/30" />

          {/* Blob 1 */}
          <div
            className="absolute z-30 opacity-50"
            style={{
              top: "62px",
              left: "-99px",
              width: "86px",
              height: "182px",
              background: "#000",
              filter: "blur(57px)",
              transform: "rotate(41deg)",
            }}
          />

          {/* Blob 2 */}
          <div
            className="absolute z-30 opacity-90"
            style={{
              top: "103px",
              left: "-32px",
              width: "67px",
              height: "169px",
              background: "linear-gradient(180deg, #AA00FF 0%, #8962FF 100%)",
              filter: "blur(55px)",
              transform: "rotate(41deg)",
            }}
          />

          {/* Blob 3 */}
          <div
            className="absolute z-30 opacity-90"
            style={{
              top: "30px",
              left: "-122px",
              width: "256px",
              height: "66px",
              background: "linear-gradient(180deg, #FF6200 0%, #AA00FF 100%)",
              filter: "blur(50px)",
              transform: "rotate(6deg)",
            }}
          />

          {/* Text */}
          <div className="absolute inset-0 flex justify-center items-center z-40  w-full text-center">
            <span className="text-[12px] font-medium text-white/60">100%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
