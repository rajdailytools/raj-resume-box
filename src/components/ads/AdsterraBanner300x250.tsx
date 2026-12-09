import { ADSTERRA_UNITS } from '../../config/adsterraConfig';
import { AdsterraSlot } from './AdsterraSlot';

interface AdsterraBanner300x250Props {
  placementId: string;
  className?: string;
}

export function AdsterraBanner300x250({
  placementId,
  className = '',
}: AdsterraBanner300x250Props) {
  return (
    <AdsterraSlot
      unit={ADSTERRA_UNITS.banner300x250}
      placementId={placementId}
      className={className}
    />
  );
}
