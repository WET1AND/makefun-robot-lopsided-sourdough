// Staging: square 1:1 warm-lit home kitchen, centered on a tiny earnest boxy kitchen robot with
// two round expressive LED eyes, stubby arms and a little flour-dusted apron, holding up a
// hilariously lopsided sourdough loaf with complete, trembling pride. The loaf is a glorious
// disaster: one side collapsed flat, one crusty horn sticking up at an impossible angle, a big
// split across the top, a few crumbs mid-fall. White flour coats the robot's head, shoulders and
// one eye, with a flour handprint on the oven door and a soft cloud hanging in the air.
// Joke: unearned, radiant pride. The robot has followed every step of the recipe and still
// produced a structural nightmare, yet presents it like a blue-ribbon bake; no caption needed.
// Thumbnail read: at 64px the white flour cloud, small square robot silhouette and gigantic
// crooked bread shape read instantly - the asymmetry is the punchline, so keep the horn bold.
// No-text check: no recipe card, oven timer digits, labels, brand marks, letters, numbers,
// speech bubbles, captions or watermark anywhere in the frame.
// Texture check: hand-painted or soft 3D storybook finish, warm oven glow against floury white,
// cluttered but legible background (mixing bowl, tilted measuring cup, one eggshell).
// Single continuous image, no collage, no split panels, no before-and-after comparison.
// Output contract: read ./image.jpg resolved via new URL("./image.jpg", import.meta.url) beside
// this file; guard zero bytes and anything over 1048576 bytes so a missing or oversized staging
// fails loudly instead of writing an empty or truncated entry.
// Cap check: 0 < bytes <= 1048576; both guards throw before /output is touched, so a failed
// staging never leaves a stale entry.png behind.
// Output contract: mkdirSync("/output", {recursive:true}), write the raw bytes verbatim to
// /output/entry.png for the coordinator, then console.log "<bytes> bytes -> /output/entry.png".
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const image = readFileSync(new URL("./image.jpg", import.meta.url));
if (image.length === 0) throw new Error("image.jpg is empty (0 bytes)");
if (image.length > 1048576) throw new Error(`image.jpg is ${image.length} bytes, over 1048576`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", image);
console.log(`${image.length} bytes -> /output/entry.png`);
