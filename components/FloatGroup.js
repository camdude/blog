import { PortableText } from "@portabletext/react";
import Image from "./Image";

const FloatGroup = ({ image, components, children }) => {
  return (
    <div className={`FloatGroup FloatGroup--${image.position}`}>
      <Image
        asset={image.asset}
        alt={image.alt}
        position={image.position}
        crop={image.crop}
        hotspot={image.hotspot}
      />
      <PortableText value={children} components={components} />
    </div>
  );
};

export default FloatGroup;
