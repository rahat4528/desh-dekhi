import { useState } from 'react';

export function ShareButton({ title, text }) {
  const [shareState, setShareState] = useState({ url: '', message: '' });
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const statusMessage = shareState.url === currentUrl ? shareState.message : '';

  async function handleShare() {
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text,
          url: shareUrl,
        });
        setShareState({ url: shareUrl, message: 'Shared' });
        return;
      } catch (error) {
        // Cancelling the native share sheet should fail silently with no error message
        if (error && error.name === 'AbortError') {
          return;
        }
      }
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setShareState({ url: shareUrl, message: 'Link copied' });
        return;
      } catch {
        /* Fall through to text fallback below */
      }
    }

    setShareState({ url: shareUrl, message: `Copy this link: ${shareUrl}` });
  }

  return (
    <div className="share-control">
      <button type="button" className="btn btn-outline" onClick={handleShare}>
        Share
      </button>
      {statusMessage && (
        <p className="share-feedback" role="status" aria-live="polite">
          {statusMessage}
        </p>
      )}
    </div>
  );
}
