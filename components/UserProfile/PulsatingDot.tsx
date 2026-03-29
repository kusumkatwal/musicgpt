type PulsatingDotProps = {
  top?: number;
  left?: number;
};
export function PulsatingDot({ top, left }: PulsatingDotProps) {
  return (
    <>
      <style>{`
        @keyframes pulsatingDotScale {
          0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.5;
          }
          100% {
            transform: translate(-50%, -50%) scale(2);
            opacity: 0;
          }
        }

        .GenerationItemRoot__pulsatingDot {
          display: block;
          width: 16px;
          height: 16px;
          pointer-events: none;
          position: absolute;
          top: -3px;
          left: -3px;
        }

        .GenerationItemRoot__pulsatingDot i,
        .GenerationItemRoot__pulsatingDot b {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          transform: translate(-50%, -50%);
          background: #6bffac;
        }

        .GenerationItemRoot__pulsatingDot i {
          animation: pulsatingDotScale 2s infinite ease-in-out;
          opacity: 0.3;
        }

        .GenerationItemRoot__pulsatingDot b {
          opacity: 1;
        }
      `}</style>
      <div
        className="absolute flex items-center justify-center"
        style={{ width: 16, height: 16, top: top, left: left }}
      >
        <span className="GenerationItemRoot__pulsatingDot">
          <i />
          <b />
        </span>
      </div>
    </>
  );
}
