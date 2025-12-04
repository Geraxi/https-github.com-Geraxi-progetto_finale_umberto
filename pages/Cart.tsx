import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';

const Cart: React.FC = () => {
    const { cartItems, removeFromCart, total } = useCart();
    const { t } = useLanguage();
    const navigate = useNavigate();

    return (
        <div className="min-vh-100 bg-light py-5">
            <div className="container">
                <h2 className="fw-bold mb-4 d-flex align-items-center gap-2">
                    <ShoppingBag /> {t('cart.title')}
                </h2>

                {cartItems.length === 0 ? (
                    <div className="card shadow-sm border-0 text-center py-5">
                        <div className="card-body">
                            <ShoppingBag size={48} className="text-muted opacity-25 mb-3" />
                            <h4 className="text-muted mb-4">{t('cart.empty')}</h4>
                            <Link to="/" className="btn btn-primary fw-bold">
                                {t('cart.continueShopping')}
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="row g-4">
                        <div className="col-lg-8">
                            <div className="card shadow-sm border-0 overflow-hidden">
                                <ul className="list-group list-group-flush">
                                    {cartItems.map((item) => (
                                        <li key={item.id} className="list-group-item p-4 d-flex flex-column flex-sm-row align-items-center gap-4">
                                            <img 
                                                src={item.imageUrl} 
                                                alt={item.title} 
                                                className="rounded object-fit-cover" 
                                                style={{width: '100px', height: '100px'}} 
                                            />
                                            <div className="flex-grow-1 text-center text-sm-start">
                                                <h5 className="fw-bold mb-1">{item.title}</h5>
                                                <p className="text-muted small mb-0">{t(`categories.${item.category}`)}</p>
                                            </div>
                                            <div className="text-end d-flex flex-column align-items-center align-items-sm-end gap-2">
                                                <span className="fw-bold fs-5 text-primary">${item.price.toLocaleString()}</span>
                                                <button 
                                                    onClick={() => removeFromCart(item.id)} 
                                                    className="btn btn-outline-danger btn-sm d-flex align-items-center gap-1"
                                                >
                                                    <Trash2 size={14} /> {t('cart.remove')}
                                                </button>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="col-lg-4">
                            <div className="card shadow border-0 p-4">
                                <h5 className="fw-bold mb-4">{t('cart.total')}</h5>
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="text-muted">Subtotal ({cartItems.length} {t('cart.items')})</span>
                                    <span className="fw-bold">${total.toLocaleString()}</span>
                                </div>
                                <div className="d-flex justify-content-between mb-4">
                                    <span className="text-muted">Shipping</span>
                                    <span className="text-success fw-bold">Free</span>
                                </div>
                                <hr className="text-muted opacity-25" />
                                <div className="d-flex justify-content-between align-items-center mb-4">
                                    <span className="fs-5 fw-bold">{t('cart.total')}</span>
                                    <span className="fs-3 fw-bold text-primary">${total.toLocaleString()}</span>
                                </div>
                                <button 
                                    onClick={() => navigate('/checkout')} 
                                    className="btn btn-primary w-100 py-3 fw-bold d-flex align-items-center justify-content-center gap-2 shadow-sm"
                                >
                                    {t('cart.checkout')} <ArrowRight size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;