import React from "react";
import { render, screen } from "@testing-library/react";
import { CalendarChart } from "./CalendarChart";

describe("Ciclo 1 — gráfico não deve aparecer sem tamanho detectado", () => {
  test("gráfico NÃO deve renderizar antes do resize", () => {
    render(<CalendarChart />);
    expect(screen.queryByTestId("line-chart")).toBeNull();
  });
});
