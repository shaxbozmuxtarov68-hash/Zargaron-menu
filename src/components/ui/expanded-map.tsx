import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import type React from 'react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';

export interface LocationMapProps {
  location?: string;
  subtitle?: string;
  openMapLabel?: string;
  latitude?: number;
  longitude?: number;
  zoom?: number;
  className?: string;
  tileProvider?: 'openstreetmap' | 'carto-light' | 'carto-dark';
  defaultExpanded?: boolean;
  testId?: string;
}

function latLngToTile(lat: number, lng: number, zoom: number) {
  const n = 2 ** zoom;
  const x = Math.floor(((lng + 180) / 360) * n);
  const latRad = (lat * Math.PI) / 180;
  const y = Math.floor(
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n,
  );
  return { x, y };
}

function getTileUrl(provider: string, x: number, y: number, z: number) {
  switch (provider) {
    case 'carto-light':
    case 'carto-dark':
    default:
      return `https://tile.openstreetmap.org/${z}/${x}/${y}.png`;
  }
}

function formatCoordinates(lat: number, lng: number) {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}° ${latDir}, ${Math.abs(lng).toFixed(4)}° ${lngDir}`;
}

export function LocationMap({
  location = 'Zargaron · Bibixonim, Samarqand',
  subtitle = 'Xaritani ochish uchun bosing',
  openMapLabel = 'Xaritada ochish ↗',
  latitude = 39.6606,
  longitude = 66.9792,
  zoom = 16,
  className = '',
  tileProvider = 'carto-dark',
  defaultExpanded = false,
  testId,
}: LocationMapProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [tilesLoaded, setTilesLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const patternId = useId();
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-50, 50], [8, -8]);
  const rotateY = useTransform(mouseX, [-50, 50], [-8, 8]);

  const springRotateX = useSpring(rotateX, { stiffness: 300, damping: 30 });
  const springRotateY = useSpring(rotateY, { stiffness: 300, damping: 30 });

  const coordinates = useMemo(
    () => formatCoordinates(latitude, longitude),
    [latitude, longitude],
  );

  const tiles = useMemo(() => {
    const centerTile = latLngToTile(latitude, longitude, zoom);
    const tileUrls: { url: string; offsetX: number; offsetY: number }[] = [];
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        tileUrls.push({
          url: getTileUrl(
            tileProvider,
            centerTile.x + dx,
            centerTile.y + dy,
            zoom,
          ),
          offsetX: dx,
          offsetY: dy,
        });
      }
    }
    return tileUrls;
  }, [latitude, longitude, zoom, tileProvider]);

  useEffect(() => {
    let active = true;
    let loadedCount = 0;
    const totalTiles = tiles.length;
    setTilesLoaded(false);

    tiles.forEach((tile) => {
      const img = new Image();
      img.onload = () => {
        loadedCount++;
        if (active && loadedCount === totalTiles) setTilesLoaded(true);
      };
      img.onerror = () => {
        loadedCount++;
        if (active && loadedCount === totalTiles) setTilesLoaded(true);
      };
      img.src = tile.url;
    });

    return () => {
      active = false;
    };
  }, [tiles]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - (rect.left + rect.width / 2));
    mouseY.set(e.clientY - (rect.top + rect.height / 2));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsExpanded((prev) => !prev);
    }
  };

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
  const tileFilter =
    tileProvider === 'carto-dark'
      ? 'invert(94%) hue-rotate(196deg) saturate(130%) brightness(74%) contrast(108%)'
      : tileProvider === 'carto-light'
        ? 'saturate(70%) brightness(102%) contrast(96%)'
        : undefined;

  return (
    <motion.div
      ref={containerRef}
      role="button"
      tabIndex={0}
      aria-expanded={isExpanded}
      aria-label={`${location} — ${subtitle}`}
      data-testid={testId}
      className={`relative inline-block cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A880] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B192C] rounded-2xl ${className}`}
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={() => setIsExpanded((prev) => !prev)}
      onKeyDown={handleKeyDown}
    >
      <motion.div
        className="relative overflow-hidden rounded-2xl border border-[#C5A880]/30 bg-[#102542] shadow-2xl"
        style={{
          rotateX: prefersReducedMotion ? 0 : springRotateX,
          rotateY: prefersReducedMotion ? 0 : springRotateY,
          transformStyle: 'preserve-3d',
          maxWidth: 'calc(100vw - 3rem)',
        }}
        animate={{
          width: isExpanded ? 340 : 250,
          height: isExpanded ? 270 : 140,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 35 }}
      >
        {/* Gradient overlay */}
        <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-br from-[#C5A880]/10 via-transparent to-[#0B192C]/40" />

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              className="pointer-events-none absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <div className="absolute inset-0 overflow-hidden">
                <div
                  className="absolute"
                  style={{
                    width: '768px',
                    height: '768px',
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    filter: tileFilter,
                  }}
                >
                  {tiles.map((tile, index) => (
                    <motion.div
                      key={`${tile.offsetX}-${tile.offsetY}`}
                      className="absolute"
                      style={{
                        width: '256px',
                        height: '256px',
                        left: `${(tile.offsetX + 1) * 256}px`,
                        top: `${(tile.offsetY + 1) * 256}px`,
                      }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: tilesLoaded ? 1 : 0 }}
                      transition={{ duration: 0.3, delay: index * 0.04 }}
                    >
                      <img
                        src={tile.url}
                        alt=""
                        width={256}
                        height={256}
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>

              {!tilesLoaded && (
                <div className="absolute inset-0 animate-pulse bg-[#0B192C]" />
              )}

              {/* Tillarang joylashuv belgisi */}
              <motion.div
                className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
                initial={{ scale: 0, y: -20 }}
                animate={{ scale: 1, y: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 400,
                  damping: 20,
                  delay: 0.25,
                }}
              >
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  style={{
                    filter: 'drop-shadow(0 0 12px rgba(197, 168, 128, 0.65))',
                  }}
                >
                  <path
                    d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                    fill="#C5A880"
                  />
                  <circle cx="12" cy="9" r="2.6" fill="#0B192C" />
                </svg>
              </motion.div>

              <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0B192C] via-[#0B192C]/30 to-transparent" />
              <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#0B192C]/60 via-transparent to-transparent" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Yopiq holatdagi nozik setka */}
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          animate={{ opacity: isExpanded ? 0 : 0.06 }}
          transition={{ duration: 0.3 }}
          aria-hidden="true"
        >
          <svg width="100%" height="100%" className="absolute inset-0">
            <defs>
              <pattern
                id={patternId}
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="#C5A880"
                  strokeWidth="0.6"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${patternId})`} />
          </svg>
        </motion.div>

        {/* Kontent */}
        <div className="relative z-20 flex h-full flex-col justify-between p-5">
          <div className="flex items-start justify-between">
            <motion.div
              animate={{ opacity: isExpanded ? 0 : 1 }}
              transition={{ duration: 0.25 }}
            >
              <motion.svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#C5A880"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                animate={{
                  filter: isHovered
                    ? 'drop-shadow(0 0 8px rgba(197, 168, 128, 0.7))'
                    : 'drop-shadow(0 0 4px rgba(197, 168, 128, 0.3))',
                }}
                transition={{ duration: 0.3 }}
              >
                <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
                <line x1="9" x2="9" y1="3" y2="18" />
                <line x1="15" x2="15" y1="6" y2="21" />
              </motion.svg>
            </motion.div>

            <AnimatePresence>
              {isExpanded && (
                <motion.a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="rounded-full border border-[#C5A880]/40 bg-[#0B192C]/85 px-3 py-1 text-[11px] font-medium text-[#C5A880] backdrop-blur-md transition-colors hover:bg-[#C5A880] hover:text-[#0B192C]"
                >
                  {openMapLabel}
                </motion.a>
              )}
            </AnimatePresence>
          </div>

          <div className="space-y-1">
            <motion.h3
              className="font-serif text-sm font-medium tracking-tight text-[#F7F4EE]"
              animate={{ x: isHovered ? 4 : 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              {location}
            </motion.h3>

            {!isExpanded && (
              <p className="text-[11px] text-[#F7F4EE]/60">{subtitle}</p>
            )}

            <AnimatePresence>
              {isExpanded && (
                <motion.p
                  className="font-mono text-xs text-[#C5A880]/90 tabular-nums"
                  initial={{ opacity: 0, y: -8, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -8, height: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {coordinates}
                </motion.p>
              )}
            </AnimatePresence>

            <motion.div
              className="h-px bg-gradient-to-r from-[#C5A880] via-[#C5A880]/40 to-transparent"
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: isHovered || isExpanded ? 1 : 0.35 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default LocationMap;
