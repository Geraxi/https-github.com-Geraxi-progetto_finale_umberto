
import React, { useState } from 'react';
import { useAds } from '../contexts/AdContext';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Check, X, DollarSign, Clock, Archive, Undo2, Eye, Calendar, MapPin, CheckCircle, XCircle } from 'lucide-react';
import { Navigate } from 'react-router-dom';
import { Ad } from '../types';

const RevisorDashboard: React.FC = () => {
    const { allAds, approveAd, rejectAd, resetAdStatus } = useAds();
    const { user, incrementWallet } = useAuth();
    const { t } = useLanguage();
    const [activeTab, setActiveTab] = useState<'queue' | 'history'>('queue');
    const [selectedAd, setSelectedAd] = useState<Ad | null>(null);
    const [notification, setNotification] = useState<{message: string, type: 'success' | 'danger'} | null>(null);

    if (!user || user.role !== 'revisor') {
        return <Navigate to="/" />;
    }

    const pendingAds = allAds.filter(ad => ad.status === 'pending');
    const historyAds = allAds.filter(ad => ad.status !== 'pending');

    const showNotification = (message: string, type: 'success' | 'danger') => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 3000);
    };

    const handleApprove = (id: string, e?: React.MouseEvent) => {
        e?.stopPropagation();
        approveAd(id);
        incrementWallet(5); // Earn $5
        setSelectedAd(null);
        showNotification(t('revisor.feedback.approved'), 'success');
    };

    const handleReject = (id: string, e?: React.MouseEvent) => {
        e?.stopPropagation();
        rejectAd(id);
        setSelectedAd(null);
        showNotification(t('revisor.feedback.rejected'), 'danger');
    };

    const handleUndo = (id: string, status: string) => {
        if (status === 'approved') {
            incrementWallet(-5); // Deduct earnings if undoing approval
        }
        resetAdStatus(id);
        showNotification(t('revisor.feedback.undone'), 'success');
    };

    return (
        <div className="container py-5 min-vh-100">
            {/* Header & Stats */}
            <div className="row g-4 mb-5">
                <div className="col-lg-6">
                    <h2 className="fw-bold">{t('revisor.title')}</h2>
                    <p className="text-muted mb-0">{t('revisor.subtitle')}</p>
                </div>
                <div className="col-lg-6">
                    <div className="row g-3">
                         <div className="col-4">
                            <div className="card border-0 shadow-sm bg-primary text-white text-center py-2 h-100">
                                <span className="h4 fw-bold mb-0">{pendingAds.length}</span>
                                <small className="opacity-75 d-block" style={{fontSize: '0.7rem'}}>{t('revisor.stats.pending')}</small>
                            </div>
                         </div>
                         <div className="col-4">
                            <div className="card border-0 shadow-sm bg-success text-white text-center py-2 h-100">
                                <span className="h4 fw-bold mb-0">{allAds.filter(a => a.status === 'approved').length}</span>
                                <small className="opacity-75 d-block" style={{fontSize: '0.7rem'}}>{t('revisor.stats.approved')}</small>
                            </div>
                         </div>
                         <div className="col-4">
                             <div className="card border-0 shadow-sm bg-dark text-white text-center py-2 h-100">
                                <div className="d-flex align-items-center justify-content-center gap-1">
                                    <DollarSign size={18} />
                                    <span className="h4 fw-bold mb-0">{user.wallet.toFixed(2)}</span>
                                </div>
                                <small className="opacity-75 d-block" style={{fontSize: '0.7rem'}}>{t('revisor.earned')}</small>
                            </div>
                         </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <ul className="nav nav-pills mb-4 gap-2">
                <li className="nav-item">
                    <button 
                        className={`nav-link fw-bold px-4 d-flex align-items-center gap-2 ${activeTab === 'queue' ? 'active' : 'bg-white text-secondary border'}`}
                        onClick={() => setActiveTab('queue')}
                    >
                        <Clock size={16} /> {t('revisor.tabs.queue')}
                        <span className="badge bg-light text-dark rounded-pill ms-1">{pendingAds.length}</span>
                    </button>
                </li>
                <li className="nav-item">
                     <button 
                        className={`nav-link fw-bold px-4 d-flex align-items-center gap-2 ${activeTab === 'history' ? 'active' : 'bg-white text-secondary border'}`}
                        onClick={() => setActiveTab('history')}
                    >
                        <Archive size={16} /> {t('revisor.tabs.history')}
                    </button>
                </li>
            </ul>

            {/* Content Area */}
            {activeTab === 'queue' ? (
                pendingAds.length === 0 ? (
                    <div className="text-center py-5 bg-light rounded border border-dashed">
                        <div className="bg-white rounded-circle p-4 d-inline-block mb-3 shadow-sm">
                            <Check size={40} className="text-success" />
                        </div>
                        <h5 className="text-muted fw-bold">{t('revisor.empty')}</h5>
                    </div>
                ) : (
                    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                        {pendingAds.map(ad => (
                            <div className="col" key={ad.id}>
                                <div className="card h-100 shadow-sm border-0 group hover-shadow transition-all">
                                    <div className="position-relative">
                                        <img src={ad.imageUrl} alt={ad.title} className="card-img-top" style={{height: '220px', objectFit: 'cover'}} />
                                        <span className="badge bg-warning text-dark position-absolute top-0 end-0 m-2 shadow-sm">
                                            {t('seller.statuses.pending')}
                                        </span>
                                    </div>
                                    <div className="card-body">
                                        <div className="d-flex justify-content-between align-items-start mb-2">
                                            <h5 className="card-title fw-bold mb-0 text-truncate">{ad.title}</h5>
                                            <span className="fw-bold text-primary">${ad.price}</span>
                                        </div>
                                        <p className="card-text small text-muted text-truncate mb-3">{t(`categories.${ad.category}`)}</p>
                                        
                                        <div className="d-grid gap-2">
                                            <button 
                                                onClick={() => setSelectedAd(ad)} 
                                                className="btn btn-light btn-sm fw-bold d-flex align-items-center justify-content-center gap-2"
                                            >
                                                <Eye size={16} /> {t('revisor.modal.quickView')}
                                            </button>
                                            <div className="d-flex gap-2">
                                                <button 
                                                    onClick={(e) => handleApprove(ad.id, e)} 
                                                    className="btn btn-success flex-grow-1 btn-sm fw-bold d-flex align-items-center justify-content-center gap-1"
                                                >
                                                    <Check size={16} /> {t('revisor.approve')}
                                                </button>
                                                <button 
                                                    onClick={(e) => handleReject(ad.id, e)} 
                                                    className="btn btn-danger flex-grow-1 btn-sm fw-bold d-flex align-items-center justify-content-center gap-1"
                                                >
                                                    <X size={16} /> {t('revisor.reject')}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )
            ) : (
                // History Tab
                historyAds.length === 0 ? (
                    <div className="text-center py-5 bg-light rounded border border-dashed">
                        <Archive size={40} className="text-muted opacity-25 mb-3" />
                        <h5 className="text-muted fw-bold">{t('revisor.history.empty')}</h5>
                    </div>
                ) : (
                    <div className="card shadow-sm border-0 overflow-hidden">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="bg-light">
                                    <tr>
                                        <th className="py-3 ps-4">{t('postAd.itemTitle')}</th>
                                        <th>{t('postAd.category')}</th>
                                        <th>{t('postAd.price')}</th>
                                        <th>{t('revisor.history.action')}</th>
                                        <th className="text-end pe-4"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {historyAds.map(ad => (
                                        <tr key={ad.id}>
                                            <td className="ps-4">
                                                <div className="d-flex align-items-center gap-3">
                                                    <img src={ad.imageUrl} alt="" className="rounded" style={{width: '40px', height: '40px', objectFit: 'cover'}} />
                                                    <span className="fw-medium">{ad.title}</span>
                                                </div>
                                            </td>
                                            <td><small className="text-muted">{t(`categories.${ad.category}`)}</small></td>
                                            <td>${ad.price}</td>
                                            <td>
                                                {ad.status === 'approved' ? (
                                                    <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-25 px-3">
                                                        {t('revisor.stats.approved')}
                                                    </span>
                                                ) : (
                                                    <span className="badge bg-danger bg-opacity-10 text-danger border border-danger border-opacity-25 px-3">
                                                        {t('revisor.stats.rejected')}
                                                    </span>
                                                )}
                                            </td>
                                            <td className="text-end pe-4">
                                                <button 
                                                    onClick={() => handleUndo(ad.id, ad.status)} 
                                                    className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center gap-1"
                                                    title="Undo Action"
                                                >
                                                    <Undo2 size={14} /> {t('revisor.history.undo')}
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )
            )}

            {/* Quick View Modal */}
            {selectedAd && (
                <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}} tabIndex={-1}>
                    <div className="modal-dialog modal-lg modal-dialog-centered">
                        <div className="modal-content border-0 shadow-lg">
                            <div className="modal-header border-0 pb-0">
                                <h5 className="modal-title fw-bold">{t('revisor.modal.title')}</h5>
                                <button type="button" className="btn-close" onClick={() => setSelectedAd(null)}></button>
                            </div>
                            <div className="modal-body">
                                <div className="row g-4">
                                    <div className="col-md-6">
                                        <img src={selectedAd.imageUrl} alt={selectedAd.title} className="img-fluid rounded shadow-sm w-100 object-fit-cover" style={{maxHeight: '300px'}} />
                                    </div>
                                    <div className="col-md-6">
                                        <h4 className="fw-bold mb-2">{selectedAd.title}</h4>
                                        <h3 className="text-primary fw-bold mb-3">${selectedAd.price}</h3>
                                        
                                        <div className="d-flex flex-wrap gap-2 mb-3">
                                             <span className="badge bg-light text-dark border d-flex align-items-center gap-1">
                                                {t(`categories.${selectedAd.category}`)}
                                             </span>
                                             <span className="badge bg-light text-dark border d-flex align-items-center gap-1">
                                                <MapPin size={12}/> {selectedAd.location}
                                             </span>
                                             <span className="badge bg-light text-dark border d-flex align-items-center gap-1">
                                                <Calendar size={12}/> {new Date(selectedAd.createdAt).toLocaleDateString()}
                                             </span>
                                        </div>

                                        <p className="text-muted small mb-0 fw-bold">{t('adDetail.description')}:</p>
                                        <div className="bg-light p-3 rounded border text-secondary small" style={{maxHeight: '150px', overflowY: 'auto'}}>
                                            {selectedAd.description}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer border-0 pt-0">
                                <button type="button" className="btn btn-light" onClick={() => setSelectedAd(null)}>{t('revisor.modal.close')}</button>
                                <button onClick={() => handleReject(selectedAd.id)} className="btn btn-danger fw-bold d-flex align-items-center gap-2">
                                    <X size={18} /> {t('revisor.reject')}
                                </button>
                                <button onClick={() => handleApprove(selectedAd.id)} className="btn btn-success fw-bold d-flex align-items-center gap-2">
                                    <Check size={18} /> {t('revisor.approve')}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Toast Notification */}
            {notification && (
                <div className={`toast-container position-fixed bottom-0 end-0 p-3`} style={{zIndex: 1050}}>
                    <div className={`toast show align-items-center text-white bg-${notification.type} border-0 shadow`}>
                        <div className="d-flex">
                            <div className="toast-body d-flex align-items-center gap-2">
                                {notification.type === 'success' ? <CheckCircle size={18}/> : <XCircle size={18}/>}
                                {notification.message}
                            </div>
                            <button type="button" className="btn-close btn-close-white me-2 m-auto" onClick={() => setNotification(null)}></button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RevisorDashboard;
