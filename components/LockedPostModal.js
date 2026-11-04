import { useEffect, useRef } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { urlFor } from "../lib/api";
import Mailchimp from "./Mailchimp";

// Shown on the blog list when a reader without access picks a
// subscriber-only post. `post` may be missing if they arrived from a shared
// link to a post that isn't among the cards loaded so far.
const LockedPostModal = ({ open, post, onClose }) => {
  const dialogRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) {
      dialog.showModal();
      // showModal focuses the close button, which draws a ring on open
      panelRef.current.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="LockedPostModal"
      aria-labelledby="LockedPostModal-title"
      // Every way of closing (Escape, button, backdrop) ends up here
      onClose={onClose}
      // A click outside the inner panel lands on the dialog itself (the backdrop)
      onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}
    >
      <div ref={panelRef} className="LockedPostModal__panel" tabIndex={-1}>
        {/* The post they clicked, over its own cover so it matches the card */}
        <header className="LockedPostModal__header">
          {post?.coverImage && (
            <Image
              className="LockedPostModal__cover"
              src={urlFor(post.coverImage).width(1120).url()}
              alt=""
              fill
              sizes="56rem"
              placeholder="blur"
              blurDataURL={post.coverImage.metadata.lqip}
            />
          )}

          <button
            className="LockedPostModal__close"
            aria-label="Close"
            onClick={() => dialogRef.current.close()}
          >
            <FontAwesomeIcon icon="times" />
          </button>

          <div className="LockedPostModal__headerContent">
            <p className="LockedPostModal__eyebrow">
              <FontAwesomeIcon icon="lock" /> For prayer partners
            </p>

            <h2 id="LockedPostModal-title" className="LockedPostModal__title">
              {post?.title || "A prayer update"}
            </h2>

            {post?.description && (
              <p className="LockedPostModal__description">{post.description}</p>
            )}
          </div>
        </header>

        {/* How to get access */}
        <div className="LockedPostModal__body">
          <h3 className="LockedPostModal__signupTitle">
            Become a prayer partner
          </h3>

          <p className="paragraph">
            I share my prayer updates with the people who have signed up to
            pray for me. Subscribe below and you'll get an email with a link
            that unlocks them.
          </p>

          <Mailchimp />

          <p className="LockedPostModal__note">
            Already subscribed? Use the link in any of my update emails.
          </p>
        </div>
      </div>
    </dialog>
  );
};

export default LockedPostModal;
