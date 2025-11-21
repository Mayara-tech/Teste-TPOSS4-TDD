import React from "react";

export const CalendarChart = () => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = React.useState(false);
  const [width, setWidth] = React.useState(0);

  React.useEffect(() => {
    const initializeObserver = () => {
      if (!containerRef.current) return;

      const observer = new ResizeObserver((entries) => {
        const { width, height } = entries[0].contentRect;

        if (width > 0 && height > 0) {
          setWidth(width);
          setIsReady(true);
        }
      });

      observer.observe(containerRef.current);
    };

    const id = setTimeout(initializeObserver, 0);
    return () => clearTimeout(id);
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ width: "100%", height: 300 }}
    >
      {isReady && (
        <div
          data-testid="line-chart"
          style={{ width }}
        >
          Gráfico renderizado
        </div>
      )}
    </div>
  );
};
