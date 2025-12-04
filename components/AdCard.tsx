import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, ShoppingCart, Check } from 'lucide-react';
import { Ad } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';

interface AdCardProps {
  ad: Ad;
}

const AdCard: React.FC<AdCardProps> = ({ ad }) => {
  const { t } = useLanguage();
  const { addToCart, isInCart } = useCart();
  
  const added = isInCart(ad.id);

  const handleAddToCart = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      addToCart(ad);
  };

  return (
    <div className="col">
        <div className="card h-100 shadow-sm border-0">
            <Link to={`/ad/${ad.id}`} className="text-decoration-none text-dark group h-100 d-flex flex-column">
                <div className="ad-card-img-container position-relative">
                    <img 
                    src={ad.imageUrl} 
                    alt={ad.title} 
                    className="card-img-top"
                    loading="lazy"
                    />
                    <div className="position-absolute top-0 end-0 m-2">
                        <span className="badge bg-light text-primary shadow-sm">
                            {t(`categories.${ad.category}`)}
                        </span>
                    </div>
                </div>
                
                <div className="card-body d-flex flex-column">
                    <h5 className="card-title text-truncate fw-bold mb-1">
                        {ad.title}
                    </h5>
                    <p className="card-text text-primary fw-bold fs-4 mb-3">
                        ${ad.price.toLocaleString()}
                    </p>
                    
                    <div className="d-flex justify-content-between text-muted small mb-3">
                        <div className="d-flex align-items-center gap-1 text-truncate" style={{maxWidth: '50%'}}>
                            <MapPin size={14} />
                            <span className="text-truncate">{ad.location}</span>
                        </div>
                        <div className="d-flex align-items-center gap-1">
                            <Clock size={14} />
                            <span>{new Date(ad.createdAt).toLocaleDateString()}</span>
                        </div>
                    </div>

                    <div className="mt-auto d-flex gap-2">
                        <span className="btn btn-outline-primary flex-grow-1 btn-sm fw-medium">
                            {t('adCard.viewDetails')}
                        </span>
                        <button 
                            onClick={handleAddToCart}
                            disabled={added}
                            className={`btn btn-sm fw-bold d-flex align-items-center justify-content-center px-3 ${added ? 'btn-success' : 'btn-primary'}`}
                            title={t('adDetail.addToCart')}
                        >
                            {added ? <Check size={18} /> : <ShoppingCart size={18} />}
                        </button>
                    </div>
                </div>
            </Link>
        </div>
    </div>
  );
};

export default AdCard;