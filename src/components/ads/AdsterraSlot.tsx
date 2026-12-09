import { useEffect, useMemo, useRef, useState } from 'react';
import type { AdsterraUnitConfig } from '../../config/adsterraConfig';

interface AdsterraSlotProps {
  unit: AdsterraUnitConfig;
  placementId: string;
  className?: string;
}

const mountedPlacementRegistry = new Set<string>();

function buildAdsterraSrcDoc(unit: AdsterraUnitConfig): string {
  if (!unit.scriptSrc) return '';

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<style>
  html, body {
    margin: 0;
    padding: 0;
    width: ${unit.width}px;
    height: ${unit.height}px;
    overflow: hidden;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
</head>
<body>
<script>
  atOptions = {
    'key' : '${unit.key}',
    'format' : '${unit.format}',
    'height' : ${unit.height},
    'width' : ${unit.width},
    'params' : ${JSON.stringify(unit.params)}
  };
</script>
<script data-cfasync="false" src="${unit.scriptSrc}"></script>
</body>
</html>`;
}

export function AdsterraSlot({ unit, placementId, className = '' }: AdsterraSlotProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isDuplicateMount, setIsDuplicateMount] = useState(false);

  const sanitizedPlacement = placementId.replace(/[^a-zA-Z0-9_-]/g, '-');
  const uniqueDomId = `adsterra-${unit.name}-${sanitizedPlacement}`;

  const isActive = Boolean(unit.active && unit.scriptSrc);

  useEffect(() => {
    if (!isActive) return;

    if (mountedPlacementRegistry.has(uniqueDomId)) {
      setIsDuplicateMount(true);
      return;
    }

    mountedPlacementRegistry.add(uniqueDomId);
    setIsDuplicateMount(false);

    return () => {
      mountedPlacementRegistry.delete(uniqueDomId);
    };
  }, [isActive, uniqueDomId]);

  useEffect(() => {
    if (!isActive || isDuplicateMount || shouldLoad) return;
    const node = containerRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isActive, isDuplicateMount, shouldLoad]);

  const srcDoc = useMemo(() => (isActive ? buildAdsterraSrcDoc(unit) : ''), [isActive, unit]);

  // Keep inactive / pending ad units completely silent (zero DOM clutter, zero requests)
  if (!isActive || isDuplicateMount) {
    return null;
  }

  return (
    <aside
      id={uniqueDomId}
      aria-label="Advertisement"
      data-ad-unit={unit.name}
      data-ad-placement={sanitizedPlacement}
      className={`no-print w-full flex flex-col items-center overflow-x-hidden ${className}`}
    >
      <div className="flex flex-col items-center gap-2 max-w-full">
        <span className="text-[11px] font-medium tracking-wide text-[#64748B] dark:text-slate-400 select-none">
          Advertisement
        </span>
        <div
          ref={containerRef}
          className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-[#151F33]/80 flex items-center justify-center overflow-hidden shrink-0"
          style={{
            width: `${unit.width}px`,
            height: `${unit.height}px`,
            maxWidth: '100%',
          }}
        >
          {shouldLoad ? (
            <iframe
              title={`Advertisement ${unit.name} (${sanitizedPlacement})`}
              srcDoc={srcDoc}
              width={unit.width}
              height={unit.height}
              loading="lazy"
              scrolling="no"
              frameBorder={0}
              referrerPolicy="no-referrer-when-downgrade"
              className="block border-0 overflow-hidden"
              style={{
                width: `${unit.width}px`,
                height: `${unit.height}px`,
              }}
            />
          ) : (
            <span className="sr-only">Loading advertisement</span>
          )}
        </div>
      </div>
    </aside>
  );
}
