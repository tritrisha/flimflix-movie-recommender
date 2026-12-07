import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export default function VideoView({ trailer, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog ref={dialog} className="dialog trailer-dialog" onCancel={onClose} aria-labelledby="trailer-title">
      <div className="trailer-header">
        <h2 id="trailer-title">{trailer.title} trailer</h2>
        <button className="icon-button" onClick={onClose} aria-label="Close trailer">
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <iframe
        title={trailer.title + " trailer"}
        src={`https://www.youtube.com/embed/${encodeURIComponent(trailer.key)}?autoplay=1`}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    </dialog>
  );
}
