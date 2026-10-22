import { useState } from "react";
import NextImage from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { urlFor } from "../lib/api";
import { toLightboxSlide } from "../utils/lightbox";
import Lightbox from "./Lightbox";

// onOpen lets a parent (Gallery) own the lightbox so its photos can be swiped
// through; without it, the photo opens on its own.
const Image = ({ asset, alt, position, crop, hotspot, onOpen }) => {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  return (
    <>
      {!onOpen && (
        <Lightbox
          open={isLightboxOpen}
          close={() => setIsLightboxOpen(false)}
          slides={[toLightboxSlide({ asset, alt, crop, hotspot })]}
        />
      )}

      <div className={`Image__imgContainer Image__imgContainer--${position}`}>
        <button
          type="button"
          className="Image__button"
          aria-label={alt ? `View full size: ${alt}` : "View image full size"}
          onClick={onOpen ?? (() => setIsLightboxOpen(true))}
        >
          <NextImage
            className="Image__image"
            src={urlFor({ asset, crop, hotspot }).fit("max").url()}
            width={asset.metadata.dimensions.width}
            height={asset.metadata.dimensions.height}
            alt={alt}
            placeholder="blur"
            blurDataURL={asset.metadata.lqip}
            loading="lazy"
          />
          <FontAwesomeIcon className="Image__expandIcon" icon="expand" />
        </button>
        <div className="Image__alt">{alt}</div>
      </div>
    </>
  );
};

export default Image;
