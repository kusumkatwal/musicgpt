export function LoaderOne() {
  return (
    <div
      className="h-16 w-16 rounded-[16px] p-[1px]"
      style={{
        background:
          "radial-gradient(227.54% 59.42% at 42.03% 86.23%, #FF6200 0%, rgba(170, 0, 255, 0.5) 30.42%, rgba(0, 0, 0, 0) 100%)",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: "14px",
          background: "#0D0D0F",
          overflow: "hidden",
        }}
      >
        {/* Top right — purple to blue-purple */}
        <div
          style={{
            position: "absolute",
            width: "50px",
            height: "50px",
            top: "-20px",
            right: "-10px",
            background: "linear-gradient(180deg, #AA00FF 0%, #8962FF 100%)",
            filter: "blur(20px)",
            opacity: 0.7,
          }}
        />

        {/* Bottom — orange to purple */}
        <div
          style={{
            position: "absolute",
            width: "120px",
            height: "50px",
            bottom: "-15px",
            left: "-20px",
            background: "linear-gradient(180deg, #FF6200 0%, #AA00FF 100%)",
            filter: "blur(20px)",
            opacity: 0.85,
          }}
        />

        {/* Top left — black to darken */}
        <div
          style={{
            position: "absolute",
            width: "80px",
            height: "60px",
            top: "-10px",
            left: "-10px",
            background: "#000000",
            filter: "blur(15px)",
            opacity: 0.7,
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
          0%
        </span>
      </div>
    </div>
  );
}
// 'use client';

// import clsx from 'clsx';

// interface BackgroundProgressBarProps {
//   shouldShowProgressBar: boolean;
//   percent: number;
// }

// const BackgroundProgressBar = ({ shouldShowProgressBar, percent }: BackgroundProgressBarProps) => {
//   const normalizedPercent = Math.min(percent / 100, 1) * 100;

//   return (
//     <div
//       data-name="GenerationItemRoot.BackgroundProgressBar"
//       className={clsx(
//         'absolute -inset-x-2 inset-y-0',
//         shouldShowProgressBar ? 'opacity-100' : 'opacity-0',
//         'transition-opacity duration-300',
//         'overflow-hidden rounded-6 hover:bg-neutral-200'
//       )}
//     >
//       <div
//         data-percent={`${percent}%`}
//         style={{
//           width: `${normalizedPercent}%`
//         }}
//         className={clsx(
//           'h-full',
//           'bg-gradientBgProgressBar',
//           'transition-all duration-300 ease-linear'
//         )}
//       />
//     </div>
//   );
// };

// export default BackgroundProgressBar;
// gradientBgProgressBar:
//           'linear-gradient(270deg, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.00) 100%);',