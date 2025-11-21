import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { CalendarChart } from "./CalendarChart";

let lastObserverInstance: any = null;

class MockResizeObserver {
  callback: any;

  constructor(cb: any) {
    this.callback = cb;
    lastObserverInstance = this;
  }

  observe() {}
  disconnect() {}

  trigger(entry: any) {
    this.callback([entry]);
  }
}

(globalThis as any).ResizeObserver = MockResizeObserver;

describe("Ciclo 3 — renderização inicial no tamanho correto", () => {
  test("o gráfico deve renderizar com a largura detectada pelo ResizeObserver", async () => {
    render(<CalendarChart />);

    await waitFor(() => {
      expect(lastObserverInstance).not.toBeNull();
    });

    const width = 600;
    lastObserverInstance.trigger({
      contentRect: { width, height: 300 }
    });

    const chart = await screen.findByTestId("line-chart");

    // JSDOM NÃO calcula layout → então validamos pela string do style
    expect(chart.style.width).toBe(`${width}px`);
  });
});
