import type { CarbonAPI } from '../main/preload';

declare global {
  interface Window {
    api: CarbonAPI;
  }
}
