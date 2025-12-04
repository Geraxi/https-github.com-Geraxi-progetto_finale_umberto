import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Ad } from '../types';
import { ArrowLeft, Share2, Heart, Flag, MapPin, Calendar, ShieldCheck, ShoppingCart, Check, Mail } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

interface AdDetailProps {
  ads: Ad[];
}

const AdDetail: React.FC<AdDetailProps> = ({ ads }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const ad = ads.find((a) => a.id === id);
  const { t } = useLanguage();
  const { addToCart, isInCart } = useCart();
  const { user } = useAuth();

  if (!ad) {
    return (
        <div className="min-vh-100 d-flex flex-column align-items-center justify-center bg-light">
            <h2 className="fw-bold mb-3">{t('adDetail.notFound')}</h2>
            <Link to="/" className="btn btn-primary">{t('adDetail.returnHome')}</Link>
        </div>
    );
  }

  const added = isInCart(ad.id);
  const isOwner = user?.id === ad.sellerId;

  const handleContactSeller = () => {
      if (!user) {
          // Redirect to login if trying to contact
          navigate('/login');
          return;
      }

      const subject = encodeURIComponent(`Inquiry regarding: ${ad.title}`);
      const body = encodeURIComponent(`Hi ${ad.sellerName},\n\nI am interested in your item "${ad.title}" listed on Presto.it.\n\nIs it still available?\n\nBest regards,\n${user.name}`);
      
      // Open default mail client
      window.location.href = `mailto:seller_${ad.sellerId}@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-light min-vh-100 py-4">
      <div className="container">
        <button 
            onClick={() => navigate(-1)} 
            className="btn btn-link text-decoration-none text-secondary mb-3 ps-0 d-flex align-items-center gap-2"
        >
            <ArrowLeft size={16} /> {t('adDetail.back')}
        </button>

        <div className="row g-4">
          {/* Main Content */}
          <div className="col-lg-8">
            {/* Image Card */}
            <div className="card shadow-sm border-0 overflow-hidden mb-4">
                <div className="bg-secondary bg-opacity-10" style={{height: '400px'}}>
                    <img src={ad.imageUrl} alt={ad.title} className="w-100 h-100 object-fit-cover" />
                </div>
            </div>

            {/* Description Card */}
            <div className="card shadow-sm border-0 p-4">
                <div className="mb-4">
                    <h1 className="fw-bold mb-2">{ad.title}</h1>
                    <div className="d-flex flex-wrap gap-3 text-muted small">
                        <span className="d-flex align-items-center gap-1"><Calendar size={14} /> {new Date(ad.createdAt).toLocaleDateString()}</span>
                        <span className="d-flex align-items-center gap-1"><MapPin size={14} /> {ad.location}</span>
                        <span className="badge bg-light text-secondary border">{t(`categories.${ad.category}`)}</span>
                        {ad.status !== 'approved' && (
                             <span className="badge bg-warning text-dark border">{t('adCard.pending')}</span>
                        )}
                    </div>
                </div>
                
                <hr className="text-muted opacity-25" />
                
                <h5 className="fw-bold mb-3">{t('adDetail.description')}</h5>
                <div className="text-secondary" style={{whiteSpace: 'pre-line', lineHeight: '1.6'}}>
                    {ad.description}
                </div>

                 <div className="mt-5 d-flex gap-2">
                    <button className="btn btn-light d-flex align-items-center gap-2">
                        <Share2 size={16} /> {t('adDetail.share')}
                    </button>
                     <button className="btn btn-light d-flex align-items-center gap-2">
                        <Heart size={16} /> {t('adDetail.save')}
                    </button>
                    <button className="btn btn-link text-danger text-decoration-none d-flex align-items-center gap-2 ms-auto">
                        <Flag size={16} /> {t('adDetail.report')}
                    </button>
                </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="col-lg-4">
            <div className="card shadow border-0 p-4 sticky-top" style={{top: '100px'}}>
                <p className="text-muted small fw-bold text-uppercase mb-1">{t('adDetail.price')}</p>
                <div className="display-6 fw-bold text-primary mb-4">${ad.price.toLocaleString()}</div>
                
                <div className="d-grid gap-2 mb-4">
                    {added ? (
                        <button className="btn btn-success btn-lg fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2" disabled>
                            <Check size={20} /> {t('adDetail.inCart')}
                        </button>
                    ) : (
                        <button 
                            onClick={() => addToCart(ad)}
                            className="btn btn-primary btn-lg fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2"
                            disabled={isOwner || ad.status !== 'approved'}
                        >
                            <ShoppingCart size={20} /> {t('adDetail.addToCart')}
                        </button>
                    )}
                    
                    <button 
                        onClick={handleContactSeller}
                        disabled={isOwner}
                        className="btn btn-outline-primary fw-bold d-flex align-items-center justify-content-center gap-2"
                    >
                        <Mail size={18} /> {t('adDetail.contactSeller')}
                    </button>
                </div>
                
                <hr className="text-muted opacity-25" />

                <div className="d-flex align-items-center gap-3">
                    <div className="d-flex align-items-center justify-content-center rounded-circle bg-primary bg-opacity-10 text-primary fw-bold fs-4" style={{width: '56px', height: '56px'}}>
                        {ad.sellerName.charAt(0)}
                    </div>
                    <div>
                        <p className="small text-muted mb-0">{t('adDetail.soldBy')}</p>
                        <p className="fw-bold mb-0 d-flex align-items-center gap-1">
                            {ad.sellerName}
                            <ShieldCheck size={14} className="text-success" />
                        </p>
                        <small className="text-muted" style={{fontSize: '0.75rem'}}>{t('adDetail.memberSince')} 2023</small>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdDetail;