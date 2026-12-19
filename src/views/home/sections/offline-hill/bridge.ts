import type { HillHandle } from "./scene";

/**
 * The button, the plate and the preloader share one plate.
 * A refresh clears it; the module does not.
 */
export const hillBridge: {
  current: HillHandle | null;
  /** Photo px left of which the mimosa is hidden, so it never touches the copy (`mimosaCut`). */
  mimosaCut: number;
  /** The visitor used the pill, so the load must not play the rise over them. */
  taken: boolean;
  /** The rise to day has been asked for. */
  played: boolean;
  /** Asked before the plate existed. The plate plays it when it is ready. */
  pendingOnline: boolean;
  /** The pill should read "Go offline". */
  arrived: (() => void) | null;
  /** The same rise as pressing the pill while it reads Offline. */
  bringOnline(): void;
} = {
  current: null,
  mimosaCut: 0,
  taken: false,
  played: false,
  pendingOnline: false,
  arrived: null,
  bringOnline() {
    this.pendingOnline = true;
    this.played = true;
    this.arrived?.();
    this.current?.setOffline(false);
  },
};
