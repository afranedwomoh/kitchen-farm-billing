import { useEffect, useRef, useState, type ReactNode } from "react";

const DOC_WIDTH = 559; // native invoice document width in px

export function ScaledPreview({ children }: { children: ReactNode }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [docHeight, setDocHeight] = useState(0);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    function recalc() {
      const availWidth = outer!.clientWidth;
      const nextScale = Math.min(1, availWidth / DOC_WIDTH);
      setScale(nextScale);
      setDocHeight(inner!.scrollHeight);
    }

    recalc();
    const ro = new ResizeObserver(recalc);
    ro.observe(outer);
    ro.observe(inner);
    return () => ro.disconnect();
  }, [children]);

  return (
    <div ref={outerRef} className="w-full flex justify-center">
      <div style={{ width: DOC_WIDTH * scale, height: docHeight * scale, overflow: "hidden" }}>
        <div ref={innerRef} style={{ width: DOC_WIDTH, transform: `scale(${scale})`, transformOrigin: "top left" }}>
          {children}
        </div>
      </div>
    </div>
  );
}
