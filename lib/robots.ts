export type Robot = {
  slug: string;
  name: string;
  game: string;
  year: string;
  image: string;
  imageKind: "CAD render" | "Robot photo";
  description: string;
  specs?: readonly (readonly [string, string])[];
};

export const robots: Robot[] = [
  {
    slug: "lunala",
    name: "Lunala",
    game: "BIOBUZZ",
    year: "2026–27",
    image: "/lunala/preview.webp",
    imageKind: "CAD render",
    description: "We designed Lunala in Onshape and cut the frame in our shop. This season’s game piece is Pollen, a three-inch ball.",
    specs: [["Footprint", "15.3″ × 23.6″"], ["Drivetrain", "Four-wheel mecanum"], ["Software", "Java / FTC SDK"]],
  },
  {
    slug: "decode",
    name: "DECODE",
    game: "DECODE",
    year: "2025–26",
    image: "/years/decode.webp",
    imageKind: "Robot photo",
    description: "Our robot used passive rollers and a ramp to guide artifacts into a color-sensing transfer system. A rotating turret and adjustable hood let us aim independently of the drivetrain.",
  },
  {
    slug: "into-the-deep",
    name: "Into the Deep",
    game: "INTO THE DEEP",
    year: "2024–25",
    image: "/years/into-the-deep.webp",
    imageKind: "Robot photo",
    description: "The challenge had two kinds of game pieces. We built an intake and scoring arm that could handle both samples and specimens. Our engineering notebook earned the Think Award at the East Bay League Tournament.",
  },
  {
    slug: "centerstage",
    name: "Centerstage",
    game: "CENTERSTAGE",
    year: "2023–24",
    image: "/years/centerstage.webp",
    imageKind: "Robot photo",
    description: "We built a custom linear slide system to stack pixels on the backdrop and tuned our autonomous routines for repeatable placement.",
  },
  {
    slug: "power-play",
    name: "Power Play",
    game: "POWERPLAY",
    year: "2022–23",
    image: "/years/power-play.webp",
    imageKind: "Robot photo",
    description: "A telescoping lift let us place cones on junctions at different heights. We captained the finalist alliance and earned the Inspire Award at the East Bay League Tournament.",
  },
];
