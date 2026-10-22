const FLOAT_POSITIONS = ["left", "right"];
const HEADING_STYLES = ["h1", "h2", "h3", "h4", "h5", "h6"];

const isFloatedImage = (block) =>
  block._type === "image" && FLOAT_POSITIONS.includes(block.position);

const isBodyText = (block) =>
  block._type === "block" && !HEADING_STYLES.includes(block.style);

// Bundles each left/right image with the text that follows it (up to the next
// heading, floated image or embed), so the float can't hang into the next section.
export const groupFloatedImages = (blocks = []) => {
  const grouped = [];
  let group = null;

  blocks.forEach((block) => {
    if (isFloatedImage(block)) {
      group = { _type: "floatGroup", _key: block._key, image: block, body: [] };
      grouped.push(group);
    } else if (group && isBodyText(block)) {
      group.body.push(block);
    } else {
      group = null;
      grouped.push(block);
    }
  });

  return grouped;
};
