import React from 'react';
import { Heart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-dark text-white py-5 mt-auto">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <h4 className="fw-bold mb-3 d-flex align-items-center gap-2">
                Presto<span className="text-primary">.it</span>
            </h4>
            <p className="text-secondary small">
              {t('footer.desc')}
            </p>
          </div>
          
          <div className="col-md-2">
            <h6 className="fw-bold mb-3 text-uppercase text-light opacity-75">{t('footer.quickLinks')}</h6>
            <ul className="list-unstyled small text-secondary">
              <li className="mb-2"><Link to="/work-with-us" className="text-decoration-none text-secondary hover-white">{t('footer.workWithUs')}</Link></li>
              <li className="mb-2"><a href="#" className="text-decoration-none text-secondary hover-white">{t('footer.about')}</a></li>
              <li className="mb-2"><a href="#" className="text-decoration-none text-secondary hover-white">{t('footer.safety')}</a></li>
              <li className="mb-2"><a href="#" className="text-decoration-none text-secondary hover-white">{t('footer.terms')}</a></li>
              <li className="mb-2"><a href="#" className="text-decoration-none text-secondary hover-white">{t('footer.privacy')}</a></li>
            </ul>
          </div>

          <div className="col-md-2">
             {/* Spacing or extra column */}
          </div>

          <div className="col-md-4">
            <h6 className="fw-bold mb-3 text-uppercase text-light opacity-75">{t('footer.newsletter')}</h6>
            <p className="small text-secondary mb-3">{t('footer.subscribe')}</p>
            <div className="input-group">
                <input type="email" className="form-control bg-secondary text-white border-0" placeholder="Email address" />
                <button className="btn btn-primary fw-bold">
                    {t('footer.go')}
                </button>
            </div>
          </div>
        </div>
        
        <hr className="border-secondary my-5" />
        
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center text-secondary small">
          <p className="mb-2 mb-md-0">&copy; {new Date().getFullYear()} Presto Market. {t('footer.rights')}</p>
          <p className="d-flex align-items-center gap-1 mb-0">
            {t('footer.madeWith')} <Heart size={14} className="text-danger fill-current" /> {t('footer.by')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;