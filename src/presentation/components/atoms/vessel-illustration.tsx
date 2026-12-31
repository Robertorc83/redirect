import { type ReactNode, useId } from "react";

export type VesselShape = "mug" | "vase" | "bowl" | "jar" | "teapot" | "plate";

export interface VesselColors {
  clay: string;
  glaze: string;
  /** Inside of the vessel and speckles. */
  shade: string;
}

interface VesselIllustrationProps extends VesselColors {
  shape: VesselShape;
  texture?: "speckled" | "ribbed";
  className?: string;
}

interface VesselForm {
  body: string;
  rim?: { cx: number; cy: number; rx: number; ry: number };
  behind?: (colors: VesselColors) => ReactNode;
  lid?: (colors: VesselColors) => ReactNode;
}

/** Drawn on a 200x200 grid, standing on y=180. */
const forms: Record<Exclude<VesselShape, "plate">, VesselForm> = {
  mug: {
    body: "M50 70L54 165Q55 180 70 180H122Q137 180 138 165L142 70Z",
    rim: { cx: 96, cy: 70, rx: 46, ry: 9 },
    behind: ({ clay }) => (
      <path d="M138 92C182 86 180 152 135 148" fill="none" stroke={clay} strokeWidth="12" />
    ),
  },
  vase: {
    body: "M88 30C88 60 90 70 70 92C40 125 52 180 78 180H122C148 180 160 125 130 92C110 70 112 60 112 30Z",
    rim: { cx: 100, cy: 30, rx: 12, ry: 3.5 },
  },
  bowl: {
    body: "M22 95C26 145 62 172 78 174L78 180H122L122 174C138 172 174 145 178 95Z",
    rim: { cx: 100, cy: 95, rx: 78, ry: 14 },
  },
  jar: {
    body: "M48 86C36 128 46 180 70 180H130C154 180 164 128 152 86Z",
    lid: ({ glaze }) => (
      <>
        <circle cx="100" cy="57" r="10" fill={glaze} />
        <path d="M44 90Q100 106 156 90V95Q100 111 44 95Z" opacity=".22" />
        <path d="M44 90C54 60 146 60 156 90Q100 106 44 90Z" fill={glaze} />
        <path d="M122 69C142 73 153 80 156 90Q142 95 126 97C130 86 128 76 122 69Z" opacity=".17" />
      </>
    ),
  },
  teapot: {
    body: "M52 98C28 140 52 180 76 180H124C148 180 172 140 148 98Z",
    behind: ({ clay, glaze }) => (
      <>
        <path d="M58 104C46 26 154 26 142 104" fill="none" stroke={clay} strokeWidth="9" />
        <path d="M148 156C182 146 174 114 194 98L180 92C164 104 166 122 144 128Z" fill={glaze} />
      </>
    ),
    lid: ({ glaze }) => (
      <>
        <circle cx="100" cy="76" r="7" fill={glaze} />
        <path d="M60 98C68 80 132 80 140 98Q100 106 60 98Z" fill={glaze} />
      </>
    ),
  },
};

const speckles = Array.from({ length: 34 }, (_, i) => ({
  cx: (34 + ((i * 0.56984) % 1) * 134).toFixed(1),
  cy: (30 + ((i * 0.75488) % 1) * 148).toFixed(1),
  r: 0.9 + (i % 3) * 0.5,
}));

const ribs = [100, 112, 124, 136, 148, 160];

/** Decorative stand-in until real product photography is available. */
export function VesselIllustration({
  shape,
  texture,
  className,
  ...colors
}: VesselIllustrationProps) {
  return (
    <svg viewBox="0 0 200 190" aria-hidden="true" className={className}>
      <ellipse cx="104" cy="181" rx={shape === "plate" ? 40 : 66} ry="6" opacity=".18" />
      {shape === "plate" ? (
        <Plate {...colors} />
      ) : (
        <Vessel form={forms[shape]} colors={colors} texture={texture} />
      )}
    </svg>
  );
}

function Plate({ clay, glaze, shade }: VesselColors) {
  return (
    <>
      <circle cx="100" cy="102" r="78" fill={glaze} />
      <path d="M155 47A78 78 0 0 1 45 157A92 92 0 0 0 155 47Z" opacity=".14" />
      <circle cx="100" cy="102" r="54" fill={shade} opacity=".5" />
      <circle cx="100" cy="102" r="50" fill={glaze} />
      <circle cx="100" cy="102" r="76.5" fill="none" stroke={clay} strokeWidth="3" />
    </>
  );
}

interface VesselProps {
  form: VesselForm;
  colors: VesselColors;
  texture: VesselIllustrationProps["texture"];
}

function Vessel({ form, colors, texture }: VesselProps) {
  const clipId = useId();
  const { body, rim, behind, lid } = form;

  return (
    <>
      <clipPath id={clipId}>
        <path d={body} />
      </clipPath>
      {behind?.(colors)}
      <g clipPath={`url(#${clipId})`}>
        <rect width="200" height="200" fill={colors.clay} />
        <path
          d="M0 0H200V138C184 152 172 132 154 142C138 160 124 134 104 142C86 154 72 130 52 140C34 156 20 134 0 142Z"
          fill={colors.glaze}
        />
        {texture === "ribbed" &&
          ribs.map((y) => (
            <path
              key={y}
              d={`M20 ${y}Q100 ${y + 10} 180 ${y}`}
              fill="none"
              stroke="#000"
              strokeWidth="2"
              opacity=".16"
            />
          ))}
        {texture === "speckled" && (
          <g fill={colors.shade} opacity=".55">
            {speckles.map((speckle) => (
              <circle key={speckle.cx} {...speckle} />
            ))}
          </g>
        )}
        <path d="M118 0C126 70 138 120 112 200H200V0Z" opacity=".17" />
      </g>
      {rim && (
        <>
          <ellipse {...rim} fill={colors.glaze} />
          <ellipse
            cx={rim.cx}
            cy={rim.cy + 1}
            rx={rim.rx * 0.9}
            ry={rim.ry * 0.72}
            fill={colors.shade}
          />
        </>
      )}
      {lid?.(colors)}
    </>
  );
}
