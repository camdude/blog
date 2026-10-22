import { useState } from "react";
import { toLightboxSlide } from "../utils/lightbox";
import Image from "./Image";
import Lightbox from "./Lightbox";

const Gallery = ({ images }) => {
  // Index of the photo open in the lightbox, or -1 when closed
  const [openIndex, setOpenIndex] = useState(-1);

  const slides = images.map((i) =>
    toLightboxSlide({ asset: i.image, alt: i.alt, crop: i.crop, hotspot: i.hotspot })
  );

  return (
    <div className="Gallery">
      <Lightbox
        open={openIndex >= 0}
        close={() => setOpenIndex(-1)}
        index={Math.max(openIndex, 0)}
        slides={slides}
      />

      {images.map((i, index) => {
        const { width, height } = i.image.metadata.dimensions;

        return (
          <div
            key={i._key}
            className="Gallery__imgContainer"
            style={{ "--ratio": width / height }}
          >
            <Image
              asset={i.image}
              alt={i.alt}
              position={i.position}
              crop={i.crop}
              hotspot={i.hotspot}
              onOpen={() => setOpenIndex(index)}
            />
          </div>
        );
      })}
    </div>
  );
};

export default Gallery;
