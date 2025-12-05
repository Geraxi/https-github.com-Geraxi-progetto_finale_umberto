import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Ad, Category, AdFormData } from '../types';
import { generateAdDescription, suggestPrice, validateAdContent } from '../services/geminiService';
import { Wand2, Loader2, Sparkles, UploadCloud, Trash2, ShieldCheck, EyeOff, AlertTriangle, XCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { useAds } from '../contexts/AdContext';

// Define types for global libraries loaded via CDN in index.html
declare const blazeface: any;
declare const tf: any;

const PostAd: React.FC = () => {
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const { user, isAuthenticated } = useAuth();
  const { addAd } = useAds();
  const [loading, setLoading] = useState(false);
  const [priceLoading, setPriceLoading] = useState(false);
  const [imageProcessing, setImageProcessing] = useState(false);
  const [imageStatus, setImageStatus] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [safetyAlert, setSafetyAlert] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  useEffect(() => {
    if (!isAuthenticated) {
        navigate('/login');
    } else if (user?.role !== 'seller') {
        navigate('/');
    }
  }, [isAuthenticated, user, navigate]);

  const [formData, setFormData] = useState<AdFormData>({
    title: '',
    category: Category.Electronics,
    price: 0,
    description: '',
    imageUrl: '',
    location: '',
  });

  const [condition, setCondition] = useState('Used - Good');
  const [keywords, setKeywords] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerateDescription = async () => {
    if (!formData.title || !formData.category) {
        alert(t('postAd.alertTitle'));
        return;
    }
    setLoading(true);
    const desc = await generateAdDescription(formData.title, formData.category, formData.price, condition, keywords, language);
    setLoading(false);
    
    if (desc === 'UNSAFE_CONTENT') {
        setSafetyAlert(t('postAd.safetyWarningGeneration'));
        return;
    }

    setFormData(prev => ({ ...prev, description: desc }));
  };

  const handleSuggestPrice = async () => {
    if (!formData.title || !formData.category) {
        alert(t('postAd.alertTitle'));
        return;
    }
    setPriceLoading(true);
    const priceStr = await suggestPrice(formData.title, formData.category);
    const price = parseInt(priceStr.replace(/[^0-9]/g, '')) || 0;
    setFormData(prev => ({...prev, price}));
    setPriceLoading(false);
  };

  // --- Image Processing (Face Blur + Watermark) ---
  const processImage = async (file: File) => {
    setImageProcessing(true);
    setImageStatus(t('postAd.processingImage'));

    try {
        const img = new Image();
        img.src = URL.createObjectURL(file);
        await new Promise((resolve) => { img.onload = resolve; });

        // Setup Canvas
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error("Could not get canvas context");

        // Draw original image
        ctx.drawImage(img, 0, 0);

        // --- Face Detection & Blurring ---
        if (typeof blazeface !== 'undefined' && typeof tf !== 'undefined') {
            setImageStatus(t('postAd.detectingFaces'));
            
            // CRITICAL: Ensure TensorFlow backend is ready before loading model
            await tf.ready();
            
            const model = await blazeface.load();
            const predictions = await model.estimateFaces(img, false);

            if (predictions.length > 0) {
                console.log(`Detected ${predictions.length} faces`);
                
                // Use a temporary canvas for destructive processing
                const tempCanvas = document.createElement('canvas');
                const tempCtx = tempCanvas.getContext('2d');

                for (const prediction of predictions) {
                    const start = prediction.topLeft;
                    const end = prediction.bottomRight;
                    const size = [end[0] - start[0], end[1] - start[1]];
                    
                    let x = start[0];
                    let y = start[1];
                    let w = size[0];
                    let h = size[1];

                    // Expand the box by 40% to ensure full head coverage (chin, ears, hair)
                    const padX = w * 0.4;
                    const padY = h * 0.4;
                    
                    x = Math.max(0, x - padX);
                    y = Math.max(0, y - padY);
                    w = Math.min(canvas.width - x, w + padX * 2);
                    h = Math.min(canvas.height - y, h + padY * 2);

                    // Process each face independently
                    ctx.save();
                    ctx.beginPath();
                    ctx.rect(x, y, w, h);
                    ctx.clip();

                    if (tempCtx) {
                        // AGGRESSIVE PRIVACY TECHNIQUE: Downscale -> Upscale
                        // This effectively destroys facial features by averaging large blocks of pixels.
                        
                        // 1. Calculate a tiny size (e.g., 10x10 pixels or 5% of original)
                        const pixelationFactor = 0.05; 
                        const smallW = Math.max(2, Math.floor(w * pixelationFactor));
                        const smallH = Math.max(2, Math.floor(h * pixelationFactor));
                        
                        tempCanvas.width = smallW;
                        tempCanvas.height = smallH;
                        
                        // 2. Draw the face region into the tiny canvas (Destroys details)
                        tempCtx.drawImage(img, x, y, w, h, 0, 0, smallW, smallH);
                        
                        // 3. Draw it back stretched, with a blur filter to smooth the blocks
                        ctx.filter = 'blur(20px)';
                        ctx.drawImage(tempCanvas, 0, 0, smallW, smallH, x, y, w, h);
                        
                        // 4. Add a secondary "Frost" overlay to ensure no color bleeding reveals identity
                        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
                        ctx.fillRect(x, y, w, h);
                    } else {
                        // Fallback if tempCtx fails: Solid block
                        ctx.fillStyle = '#e0e0e0';
                        ctx.fillRect(x, y, w, h);
                    }

                    ctx.restore();
                }
            }
        } else {
            console.warn("BlazeFace model not loaded. Skipping face blur.");
        }

        // --- Watermarking ---
        setImageStatus(t('postAd.applyingWatermark'));
        const fontSize = Math.max(20, Math.floor(img.width / 20));
        ctx.font = `bold ${fontSize}px Inter, sans-serif`;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'bottom';
        
        // Add shadow for better visibility
        ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        ctx.shadowBlur = 4;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;

        ctx.fillText('Presto.it', canvas.width - (fontSize), canvas.height - (fontSize / 2));

        // Export processed image
        const processedUrl = canvas.toDataURL('image/jpeg', 0.9);
        setFormData(prev => ({ ...prev, imageUrl: processedUrl }));
        
        URL.revokeObjectURL(img.src);
    } catch (error) {
        console.error("Image processing error:", error);
        alert("Error processing image. Please try another file.");
    } finally {
        setImageProcessing(false);
        setImageStatus('');
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        processImage(file);
      } else {
        alert('Please upload a valid image file');
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processImage(e.target.files[0]);
    }
  };

  const clearImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFormData(prev => ({ ...prev, imageUrl: '' }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    if (!formData.imageUrl) {
        alert(t('postAd.imagePlaceholder'));
        return;
    }

    if (imageProcessing) {
        alert("Please wait for image processing to complete.");
        return;
    }

    // --- Content Safety Check ---
    setLoading(true);
    
    try {
        const safetyCheck = await validateAdContent(formData.title, formData.description);
        
        if (!safetyCheck.allowed) {
            setSafetyAlert(`${t('postAd.safetyError')}\n\nReason: ${safetyCheck.reason}`);
            setLoading(false);
            return; // STOP SUBMISSION
        }
    } catch (err) {
        console.error("Safety check failed, failing open (optional)", err);
    }

    const finalAd: Ad = {
      ...formData,
      price: Number(formData.price), // Force number conversion
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      sellerName: user.name,
      sellerId: user.id,
      imageUrl: formData.imageUrl,
      status: 'pending'
    };
    
    addAd(finalAd);
    alert(t('postAd.success'));
    setLoading(false);
    navigate('/seller-dashboard');
  };

  if (!isAuthenticated || user?.role !== 'seller') return null;

  return (
    <div className="min-vh-100 bg-light py-5">
      <div className="container" style={{maxWidth: '800px'}}>
        {/* Safety Popup Modal */}
        {safetyAlert && (
            <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{zIndex: 2000, backgroundColor: 'rgba(0,0,0,0.6)'}}>
                <div className="card border-0 shadow-lg animate-fade-in" style={{maxWidth: '500px', animation: 'fadeIn 0.3s'}}>
                    <div className="card-header bg-danger text-white fw-bold d-flex justify-content-between align-items-center py-3">
                        <span className="d-flex align-items-center gap-2 fs-5"><AlertTriangle size={24}/> Safety Violation Detected</span>
                        <button type="button" className="btn-close btn-close-white" onClick={() => setSafetyAlert(null)}></button>
                    </div>
                    <div className="card-body p-4 text-center">
                         <div className="mb-3 text-danger">
                             <XCircle size={64} />
                         </div>
                        <h4 className="fw-bold text-danger mb-3">Action Blocked</h4>
                        <p className="lead fs-6 mb-0 text-secondary">{safetyAlert}</p>
                    </div>
                    <div className="card-footer bg-light border-0 text-center py-3">
                        <button className="btn btn-danger px-5 fw-bold" onClick={() => setSafetyAlert(null)}>I Understand</button>
                    </div>
                </div>
            </div>
        )}

        <div className="card shadow-lg border-0 overflow-hidden">
          <div className="card-header bg-primary text-white p-4 border-0">
            <h1 className="h4 fw-bold mb-1 d-flex align-items-center gap-2">
                <Sparkles size={24} className="text-white opacity-75" />
                {t('postAd.title')}
            </h1>
            <p className="mb-0 text-white-50">{t('postAd.subtitle')}</p>
          </div>
          
          <div className="card-body p-4 p-md-5">
            <form onSubmit={handleSubmit}>
              {/* Basic Info */}
              <div className="row g-4 mb-4">
                  <div className="col-md-6">
                      <label className="form-label fw-bold">
                        {t('postAd.itemTitle')} <span className="text-danger">*</span>
                      </label>
                      <input
                          type="text"
                          name="title"
                          required
                          className="form-control"
                          placeholder="e.g. MacBook Pro M1 2020"
                          value={formData.title}
                          onChange={handleChange}
                      />
                  </div>
                  <div className="col-md-6">
                      <label className="form-label fw-bold">
                        {t('postAd.category')} <span className="text-danger">*</span>
                      </label>
                      <select
                          name="category"
                          className="form-select"
                          value={formData.category}
                          onChange={handleChange}
                      >
                          {Object.values(Category).map(cat => (
                              <option key={cat} value={cat}>{t(`categories.${cat}`)}</option>
                          ))}
                      </select>
                  </div>

                  <div className="col-md-6">
                      <label className="form-label fw-bold">
                        {t('postAd.location')} <span className="text-danger">*</span>
                      </label>
                      <input
                          type="text"
                          name="location"
                          required
                          className="form-control"
                          placeholder="e.g. New York, NY"
                          value={formData.location}
                          onChange={handleChange}
                      />
                  </div>
                  <div className="col-md-6">
                      <label className="form-label fw-bold">
                        {t('postAd.price')} <span className="text-danger">*</span>
                      </label>
                      <div className="input-group">
                          <span className="input-group-text">$</span>
                          <input
                              type="number"
                              name="price"
                              required
                              min="0"
                              className="form-control"
                              placeholder="0.00"
                              value={formData.price}
                              onChange={handleChange}
                          />
                          <button
                                type="button" 
                                onClick={handleSuggestPrice}
                                disabled={priceLoading}
                                className="btn btn-outline-secondary d-flex align-items-center gap-1"
                                title="Auto Suggest Price"
                          >
                                {priceLoading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                                {t('postAd.auto')}
                          </button>
                      </div>
                  </div>
              </div>

              {/* AI Assistant Section */}
              <div className="card bg-mint border-primary border-opacity-25 mb-4" style={{backgroundColor: 'var(--c-mint)'}}>
                  <div className="card-body">
                      <div className="d-flex align-items-center mb-3">
                          <h6 className="card-subtitle text-primary fw-bold text-uppercase d-flex align-items-center gap-2">
                              <Wand2 size={16} /> {t('postAd.aiAssistant')}
                          </h6>
                      </div>
                      
                      <div className="row g-3 mb-3">
                           <div className="col-md-6">
                              <label className="form-label small text-muted mb-1">{t('postAd.condition')}</label>
                               <select 
                                  value={condition} 
                                  onChange={(e) => setCondition(e.target.value)}
                                  className="form-select form-select-sm"
                              >
                                  <option value="New">{t('postAd.conditions.new')}</option>
                                  <option value="Like New">{t('postAd.conditions.likeNew')}</option>
                                  <option value="Used - Good">{t('postAd.conditions.good')}</option>
                                  <option value="Used - Fair">{t('postAd.conditions.fair')}</option>
                                  <option value="For Parts">{t('postAd.conditions.parts')}</option>
                              </select>
                           </div>
                           <div className="col-md-6">
                              <label className="form-label small text-muted mb-1">{t('postAd.features')}</label>
                              <input 
                                  type="text" 
                                  placeholder="e.g. blue, 256GB"
                                  value={keywords}
                                  onChange={(e) => setKeywords(e.target.value)}
                                  className="form-control form-control-sm"
                              />
                           </div>
                      </div>

                      <div className="position-relative">
                          <label className="form-label fw-bold">
                            {t('postAd.descLabel')} <span className="text-danger">*</span>
                          </label>
                          <textarea
                              name="description"
                              required
                              rows={6}
                              className="form-control"
                              placeholder="..."
                              value={formData.description}
                              onChange={handleChange}
                          />
                           <button
                              type="button"
                              onClick={handleGenerateDescription}
                              disabled={loading}
                              className="btn btn-primary btn-sm position-absolute bottom-0 end-0 m-3 d-flex align-items-center gap-1 shadow-sm"
                          >
                              {loading ? <Loader2 size={14} className="animate-spin" /> : <Wand2 size={14} />}
                              {loading ? t('postAd.generating') : t('postAd.generate')}
                          </button>
                      </div>
                  </div>
              </div>

              {/* Image Upload Drag & Drop */}
              <div className="mb-4">
                   <div className="d-flex justify-content-between align-items-center mb-2">
                        <label className="form-label fw-bold mb-0">
                            {t('postAd.imageUrl')} <span className="text-danger">*</span>
                        </label>
                        <div className="d-flex gap-2">
                            <span className="badge bg-secondary d-flex align-items-center gap-1"><ShieldCheck size={12}/> Watermark</span>
                            <span className="badge bg-secondary d-flex align-items-center gap-1"><EyeOff size={12}/> Face Blur</span>
                        </div>
                   </div>
                   <div 
                        className={`border rounded-3 p-4 text-center position-relative ${isDragging ? 'border-primary bg-primary bg-opacity-10' : 'border-secondary border-dashed bg-light'}`}
                        style={{ borderStyle: 'dashed', transition: 'all 0.2s', cursor: 'pointer' }}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => !imageProcessing && fileInputRef.current?.click()}
                   >
                        <input 
                            type="file" 
                            ref={fileInputRef}
                            className="d-none" 
                            accept="image/*"
                            onChange={handleFileSelect}
                            disabled={imageProcessing}
                        />
                        
                        {imageProcessing ? (
                             <div className="py-5">
                                <Loader2 size={40} className="text-primary animate-spin mb-3" />
                                <h6 className="fw-bold">{imageStatus}</h6>
                             </div>
                        ) : formData.imageUrl ? (
                            <div className="position-relative d-inline-block">
                                <img 
                                    src={formData.imageUrl} 
                                    alt="Preview" 
                                    className="img-fluid rounded shadow-sm" 
                                    style={{ maxHeight: '300px', objectFit: 'contain' }} 
                                />
                                <button 
                                    type="button"
                                    className="btn btn-danger btn-sm position-absolute top-0 end-0 m-2 rounded-circle p-2 shadow"
                                    onClick={clearImage}
                                >
                                    <Trash2 size={16} />
                                </button>
                                <div className="position-absolute bottom-0 end-0 m-2 badge bg-success shadow">
                                    Processed & Protected
                                </div>
                            </div>
                        ) : (
                            <div className="py-4">
                                <div className="bg-white rounded-circle p-3 d-inline-block shadow-sm mb-3">
                                    <UploadCloud size={32} className="text-primary" />
                                </div>
                                <h6 className="fw-bold mb-1">{t('postAd.dragDrop')}</h6>
                                <p className="text-muted small mb-0">{t('postAd.browse')}</p>
                            </div>
                        )}
                   </div>
              </div>

              <div className="d-flex justify-content-end gap-3 pt-2">
                  <button 
                      type="button" 
                      onClick={() => navigate('/')}
                      className="btn btn-light px-4"
                  >
                      {t('postAd.cancel')}
                  </button>
                  <button 
                      type="submit" 
                      className="btn btn-primary px-5 fw-bold shadow-sm"
                      disabled={loading || imageProcessing}
                  >
                      {loading ? (
                          <div className="d-flex align-items-center gap-2">
                              <Loader2 size={16} className="animate-spin" />
                              {t('postAd.checkingSafety')}
                          </div>
                      ) : (
                          t('postAd.submit')
                      )}
                  </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostAd;