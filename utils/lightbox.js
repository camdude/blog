import { urlFor } from "../lib/api";

// Widths Sanity resizes to, so a phone never downloads the full original
const SLIDE_WIDTHS = [640, 1080, 1600, 2400];

// Turns a Sanity image into a yet-another-react-lightbox slide with a srcSet
export const toLightboxSlide = ({ asset, alt, crop, hotspot }) => {
  const { width, height } = asset.metadata.dimensions;

  // A Sanity crop changes the shape, so size the slide to the cropped area
  const croppedWidth = Math.round(width * (1 - (crop?.left ?? 0) - (crop?.right ?? 0)));
  const croppedHeight = Math.round(height * (1 - (crop?.top ?? 0) - (crop?.bottom ?? 0)));

  const sizedUrl = (w) =>
    urlFor({ asset, crop, hotspot }).width(w).fit("max").auto("format").url();

  const widths = SLIDE_WIDTHS.filter((w) => w < croppedWidth).concat(
    Math.min(croppedWidth, SLIDE_WIDTHS[SLIDE_WIDTHS.length - 1])
  );

  return {
    src: sizedUrl(widths[widths.length - 1]),
    alt,
    description: alt,
    width: croppedWidth,
    height: croppedHeight,
    srcSet: widths.map((w) => ({
      src: sizedUrl(w),
      width: w,
      height: Math.round((w / croppedWidth) * croppedHeight),
    })),
  };
};
