import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { CalendarChart } from "./CalendarChart";

// variável global para guardar a instância criada pelo componente
let lastObserverInstance: any = null;

class MockResizeObserver {
  callback: any;
  constructor(cb: any) {
    this.callback = cb;
    lastObserverInstance = this; // <<< instância guardada
  }
  observe() {}
  disconnect() {}
  triggerResize(entry: any) {
    this.callback([entry]);
  }
}

(globalThis as any).ResizeObserver = MockResizeObserver;

describe("Ciclo 2 — gráfico deve renderizar depois do resize", () => {
  test("o gráfico deve aparecer após o ResizeObserver detectar o tamanho", async () => {

    render(<CalendarChart />);

    // espera o useEffect registrar o observer
    await waitFor(() => {
      expect(lastObserverInstance).not.toBeNull();
    });

    // antes do resize → não deve aparecer
    expect(screen.queryByTestId("line-chart")).toBeNull();

    // dispara o evento artificial
    lastObserverInstance.triggerResize({
      contentRect: { width: 500, height: 300 }
    });

    // depois do resize → deve aparecer
    await waitFor(() => {
      expect(screen.getByTestId("line-chart")).toBeInTheDocument();
    });
  });
});
