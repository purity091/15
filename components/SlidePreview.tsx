
import React, { useEffect, useRef, useState } from 'react';
import { SlideContent, DesignConfig } from '../types';
import { Star } from 'lucide-react';

interface SlidePreviewProps {
  content: SlideContent;
  design: DesignConfig;
  isActive: boolean;
}

const POSTER_W = 540;
const POSTER_H = 720;

const SlidePreview: React.FC<SlidePreviewProps> = ({ content, design, isActive }) => {
  const slideId = `slide-container-${content.id}`;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const compute = () => {
      const parent = wrapper.parentElement;
      if (!parent) return;
      const availW = parent.clientWidth  - 100; // leave room for nav arrows
      const availH = parent.clientHeight - 16;
      const scaleByW = availW / POSTER_W;
      const scaleByH = availH / POSTER_H;
      setScale(Math.min(1, scaleByW, scaleByH));
    };

    compute();
    const ro = new ResizeObserver(compute);
    if (wrapper.parentElement) ro.observe(wrapper.parentElement);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={wrapperRef}
      style={{
        width:  POSTER_W * scale,
        height: POSTER_H * scale,
        flexShrink: 0,
        position: 'relative',
      }}
    >
      <div
        id={slideId}
        className={`poster-root slide-shadow ${isActive ? 'active' : 'inactive'}`}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width:  POSTER_W,
          height: POSTER_H,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          border: `1px solid ${design.primaryColor}15`,
          background: `linear-gradient(135deg, ${design.accentColor} 0%, #ffffff 100%)`,
          color: design.textColor,
          flexShrink: 0,
        }}
      >
        {/* Dynamic Custom CSS Injection */}
        <style>
          {`#${slideId} { ${design.customCss} }`}
        </style>

        {/* Pattern Overlay */}
        <div className="pattern-overlay" style={{ backgroundImage: `radial-gradient(${design.primaryColor} 0.5px, transparent 0.5px)`, backgroundSize: '20px 20px' }}></div>

        {/* Corner Badge */}
        <div className="poster-badge-container">
          <div className="poster-badge" style={{ backgroundColor: design.secondaryColor }}>
            {content.badgeText}
          </div>
        </div>

        {/* Logo */}
        {design.logoUrl && (
          <div className="logo-container">
            <img src={design.logoUrl} alt="Logo" className="poster-logo" crossOrigin="anonymous" />
          </div>
        )}

        {/* Header */}
        <header className="poster-header">
          <div className="poster-titles">
            <h1 className="poster-header-title" style={{ color: design.textColor }}>{content.headerTitle}</h1>
            <h2 className="poster-headline" style={{ color: design.primaryColor }}>{content.mainTitle}</h2>
            <p className="poster-subtitle">{content.subTitle}</p>
          </div>
        </header>

        {/* Main */}
        <main className="poster-main">
          <div className="poster-benefits" style={{ borderColor: design.secondaryColor }}>
            <div className="poster-benefits-header" style={{ backgroundColor: design.primaryColor }}>
              {content.benefitsHeader}
            </div>
            <div className="poster-benefits-list">
              {content.benefits.slice(0, 4).map((benefit, idx) => (
                <div key={idx} className="poster-benefit-item">
                  <div className="benefit-icon-container" style={{ color: design.secondaryColor }}>
                    <Star size={16} fill="currentColor" stroke="none" />
                  </div>
                  <p className="poster-benefit-text" style={{ color: design.textColor }}>{benefit}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="poster-requirements" style={{ backgroundColor: `${design.primaryColor}08` }}>
            <h3 className="poster-requirements-header" style={{ color: design.primaryColor, borderColor: `${design.primaryColor}20` }}>
              {content.requirementsHeader}
            </h3>
            <ul className="poster-requirements-list">
              {content.requirements.slice(0, 6).map((req, idx) => (
                <li key={idx} className="poster-requirement-item" style={{ color: design.textColor }}>
                  <span className="poster-dot" style={{ backgroundColor: design.secondaryColor }}></span>
                  {req}
                </li>
              ))}
            </ul>
          </div>
        </main>

        <footer className="poster-footer" style={{ backgroundColor: design.primaryColor + '15', borderTop: `2px solid ${design.primaryColor}30` }}>
          <span className="poster-footer-left" style={{ color: design.primaryColor }}>@al_investor</span>
          <span className="poster-footer-right" style={{ color: design.primaryColor }}>منصة المستثمر</span>
        </footer>
      </div>
    </div>
  );
};

export default SlidePreview;
