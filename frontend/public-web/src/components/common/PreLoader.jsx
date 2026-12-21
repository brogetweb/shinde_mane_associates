import { useEffect, useState } from "react";
import { Scale } from "lucide-react";
import "../../styles/PreLoader.css";

function Preloader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let hideTimer;
    let removeTimer;
    let fallbackTimer;
    let finished = false;

    const startedAt = Date.now();
    const minimumTime = 1600;

    // Finish loading only once
    const finishLoading = () => {
      if (finished) return;

      finished = true;

      const elapsed = Date.now() - startedAt;
      const remaining = Math.max(0, minimumTime - elapsed);

      hideTimer = window.setTimeout(() => {
        setLeaving(true);

        removeTimer = window.setTimeout(() => {
          setVisible(false);
        }, 750);
      }, remaining);
    };

    // Check whether the page is already loaded
    if (document.readyState === "complete") {
      finishLoading();
    } else {
      window.addEventListener("load", finishLoading, { once: true });
    }

    // Fallback to prevent indefinite loading
    fallbackTimer = window.setTimeout(finishLoading, 15000);

    return () => {
      window.removeEventListener("load", finishLoading);

      window.clearTimeout(hideTimer);
      window.clearTimeout(removeTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`msa-preloader ${leaving ? "msa-preloader-exit" : ""}`}
      role="status"
      aria-label="Loading Mane, Shinde and Associates website"
      aria-live="polite"
    >
      <div className="msa-preloader-content">
        <div className="msa-loader-emblem">
          <span className="msa-loader-ring msa-loader-ring-one" />
          <span className="msa-loader-ring msa-loader-ring-two" />

          <div className="msa-loader-logo">
            <Scale size={39} strokeWidth={1.25} />
            <span>MSA</span>
          </div>

          <span className="msa-loader-orbit-dot" />
        </div>

        <div className="msa-loader-brand">
          <h1>SHINDE</h1>
          <span className="msa-loader-ampersand">&</span>
          <h1>MANE</h1>
          <h2>ASSOCIATES</h2>
        </div>

        <p className="msa-loader-subtitle">ADVOCATES &amp; LEGAL CONSULTANTS</p>

        <div className="msa-loader-divider">
          <span />
          <i />
          <span />
        </div>

        <p className="msa-loader-message">
          Preparing your experience
          <span className="msa-loader-dots">
            <i>.</i>
            <i>.</i>
            <i>.</i>
          </span>
        </p>

        <div className="msa-loader-progress">
          <span />
        </div>

        <span className="msa-loader-footer">
          PROFESSIONALISM · INTEGRITY · COMMITMENT
        </span>
      </div>

      <div className="msa-loader-corner msa-loader-corner-left" />
      <div className="msa-loader-corner msa-loader-corner-right" />
    </div>
  );
}

export default Preloader;
