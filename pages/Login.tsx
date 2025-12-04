import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { ShoppingBag } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      login(email);
      
      // Mirror the logic in AuthContext to determine redirection
      // In a real app, 'login' would return the user object
      if (email.includes('revisor')) {
          navigate('/revisor-dashboard');
      } else if (email.includes('seller')) {
          navigate('/seller-dashboard');
      } else {
          navigate('/');
      }
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light py-5">
      <div className="card shadow-lg border-0" style={{ maxWidth: '400px', width: '100%' }}>
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-4">
            <div className="text-primary d-inline-block mb-3">
              <ShoppingBag size={48} />
            </div>
            <h2 className="fw-bold">{t('auth.loginTitle')}</h2>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-medium">{t('auth.email')}</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="name@example.com"
              />
            </div>
            <div className="mb-4">
              <label className="form-label fw-medium">{t('auth.password')}</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
              />
            </div>
            <button type="submit" className="btn btn-primary w-100 fw-bold py-2 mb-3">
              {t('auth.submitLogin')}
            </button>
          </form>

          <div className="text-center text-muted small">
            {t('auth.noAccount')} <Link to="/register" className="text-primary fw-bold text-decoration-none">{t('auth.registerLink')}</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;