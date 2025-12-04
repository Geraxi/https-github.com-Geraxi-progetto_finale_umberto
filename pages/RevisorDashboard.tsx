import React from 'react';
import { useAds } from '../contexts/AdContext';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Check, X, DollarSign, Clock } from 'lucide-react';
import { Navigate } from 'react-router-dom';

const RevisorDashboard: React.FC = () => {
    const { allAds, approveAd, rejectAd } = useAds();
    const { user, incrementWallet } = useAuth();
    const { t } = useLanguage();

    if (!user || user.role !== 'revisor') {
        return <Navigate to="/" />;
    }

    const pendingAds = allAds.filter(ad => ad.status === 'pending');

    const handleApprove = (id: string) => {
        approveAd(id);
        incrementWallet(5); // Earn $5
    };

    const handleReject = (id: string) => {
        rejectAd(id);
    };

    return (
        <div className="container py-5 min-vh-100">
            <div className="row mb-5 align-items-center">
                <div className="col-md-8">
                    <h2 className="fw-bold">{t('revisor.title')}</h2>
                    <p className="text-muted">{t('revisor.subtitle')}</p>
                </div>
                <div className="col-md-4 text-md-end">
                    <div className="card bg-success text-white d-inline-block">
                        <div className="card-body py-2 px-4 d-flex align-items-center gap-2">
                             <DollarSign size={24} />
                             <div>
                                <small className="d-block text-white-50 small">{t('revisor.earned')}</small>
                                <span className="h4 fw-bold mb-0">${user.wallet.toFixed(2)}</span>
                             </div>
                        </div>
                    </div>
                </div>
            </div>

            {pendingAds.length === 0 ? (
                <div className="text-center py-5 bg-light rounded border">
                    <Clock size={48} className="text-secondary mb-3 opacity-50" />
                    <h5 className="text-muted">{t('revisor.empty')}</h5>
                </div>
            ) : (
                <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                    {pendingAds.map(ad => (
                        <div className="col" key={ad.id}>
                            <div className="card h-100 shadow-sm border-0">
                                <img src={ad.imageUrl} alt={ad.title} className="card-img-top" style={{height: '200px', objectFit: 'cover'}} />
                                <div className="card-body">
                                    <h5 className="card-title fw-bold">{ad.title}</h5>
                                    <p className="text-primary fw-bold">${ad.price}</p>
                                    <p className="card-text small text-muted line-clamp-3">{ad.description}</p>
                                    <hr />
                                    <div className="d-flex gap-2">
                                        <button 
                                            onClick={() => handleApprove(ad.id)} 
                                            className="btn btn-success flex-grow-1 d-flex align-items-center justify-content-center gap-1"
                                        >
                                            <Check size={18} /> {t('revisor.approve')}
                                        </button>
                                        <button 
                                            onClick={() => handleReject(ad.id)} 
                                            className="btn btn-danger flex-grow-1 d-flex align-items-center justify-content-center gap-1"
                                        >
                                            <X size={18} /> {t('revisor.reject')}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default RevisorDashboard;