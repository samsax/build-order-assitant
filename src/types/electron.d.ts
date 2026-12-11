export {};

declare global {
  interface Window {
    electron?: {
      on(
        channel:
          | "start-build-order"
          | "pause-build-order"
          | "next-step"
          | "reset-build-order",
        callback: () => void
      ): void;
    };
  }
}
