import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { ShoppingBag } from 'lucide-react';
import { Role } from '../types';

const Register: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('buyer');
  
  const { register } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    const roleParam = searchParams.get('role');
    if (roleParam === 'revisor' || roleParam === 'seller' || roleParam === 'buyer') {
        setRole(roleParam as Role);
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email) {
      register(name, email, role);
      
      // Redirect based on selected role
      if (role === 'revisor') {
        navigate('/revisor-dashboard');
      } else if (role === 'seller') {
        navigate('/seller-dashboard');
      } else {
        navigate('/');
      }
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light py-5">
      <div className="card shadow-lg border-0" style={{ maxWidth: '500px', width: '100%' }}>
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-4">
            <div className="text-primary d-inline-block mb-3">
              <ShoppingBag size={48} />
            </div>
            <h2 className="fw-bold">{t('auth.registerTitle')}</h2>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-medium">{t('auth.name')}</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="John Doe"
              />
            </div>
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
            <div className="mb-3">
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

            <div className="mb-4">
                <label className="form-label fw-medium">{t('auth.role')}</label>
                <div className="d-flex flex-column gap-2">
                    {/* Buyer Option */}
                    <div className={`p-3 border rounded position-relative ${role === 'buyer' ? 'border-primary bg-primary bg-opacity-10' : 'bg-white'}`}>
                        <div className="form-check mb-0">
                            <input 
                                className="form-check-input" 
                                type="radio" 
                                name="role" 
                                id="roleBuyer" 
                                checked={role === 'buyer'} 
                                onChange={() => setRole('buyer')}
                            />
                            <label className="form-check-label fw-bold w-100 stretched-link" htmlFor="roleBuyer" style={{cursor: 'pointer'}}>
                                {t('auth.roles.buyer')}
                            </label>
                        </div>
                    </div>

                    {/* Seller Option */}
                     <div className={`p-3 border rounded position-relative ${role === 'seller' ? 'border-primary bg-primary bg-opacity-10' : 'bg-white'}`}>
                        <div className="form-check mb-0">
                            <input 
                                className="form-check-input" 
                                type="radio" 
                                name="role" 
                                id="roleSeller" 
                                checked={role === 'seller'} 
                                onChange={() => setRole('seller')}
                            />
                            <label className="form-check-label fw-bold w-100 stretched-link" htmlFor="roleSeller" style={{cursor: 'pointer'}}>
                                {t('auth.roles.seller')}
                            </label>
                        </div>
                    </div>

                    {/* Revisor Option */}
                     <div className={`p-3 border rounded position-relative ${role === 'revisor' ? 'border-primary bg-primary bg-opacity-10' : 'bg-white'}`}>
                        <div className="form-check mb-0">
                            <input 
                                className="form-check-input" 
                                type="radio" 
                                name="role" 
                                id="roleRevisor" 
                                checked={role === 'revisor'} 
                                onChange={() => setRole('revisor')}
                            />
                            <label className="form-check-label fw-bold w-100 stretched-link" htmlFor="roleRevisor" style={{cursor: 'pointer'}}>
                                {t('auth.roles.revisor')}
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            <button type="submit" className="btn btn-primary w-100 fw-bold py-2 mb-3">
              {t('auth.submitRegister')}
            </button>
          </form>

          <div className="text-center text-muted small">
            {t('auth.hasAccount')} <Link to="/login" className="text-primary fw-bold text-decoration-none">{t('auth.loginLink')}</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;