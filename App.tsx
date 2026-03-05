
import React, { useState, useCallback } from 'react';
import { SlideContent, DesignConfig } from './types';
import { INITIAL_SLIDES, INITIAL_DESIGN } from './constants';
import SlidePreview from './components/SlidePreview';
import Sidebar from './components/Sidebar';
import { ChevronRight, ChevronLeft, Layout, Share2, Layers } from 'lucide-react';
import * as htmlToImage from 'html-to-image';

const App: React.FC = () => {
  const [slides, setSlides] = useState<SlideContent[]>(INITIAL_SLIDES);
  const [design, setDesign] = useState<DesignConfig>(INITIAL_DESIGN);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeSlide = slides[activeIndex];

  const handleUpdateContent = (id: string, updates: Partial<SlideContent>) => {
    setSlides(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const handleUpdateDesign = (updates: Partial<DesignConfig>) => {
    setDesign(prev => ({ ...prev, ...updates }));
  };

  const handleAddSlide = () => {
    const newId = (Math.max(...slides.map(s => parseInt(s.id))) + 1).toString();
    const newSlide: SlideContent = {
      ...activeSlide,
      id: newId,
      mainTitle: `شريحة جديدة ${newId}`,
    };
    setSlides([...slides, newSlide]);
    setActiveIndex(slides.length);
  };

  const handleRemoveSlide = (id: string) => {
    if (slides.length <= 1) return;
    const newSlides = slides.filter(s => s.id !== id);
    setSlides(newSlides);
    setActiveIndex(Math.max(0, activeIndex - 1));
  };

  const handleNext = () => setActiveIndex(prev => (prev + 1) % slides.length);
  const handlePrev = () => setActiveIndex(prev => (prev - 1 + slides.length) % slides.length);

  const handleDownload = useCallback(async () => {
    const slideElement = document.getElementById(`slide-container-${activeSlide.id}`);
    if (!slideElement) {
      alert("لم يتم العثور على عنصر الشريحة!");
      return;
    }

    try {
      // إعدادات التصوير المحسنة
      const options = {
        quality: 1,
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: '#ffffff',
        // نحدد الأبعاد بدقة لمنع التشويه
        width: 540,
        height: 720,
        style: {
          transform: 'scale(1)',
          left: '0',
          top: '0',
          margin: '0',
        },
      };

      // 1. التأكد من جاهزية الخطوط
      if (document.fonts) {
        await document.fonts.ready;
      }
      
      // 2. انتظار رندر أخير
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // 3. الخدعة التقنية: استدعاء أولي لتحميل الموارد في ذاكرة المكتبة
      try {
        await htmlToImage.toPng(slideElement, options);
      } catch (e) {
        console.warn("First attempt failed, retrying...", e);
      }

      // 4. الاستدعاء الفعلي والنهائي
      const dataUrl = await htmlToImage.toPng(slideElement, options);
      
      if (!dataUrl || dataUrl.length < 100) {
        throw new Error("بيانات الصورة الناتجة فارغة أو تالفة");
      }

      // 5. إنشاء رابط التحميل
      const link = document.createElement('a');
      link.download = `carousel-${activeSlide.mainTitle || 'slide'}-${Date.now()}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

    } catch (err: any) {
      console.error('Download Error Detailed:', err);
      
      // تحليل الخطأ بدقة بدلاً من إظهار [object Object]
      let errorMessage = "خطأ تقني غير معروف";
      
      if (err instanceof Error) {
        errorMessage = err.message;
      } else if (typeof err === 'string') {
        errorMessage = err;
      } else {
        try {
          errorMessage = JSON.stringify(err, Object.getOwnPropertyNames(err));
        } catch (e) {
          errorMessage = "فشل في تشخيص الخطأ، قد تكون مشكلة تتعلق بذاكرة المتصفح.";
        }
      }

      // رسالة توضيحية للمستخدم بناءً على نوع الخطأ
      if (errorMessage.toLowerCase().includes('tainted') || errorMessage.toLowerCase().includes('security')) {
        alert("⚠️ مشكلة في الأمان: الصورة المضافة (الشعار) محمية ولا تسمح بالتحميل. يرجى إزالة الشعار أو استبداله بصورة أخرى تدعم المشاركة (CORS).");
      } else {
        alert(`❌ فشل تحميل الصورة:\n${errorMessage}`);
      }
    }
  }, [activeSlide.id, activeSlide.mainTitle, activeIndex]);

  return (
    <div className="app-container" dir="rtl">
      {/* Editor Sidebar */}
      <Sidebar 
        activeSlide={activeSlide}
        design={design}
        onUpdateContent={handleUpdateContent}
        onUpdateDesign={handleUpdateDesign}
        slides={slides}
        onAddSlide={handleAddSlide}
        onRemoveSlide={handleRemoveSlide}
        onSelectSlide={(id) => setActiveIndex(slides.findIndex(s => s.id === id))}
        onDownload={handleDownload}
      />

      {/* Main Preview Area */}
      <div className="main-preview-area">
        {/* Top bar (Canvas style) */}
        <div className="preview-topbar no-print">
          <div className="topbar-brand">
            <div className="brand-logo-container">
              <div className="brand-icon">
                <Layout size={18} />
              </div>
              <h1 className="brand-name">مصمم الكاروسيل</h1>
            </div>
            <div className="slide-counter">
              <Layers size={14} />
              <span>{slides.length} شرائح</span>
            </div>
          </div>

          <div className="topbar-actions">
             <div className="navigation-controls">
                <button 
                  onClick={handlePrev} 
                  className="nav-button"
                >
                  <ChevronRight size={20} />
                </button>
                <div className="slide-number-display">
                  {activeIndex + 1} / {slides.length}
                </div>
                <button 
                  onClick={handleNext} 
                  className="nav-button"
                >
                  <ChevronLeft size={20} />
                </button>
             </div>
             <button 
               onClick={handleDownload}
               className="share-button"
              >
                <Share2 size={16} />
                مشاركة
             </button>
          </div>
        </div>

        {/* The Slide */}
        <div className="canvas-container no-print">
            <SlidePreview content={activeSlide} design={design} isActive={true} />
            
            {/* Quick Navigation Floating buttons */}
            <button 
              onClick={handlePrev}
              className="floating-nav-button prev"
            >
              <ChevronRight size={32} />
            </button>
            <button 
              onClick={handleNext}
              className="floating-nav-button next"
            >
              <ChevronLeft size={32} />
            </button>
        </div>

        {/* Print Layout (Only visible when printing) */}
        <div className="hidden print:block space-y-8 bg-white p-0">
          {slides.map(slide => (
            <div key={slide.id} className="page-break-after-always">
              <SlidePreview content={slide} design={design} isActive={true} />
            </div>
          ))}
        </div>

        {/* Breadcrumb / Slide Strip */}
        <div className="slide-strip no-print">
           {slides.map((s, idx) => (
             <button
               key={s.id}
               onClick={() => setActiveIndex(idx)}
               className={`strip-item ${idx === activeIndex ? 'active' : ''}`}
             >
                <div className="strip-item-line"></div>
                <div className="strip-item-box"></div>
                <div className="strip-item-number">{idx + 1}</div>
             </button>
           ))}
        </div>
      </div>
    </div>
  );
};

export default App;
