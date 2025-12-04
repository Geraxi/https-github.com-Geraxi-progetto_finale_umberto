import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { CreditCard, CheckCircle, Loader2, ArrowLeft } from 'lucide-react';

const Checkout: React.FC = () => {
    const { cartItems, total, clearCart } = useCart();
    const { t } = useLanguage();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handlePayment = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        
        // Simulate payment processing
        setTimeout(() => {
            setLoading(false);
            setSuccess(true);
            clearCart();
        }, 2000);
    };

    if (success) {
        return (
            <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
                <div className="card shadow-lg border-0 text-center p-5" style={{maxWidth: '500px'}}>
                    <div className="mb-4 text-success">
                        <CheckCircle size={80} />
                    </div>
                    <h2 className="fw-bold mb-3">{t('checkout.successTitle')}</h2>
                    <p className="text-muted mb-4">{t('checkout.successDesc')}</p>
                    <button onClick={() => navigate('/')} className="btn btn-primary px-5 fw-bold">
                        {t('checkout.backHome')}
                    </button>
                </div>
            </div>
        );
    }

    if (cartItems.length === 0) {
        navigate('/');
        return null;
    }

    return (
        <div className="min-vh-100 bg-light py-5">
            <div className="container" style={{maxWidth: '900px'}}>
                <button 
                    onClick={() => navigate('/cart')} 
                    className="btn btn-link text-decoration-none text-secondary mb-3 ps-0 d-flex align-items-center gap-2"
                >
                    <ArrowLeft size={16} /> Back to Cart
                </button>
                
                <h2 className="fw-bold mb-4">{t('checkout.title')}</h2>

                <div className="row g-4">
                    <div className="col-lg-7">
                        <div className="card shadow-sm border-0 p-4 mb-4">
                            <h5 className="fw-bold mb-3">{t('checkout.shipping')}</h5>
                            <form className="row g-3">
                                <div className="col-12">
                                    <input type="text" className="form-control" placeholder="Full Name" required />
                                </div>
                                <div className="col-12">
                                    <input type="text" className="form-control" placeholder="Address" required />
                                </div>
                                <div className="col-md-6">
                                    <input type="text" className="form-control" placeholder="City" required />
                                </div>
                                <div className="col-md-3">
                                    <input type="text" className="form-control" placeholder="Zip" required />
                                </div>
                            </form>
                        </div>

                        <div className="card shadow-sm border-0 p-4">
                            <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
                                <CreditCard size={20}/> {t('checkout.payment')}
                            </h5>
                            <form onSubmit={handlePayment} className="row g-3">
                                <div className="col-12">
                                    <label className="form-label small fw-bold text-muted">{t('checkout.cardName')}</label>
                                    <input type="text" className="form-control" placeholder="JOHN DOE" required />
                                </div>
                                <div className="col-12">
                                    <label className="form-label small fw-bold text-muted">{t('checkout.cardNumber')}</label>
                                    <input type="text" className="form-control" placeholder="0000 0000 0000 0000" required />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label small fw-bold text-muted">{t('checkout.expDate')}</label>
                                    <input type="text" className="form-control" placeholder="MM/YY" required />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label small fw-bold text-muted">{t('checkout.cvv')}</label>
                                    <input type="text" className="form-control" placeholder="123" required />
                                </div>
                                
                                <div className="col-12 mt-4">
                                    <button 
                                        type="submit" 
                                        disabled={loading}
                                        className="btn btn-primary w-100 py-3 fw-bold d-flex align-items-center justify-content-center gap-2 shadow-sm"
                                    >
                                        {loading ? <Loader2 size={20} className="animate-spin" /> : t('checkout.payNow')}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    <div className="col-lg-5">
                        <div className="card shadow-sm border-0 p-4 bg-white">
                            <h5 className="fw-bold mb-4">{t('checkout.summary')}</h5>
                            <div className="d-flex flex-column gap-3 mb-4">
                                {cartItems.map(item => (
                                    <div key={item.id} className="d-flex justify-content-between align-items-center">
                                        <div className="d-flex align-items-center gap-3">
                                            <img src={item.imageUrl} alt="" className="rounded" style={{width: '40px', height: '40px', objectFit: 'cover'}}/>
                                            <span className="small fw-medium text-truncate" style={{maxWidth: '150px'}}>{item.title}</span>
                                        </div>
                                        <span className="small fw-bold">${item.price}</span>
                                    </div>
                                ))}
                            </div>
                            <hr />
                            <div className="d-flex justify-content-between align-items-center">
                                <span className="fw-bold fs-5">{t('cart.total')}</span>
                                <span className="fw-bold fs-4 text-primary">${total.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;