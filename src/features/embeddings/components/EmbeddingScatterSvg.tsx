import { useMemo } from 'react';
import type { EmbeddingPointDTO } from '../../../api/types';
import { useTranslation } from '../../../i18n/I18nContext';
import { getCuisineColor } from '../../../shared/colors';
import { computeBounds, projectPoint, type Bounds2D } from '../utils/projection';

export interface EmbeddingScatterSvgProps {
  points: EmbeddingPointDTO[];
  fixedBounds?: Bounds2D;
  userPoint2d?: [number, number] | null;
  highlightedIds?: Set<string>;
  hoveredPoint: EmbeddingPointDTO | null;
  onHoverPoint: (point: EmbeddingPointDTO | null) => void;
}

const WIDTH = 760;
const HEIGHT = 420;
const PADDING = 32;

export function EmbeddingScatterSvg({
  points,
  fixedBounds,
  userPoint2d,
  highlightedIds,
  hoveredPoint,
  onHoverPoint,
}: EmbeddingScatterSvgProps) {
  const { t } = useTranslation();

  const bounds = useMemo(
    () => fixedBounds ?? computeBounds(points, userPoint2d),
    [fixedBounds, points, userPoint2d],
  );

  const projectedUser = useMemo(() => {
    if (!userPoint2d) return null;
    return projectPoint(userPoint2d[0], userPoint2d[1], bounds, WIDTH, HEIGHT, PADDING);
  }, [bounds, userPoint2d]);

  const projectedPoints = useMemo(
    () =>
      points.map((point) => ({
        point,
        ...projectPoint(point.x, point.y, bounds, WIDTH, HEIGHT, PADDING),
        color: getCuisineColor(point.cuisine),
        isHighlighted: highlightedIds?.has(point.restaurant_id) ?? false,
      })),
    [points, bounds, highlightedIds],
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 p-3">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="h-auto w-full select-none"
        role="img"
        aria-label={t('sections.embeddingsTitle')}
      >
        {/* Subtle grid */}
        {[0.25, 0.5, 0.75].map((ratio) => (
          <g key={ratio}>
            <line
              x1={PADDING + ratio * (WIDTH - PADDING * 2)}
              y1={PADDING}
              x2={PADDING + ratio * (WIDTH - PADDING * 2)}
              y2={HEIGHT - PADDING}
              stroke="#1e293b"
              strokeDasharray="4 4"
            />
            <line
              x1={PADDING}
              y1={PADDING + ratio * (HEIGHT - PADDING * 2)}
              x2={WIDTH - PADDING}
              y2={PADDING + ratio * (HEIGHT - PADDING * 2)}
              stroke="#1e293b"
              strokeDasharray="4 4"
            />
          </g>
        ))}

        {/* Rays from YOU to Top-K items */}
        {projectedUser &&
          projectedPoints
            .filter((p) => p.isHighlighted)
            .map((p) => (
              <line
                key={`ray-${p.point.restaurant_id}`}
                x1={projectedUser.px}
                y1={projectedUser.py}
                x2={p.px}
                y2={p.py}
                stroke="#34d399"
                strokeOpacity={0.35}
                strokeWidth={1.25}
                strokeDasharray="3 3"
              />
            ))}

        {/* Catalog points */}
        {projectedPoints.map(({ point, px, py, color, isHighlighted }) => {
          const isHovered = hoveredPoint?.restaurant_id === point.restaurant_id;
          return (
            <g
              key={point.restaurant_id}
              onMouseEnter={() => onHoverPoint(point)}
              onMouseLeave={() => onHoverPoint(null)}
              className="cursor-pointer"
            >
              {isHighlighted && (
                <circle
                  cx={px}
                  cy={py}
                  r={8}
                  fill="none"
                  stroke="#34d399"
                  strokeWidth={1.75}
                  strokeOpacity={0.9}
                />
              )}
              <circle
                cx={px}
                cy={py}
                r={isHovered ? 6.5 : isHighlighted ? 5 : 3.5}
                fill={color}
                fillOpacity={isHighlighted || isHovered ? 1 : 0.75}
                stroke={isHovered ? '#ffffff' : 'none'}
                strokeWidth={isHovered ? 1.5 : 0}
              />
            </g>
          );
        })}

        {/* Live YOU User Vector */}
        {projectedUser && (
          <g>
            <circle
              cx={projectedUser.px}
              cy={projectedUser.py}
              r={12}
              fill="#f43f5e"
              fillOpacity={0.2}
            />
            <circle
              cx={projectedUser.px}
              cy={projectedUser.py}
              r={6}
              fill="#f43f5e"
              stroke="#ffffff"
              strokeWidth={2}
            />
            <text
              x={projectedUser.px + 11}
              y={projectedUser.py + 4}
              fill="#fda4af"
              fontSize="11"
              fontWeight="700"
            >
              YOU
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
