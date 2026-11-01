import { useRef, useEffect, useState, useCallback } from 'react';
import './GroupPhotoViewer.css';

interface GroupPhotoViewerProps {
  src: string;
  alt: string;
}

export function GroupPhotoViewer({ src, alt }: GroupPhotoViewerProps) {
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [showViewer, setShowViewer] = useState(false);
  const startRef = useRef({ x: 0, y: 0 });
  const imgRef = useRef<HTMLImageElement>(null);

  const handleZoom = useCallback((delta: number) => {
    setZoom(z => {
      const next = Math.max(1, Math.min(3, z + delta));
      return next;
    });
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (zoom <= 1) return;
    setIsDragging(true);
    startRef.current = { x: e.clientX - position.x, y: e.clientY - position.y };
  }, [zoom, position]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - startRef.current.x,
      y: e.clientY - startRef.current.y,
    });
  }, [isDragging]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    handleZoom(e.deltaY > 0 ? -0.2 : 0.2);
  }, [handleZoom]);

  const handleClose = useCallback(() => {
    setShowViewer(false);
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  }, []);

  // Keyboard support
  useEffect(() => {
    if (!showViewer) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === '+' || e.key === '=') handleZoom(0.3);
      if (e.key === '-') handleZoom(-0.3);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [showViewer, handleClose, handleZoom]);

  return (
    <>
      {/* Thumbnail trigger */}
      <div className="group-photo-viewer__trigger" onClick={() => setShowViewer(true)}>
        <img src={src} alt={alt} />
        <div className="group-photo-viewer__expand-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
          </svg>
        </div>
      </div>

      {/* Full viewer overlay */}
      {showViewer && (
        <div className="group-photo-viewer" onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp}>
          <button className="group-photo-viewer__close" onClick={handleClose} aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          <div
            className="group-photo-viewer__image-container"
            style={{
              cursor: isDragging ? 'grabbing' : zoom > 1 ? 'grab' : 'default',
            }}
            onMouseDown={handleMouseDown}
            onWheel={handleWheel}
          >
            <img
              ref={imgRef}
              src={src}
              alt={alt}
              className="group-photo-viewer__image"
              style={{
                transform: `scale(${zoom}) translate(${position.x / zoom}px, ${position.y / zoom}px)`,
                transition: isDragging ? 'none' : 'transform 0.2s ease-out',
              }}
            />
          </div>

          <div className="group-photo-viewer__controls">
            <button className="group-photo-viewer__btn" onClick={() => handleZoom(-0.3)} aria-label="Zoom out">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14" /></svg>
            </button>
            <span className="group-photo-viewer__zoom">{Math.round(zoom * 100)}%</span>
            <button className="group-photo-viewer__btn" onClick={() => handleZoom(0.3)} aria-label="Zoom in">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 5v14M5 12h14" /></svg>
            </button>
            <button className="group-photo-viewer__btn" onClick={() => { setZoom(1); setPosition({ x: 0, y: 0 }); }} aria-label="Reset">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 4v6h6M23 20v-6h-6" /><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15" /></svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
