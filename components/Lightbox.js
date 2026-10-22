import YetAnotherLightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

// Full-screen image viewer. With several slides (a gallery) it can be swiped
// or arrowed through; a single photo opens on its own.
const Lightbox = ({ slides, index = 0, open, close }) => {
  const isGallery = slides.length > 1;

  return (
    <YetAnotherLightbox
      open={open}
      close={close}
      index={index}
      slides={slides}
      plugins={isGallery ? [Captions, Counter, Zoom] : [Captions, Zoom]}
      carousel={{ finite: !isGallery }}
      controller={{ closeOnBackdropClick: true, closeOnPullDown: true }}
      captions={{ descriptionTextAlign: "center" }}
      zoom={{ maxZoomPixelRatio: 2, scrollToZoom: true }}
      render={
        isGallery
          ? undefined
          : { buttonPrev: () => null, buttonNext: () => null }
      }
      // Render inside <main> so the portal picks up the site font
      portal={{ root: () => document.querySelector("main") }}
    />
  );
};

export default Lightbox;
