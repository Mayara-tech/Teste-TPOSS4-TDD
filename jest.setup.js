require("@testing-library/jest-dom");

class MockResizeObserver {
  constructor(callback) {
    this.callback = callback;
  }

  observe() {}
  disconnect() {}

  trigger(entry) {
    this.callback([entry]);
  }
}

global.ResizeObserver = MockResizeObserver;
