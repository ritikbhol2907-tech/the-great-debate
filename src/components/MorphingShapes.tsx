import './MorphingShapes.css';

export function MorphingShapes({ variant = 'default' }: { variant?: 'default' | 'hero' | 'verdict' }) {
  return (
    <div className={`morphing-shapes ${variant}`}>
      <div className="morphing-shapes__blob morphing-shapes__blob--1"></div>
      <div className="morphing-shapes__blob morphing-shapes__blob--2"></div>
      <div className="morphing-shapes__blob morphing-shapes__blob--3"></div>
    </div>
  );
}
