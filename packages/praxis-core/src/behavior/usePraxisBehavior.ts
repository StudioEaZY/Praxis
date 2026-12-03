import { usePraxisContext, type PraxisContextValue } from './PraxisProvider.tsx';

/**
 * Access resolved Praxis platform, color mode, foldable posture, touch capability,
 * and cross-device behavioral adaptation flags.
 */
export function usePraxisBehavior(): PraxisContextValue {
  return usePraxisContext();
}
