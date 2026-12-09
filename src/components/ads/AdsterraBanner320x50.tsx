import { ADSTERRA_UNITS } from '../../config/adsterraConfig';
import { AdsterraSlot } from './AdsterraSlot';

interface AdsterraBanner320x50Props {
  placementId: string;
  className?: string;
}

/**
 * Prepared 320x50_1 banner component.
 * Remains completely inactive until its verified external script URL is added
 * to `ADSTERRA_UNITS.banner320x50` in `src/config/adsterraConfig.ts`.
 */
export function AdsterraBanner320x50({
  placementId,
  className = '',
}: AdsterraBanner320x50Props) {
  return (
    <AdsterraSlot
      unit={ADSTERRA_UNITS.banner320x50}
      placementId={placementId}
      className={className}
    />
  );
}
