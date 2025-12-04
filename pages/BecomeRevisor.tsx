import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { ShieldCheck, DollarSign, Globe, ArrowRight } from 'lucide-react';

const BecomeRevisor: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-vh-100 bg-light">
        {/* Hero */}
        <div className="bg-primary text-white py-5">
            <div className="container py-5 text-center">
                <ShieldCheck size={64} className="mb-4 text-white opacity-75" />
                <h1 className="display-4 fw-bold mb-3">{t('workWithUs.title')}</h1>
                <p className="lead opacity-75 mb-5" style={{maxWidth: '700px', margin: '0 auto'}}>
                    {t('workWithUs.subtitle')}
                </p>
                <Link to="/register?role=revisor" className="btn btn-light btn-lg fw-bold px-5 shadow">
                    {t('workWithUs.cta')} <ArrowRight size={20} className="ms-2" />
                </Link>
            </div>
        </div>

        {/* Benefits */}
        <div className="container py-5 mt-n5 position-relative z-1" style={{marginTop: '-60px'}}>
            <div className="row g-4">
                <div className="col-md-4">
                    <div className="card h-100 border-0 shadow-sm text-center p-4">
                        <div className="bg-success bg-opacity-10 text-success rounded-circle p-3 d-inline-block mx-auto mb-3">
                            <DollarSign size={32} />
                        </div>
                        <h4 className="fw-bold">{t('workWithUs.benefit1Title')}</h4>
                        <p className="text-muted">{t('workWithUs.benefit1Desc')}</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card h-100 border-0 shadow-sm text-center p-4">
                        <div className="bg-info bg-opacity-10 text-info rounded-circle p-3 d-inline-block mx-auto mb-3">
                            <Globe size={32} />
                        </div>
                        <h4 className="fw-bold">{t('workWithUs.benefit2Title')}</h4>
                        <p className="text-muted">{t('workWithUs.benefit2Desc')}</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card h-100 border-0 shadow-sm text-center p-4">
                        <div className="bg-warning bg-opacity-10 text-warning rounded-circle p-3 d-inline-block mx-auto mb-3">
                            <ShieldCheck size={32} />
                        </div>
                        <h4 className="fw-bold">{t('workWithUs.benefit3Title')}</h4>
                        <p className="text-muted">{t('workWithUs.benefit3Desc')}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default BecomeRevisor;