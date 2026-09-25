import Link from "next/link";
import styles from "./Hero.module.css";

type Hexagon = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  image?: string;
  fill?: string;
};

/*
  Honeycomb arrangement based on your reference:
  - tight repeating geometry
  - consistent white gutters
  - cropped cells at top/right/bottom
  - small floating hexagons
*/

const format = (value: number) => Number(value.toFixed(2));
const hexagons: Hexagon[] = [
  // ==================================================
  // TOP — cropped decorative hexagons
  // ==================================================

  {
    id: "top-1",
    x: 145,
    y: -88,
    width: 132,
    height: 148,
    fill: "#dcebc8",
  },

  {
    id: "top-2",
    x: 285,
    y: -88,
    width: 132,
    height: 148,
    image: "/images/heroai.png",
  },

  {
    id: "top-3",
    x: 425,
    y: -88,
    width: 132,
    height: 148,
    fill: "#eef5e4",
  },

  // ==================================================
  // FIRST ROW
  // Green → Image → Green
  // ==================================================

  {
    id: "row1-1",
    x: 75,
    y: 34,
    width: 132,
    height: 148,
    fill: "#e7f0d7",
  },

  {
    id: "row1-2",
    x: 215,
    y: 34,
    width: 132,
    height: 148,
    image: "/images/Wrangler.png",
  },

  {
    id: "row1-3",
    x: 355,
    y: 34,
    width: 132,
    height: 148,
    fill: "#d9e9c2",
  },

  // small floating green hexagon
  {
    id: "floating-top",
    x: 540,
    y: 58,
    width: 62,
    height: 70,
    fill: "#edf5e5",
  },

  // ==================================================
  // SECOND ROW
  // Image → Green → Image → Green
  // ==================================================

  {
    id: "row2-1",
    x: 145,
    y: 156,
    width: 132,
    height: 148,
    image: "/images/Wrangler.png",
  },

  {
    id: "row2-2",
    x: 285,
    y: 156,
    width: 132,
    height: 148,
    fill: "#e1eed0",
  },

  {
    id: "row2-3",
    x: 425,
    y: 156,
    width: 132,
    height: 148,
    image: "/images/heroai.png",
  },

  {
    id: "row2-edge",
    x: 565,
    y: 156,
    width: 132,
    height: 148,
    fill: "#dcebc8",
  },

  // ==================================================
  // THIRD ROW
  // Green → Image → Green → Image
  // ==================================================

  {
    id: "row3-1",
    x: 75,
    y: 278,
    width: 132,
    height: 148,
    fill: "#eaf2dc",
  },

  {
    id: "row3-2",
    x: 215,
    y: 278,
    width: 132,
    height: 148,
    image: "/images/khadims.png",
  },

  {
    id: "row3-3",
    x: 355,
    y: 278,
    width: 132,
    height: 148,
    fill: "#d5e6bc",
  },

  {
    id: "row3-4",
    x: 495,
    y: 278,
    width: 132,
    height: 148,
    image: "/images/calcuttaclub.png",
  },

  // ==================================================
  // SMALL FLOATING IMAGE
  // ==================================================

  {
    id: "floating-middle",
    x: 118,
    y: 416,
    width: 102,
    height: 114,
    image: "/images/heroai.png",
  },

  // ==================================================
  // FOURTH ROW
  // Image → Green → Image
  // ==================================================

  {
    id: "row4-1",
    x: 285,
    y: 400,
    width: 132,
    height: 148,
    image: "/images/calcuttaclub.png",
  },

  {
    id: "row4-2",
    x: 425,
    y: 400,
    width: 132,
    height: 148,
    fill: "#e7f0d7",
  },

  {
    id: "row4-edge",
    x: 565,
    y: 400,
    width: 132,
    height: 148,
    image: "/images/khadims.png",
  },

  // ==================================================
  // BOTTOM LEFT
  // ==================================================

  {
    id: "bottom-left",
    x: 70,
    y: 535,
    width: 106,
    height: 119,
    fill: "#dcebc8",
  },

  // tiny decorative green hexagon
  {
    id: "bottom-dot",
    x: 235,
    y: 560,
    width: 27,
    height: 30,
    fill: "#d1e5b5",
  },

  // ==================================================
  // BOTTOM
  // Image → Green
  // ==================================================

  {
    id: "bottom-1",
    x: 355,
    y: 522,
    width: 132,
    height: 148,
    image: "/images/Wrangler.png",
  },

  {
    id: "bottom-2",
    x: 495,
    y: 522,
    width: 132,
    height: 148,
    fill: "#eaf2dc",
  },
];

