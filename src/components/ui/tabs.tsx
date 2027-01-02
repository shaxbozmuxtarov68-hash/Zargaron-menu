import * as React from 'react';
import { useEffect, useRef, useState } from 'react';

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export interface TabItem {
  id: string;
  label: string;
}

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  tabs: TabItem[];
  activeTab?: string;
  theme?: 'light' | 'dark';
  ariaLabel?: string;
  onTabChange?: (tabId: string) => void;
}

export const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  (
    {
      className,
      tabs,
      activeTab,
      theme = 'dark',
      ariaLabel,
      onTabChange,
      ...props
    },
    ref,
  ) => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [internalIndex, setInternalIndex] = useState(0);
    const [hoverStyle, setHoverStyle] = useState<React.CSSProperties>({});
    const [activeStyle, setActiveStyle] = useState<React.CSSProperties>({
      left: '0px',
      width: '0px',
    });
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

    const controlledIndex = activeTab
      ? tabs.findIndex((t) => t.id === activeTab)
      : -1;
    const activeIndex = controlledIndex >= 0 ? controlledIndex : internalIndex;

    useEffect(() => {
      if (hoveredIndex !== null) {
        const el = tabRefs.current[hoveredIndex];
        if (el) {
          setHoverStyle({
            left: `${el.offsetLeft}px`,
            width: `${el.offsetWidth}px`,
          });
        }
      }
    }, [hoveredIndex, tabs]);

    useEffect(() => {
      const update = () => {
        const el = tabRefs.current[activeIndex];
        if (el) {
          setActiveStyle({
            left: `${el.offsetLeft}px`,
            width: `${el.offsetWidth}px`,
          });
        }
      };
      const raf = requestAnimationFrame(update);
      window.addEventListener('resize', update);
      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('resize', update);
      };
    }, [activeIndex, tabs]);

    const isDark = theme === 'dark';

    return (
      <div
        ref={ref}
        className={cn(
          'relative w-full overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
          className,
        )}
        {...props}
      >
        <div
          role="tablist"
          aria-label={ariaLabel}
          className="relative inline-flex min-w-max items-center"
        >
          {/* Smooth hover pill */}
          <div
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute top-0 h-[38px] rounded-[6px] transition-all duration-300 ease-out',
              isDark ? 'bg-[#F7F4EE]/10' : 'bg-[#0B192C]/8',
            )}
            style={{
              ...hoverStyle,
              opacity: hoveredIndex !== null ? 1 : 0,
            }}
          />

          {/* Smooth sliding active underline */}
          <div
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute bottom-[-4px] h-[2px] transition-all duration-300 ease-out',
              isDark ? 'bg-[#C5A880]' : 'bg-[#9E1B24]',
            )}
            style={activeStyle}
          />

          <div className="relative flex items-center space-x-[6px]">
            {tabs.map((tab, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  className={cn(
                    'h-[38px] cursor-pointer px-3.5 py-2 text-xs font-semibold tracking-[0.1em] uppercase whitespace-nowrap transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A880]',
                    isActive
                      ? isDark
                        ? 'text-[#F7F4EE]'
                        : 'text-[#9E1B24]'
                      : isDark
                        ? 'text-[#F7F4EE]/65 hover:text-[#F7F4EE]'
                        : 'text-[#0B192C]/65 hover:text-[#0B192C]',
                  )}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => {
                    setInternalIndex(index);
                    onTabChange?.(tab.id);
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  },
);
Tabs.displayName = 'Tabs';
