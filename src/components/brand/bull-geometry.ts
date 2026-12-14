/**
 * Geometry of the BlackBull isotype (64×64 grid). Shared by the logo, the favicon
 * and the animated hero construction so every rendering stays identical.
 */
export const bullGeometry = {
  viewBox: "0 0 64 64",
  hornLeft: "M19 21 L7 15 L3 3 L12 11 L23 16 Z",
  hornRight: "M45 21 L57 15 L61 3 L52 11 L41 16 Z",
  faceLeft: "M17 20 L31 20 L31 59 L21 46 L16 30 Z",
  faceRight: "M33 20 L47 20 L48 30 L43 46 L33 59 Z",
  eyeLeft: "M21 30 L28 30 L26 34 Z",
  eyeRight: "M43 30 L36 30 L38 34 Z",
} as const;