const SOLID_HEXAGON_SCALE = 0.66;

function displayedHexagon(hexagon: Hexagon): Hexagon {
  if (hexagon.image) {
    return hexagon;
  }

  const scale =
    hexagon.width <= 32
      ? 0.78
      : hexagon.width <= 70
        ? 0.82
        : SOLID_HEXAGON_SCALE;

  const width = format(hexagon.width * scale);
  const height = format(hexagon.height * scale);

  return {
    ...hexagon,
    x: format(hexagon.x + (hexagon.width - width) / 2),
    y: format(hexagon.y + (hexagon.height - height) / 2),
    width,
    height,
  };
}

function roundedHexPath(hexagon: Hexagon) {
  const { x, y, width, height } = hexagon;

  const cx = x + width / 2;

  const left = x;
  const right = x + width;

  const top = y;
  const bottom = y + height;

  const upperY = y + height * 0.25;
  const lowerY = y + height * 0.75;

  const corner = Math.min(width, height) * 0.07;

  const points = [
    [cx, top],
    [right, upperY],
    [right, lowerY],
    [cx, bottom],
    [left, lowerY],
    [left, upperY],
  ];

  const moveTowards = (
    from: number[],
    to: number[],
    distance: number
  ) => {
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];

    const length = Math.sqrt(dx * dx + dy * dy);

    return [
      format(from[0] + (dx / length) * distance),
      format(from[1] + (dy / length) * distance),
    ];
  };

  const p = (point: number[]) =>
    `${point[0]} ${point[1]}`;

  const start = moveTowards(
    points[0],
    points[5],
    corner
  );

  let path = `M ${p(start)}`;

  points.forEach((current, index) => {
    const next =
      points[(index + 1) % points.length];

    const exit = moveTowards(
      current,
      next,
      corner
    );

    const entry = moveTowards(
      next,
      current,
      corner
    );

    path += `
      Q ${p(current)} ${p(exit)}
      L ${p(entry)}
    `;
  });

  path += " Z";

  return path;
}

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.grid} />

      <div className={styles.container}>
        {/* LEFT CONTENT */}
        <div className={styles.content}>
          <h1>
            We design
            <br />
            spaces people
            <br />
            <em>remember.</em>
          </h1>

          <div className={styles.descriptionRow}>
            <span />

            <p>
              From retail environments to signage and facades, we transform
              brands into physical experiences built to be seen, felt and
              remembered.
            </p>
          </div>

          <div className={styles.actions}>
            <Link href="#work" className={styles.primaryButton}>
              View our work
              <span></span>
            </Link>

            <Link href="/about" className={styles.textLink}>
              About Planet Dezign
              <span></span>
            </Link>
          </div>
        </div>

        {/* RIGHT HONEYCOMB */}
        <div className={styles.visual} aria-hidden="true">
          <svg
  className={styles.honeycomb}
  viewBox="0 0 680 680"
  preserveAspectRatio="xMidYMid meet"
  xmlns="http://www.w3.org/2000/svg"
  focusable="false"
>
  <defs>
    {/* CLIP PATH FOR EACH IMAGE HEXAGON */}
    {hexagons
      .filter((hexagon) => hexagon.image)
      .map((hexagon) => {
        const cell = displayedHexagon(hexagon);

        return (
          <clipPath
            key={`clip-${hexagon.id}`}
            id={`hero-clip-${hexagon.id}`}
          >
            <path d={roundedHexPath(cell)} />
          </clipPath>
        );
      })}
  </defs>

  {/* HEXAGONS */}
  {hexagons.map((hexagon) => {
    const cell = displayedHexagon(hexagon);

    /*
      Hexagons without an image:
      simple light solid colour.
      No gradient.
      No dots.
      No texture.
    */
    if (!cell.image) {
      return (
        <path
          key={hexagon.id}
          d={roundedHexPath(cell)}
          fill={cell.fill ?? "#e7f0d7"}
        />
      );
    }

    /*
      Hexagons with images:
      show only the actual image.
    */
    return (
      <image
        key={hexagon.id}
        href={cell.image}
        x={cell.x}
        y={cell.y}
        width={cell.width}
        height={cell.height}
        preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#hero-clip-${hexagon.id})`}
        className={styles.projectImage}
      />
    );
  })}
</svg>
        </div>
      </div>

      <div className={styles.bottom}>
        {/* <span>Strategy</span>
        <i />
        <span>Design</span>
        <i />
        <span>Execution</span>
        <i />
        <span>Experience</span> */}
      </div>
    </section>
  );
}
