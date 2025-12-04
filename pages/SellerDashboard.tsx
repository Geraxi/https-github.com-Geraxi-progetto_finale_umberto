import React from 'react';
import { useAds } from '../contexts/AdContext';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { PlusCircle, Store } from 'lucide-react';
import { Navigate, Link } from 'react-router-dom';

const SellerDashboard: React.FC = () => {
    const { allAds } = useAds();
    const { user } = useAuth();
    const { t } = useLanguage();

    if (!user || user.role !== 'seller') {
        return <Navigate to="/" />;
    }

    const myAds = allAds.filter(ad => ad.sellerId === user.id);

    const getStatusBadge = (status: string) => {
        switch(status) {
            case 'approved': return <span className="badge bg-success">{t('seller.statuses.approved')}</span>;
            case 'rejected': return <span className="badge bg-danger">{t('seller.statuses.rejected')}</span>;
            default: return <span className="badge bg-warning text-dark">{t('seller.statuses.pending')}</span>;
        }
    };

    return (
        <div className="container py-5 min-vh-100">
            <div className="d-flex justify-content-between align-items-center mb-5">
                <div>
                    <h2 className="fw-bold d-flex align-items-center gap-2">
                        <Store className="text-primary" /> {t('seller.title')}
                    </h2>
                    <p className="text-muted mb-0">{t('seller.subtitle')}</p>
                </div>
                <Link to="/post-ad" className="btn btn-primary fw-bold d-flex align-items-center gap-2 shadow-sm">
                    <PlusCircle size={18} /> {t('postAd.title')}
                </Link>
            </div>

            {myAds.length === 0 ? (
                <div className="text-center py-5 bg-light rounded border">
                    <Store size={48} className="text-secondary mb-3 opacity-50" />
                    <h5 className="text-muted">{t('seller.empty')}</h5>
                    <Link to="/post-ad" className="btn btn-link fw-bold">{t('home.startSelling')}</Link>
                </div>
            ) : (
                <div className="table-responsive bg-white rounded shadow-sm border">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="bg-light">
                            <tr>
                                <th className="py-3 ps-4">{t('postAd.itemTitle')}</th>
                                <th className="py-3">{t('postAd.price')}</th>
                                <th className="py-3">{t('postAd.category')}</th>
                                <th className="py-3">{t('seller.status')}</th>
                                <th className="py-3 text-end pe-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {myAds.map(ad => (
                                <tr key={ad.id}>
                                    <td className="ps-4">
                                        <div className="d-flex align-items-center gap-3">
                                            <img src={ad.imageUrl} alt="" className="rounded" style={{width: '40px', height: '40px', objectFit: 'cover'}} />
                                            <span className="fw-medium">{ad.title}</span>
                                        </div>
                                    </td>
                                    <td>${ad.price}</td>
                                    <td>{t(`categories.${ad.category}`)}</td>
                                    <td>{getStatusBadge(ad.status)}</td>
                                    <td className="text-end pe-4">
                                        <Link to={`/ad/${ad.id}`} className="btn btn-sm btn-outline-secondary">
                                            {t('adCard.viewDetails')}
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default SellerDashboard;