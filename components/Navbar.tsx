import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X, Globe, User as UserIcon, LogOut, CheckSquare, Store, ShoppingCart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

interface NavbarProps {
  onSearch: (query: string) => void;
  initialSearch?: string;
}

const Navbar: React.FC<NavbarProps> = ({ onSearch, initialSearch = '' }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState(initialSearch);
  const [langOpen, setLangOpen] = React.useState(false);
  const [userOpen, setUserOpen] = React.useState(false);
  const location = useLocation();
  const { t, language, setLanguage } = useLanguage();
  const { user, logout } = useAuth();
  const { cartItems } = useCart();

  // Sync internal state if URL param changes
  useEffect(() => {
    setSearchQuery(initialSearch);
  }, [initialSearch]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary sticky-top shadow-sm">
      <div className="container">
        {/* Logo */}
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
          <ShoppingBag className="text-white" size={28} />
          <span>Presto<span className="text-white opacity-75">.it</span></span>
        </Link>

        {/* Mobile Toggle */}
        <button 
          className="navbar-toggler border-0" 
          type="button" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="text-white" /> : <Menu className="text-white" />}
        </button>

        {/* Menu Content */}
        <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`}>
          
          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="d-flex mx-auto my-3 my-lg-0 flex-grow-1 px-lg-5" style={{maxWidth: '600px'}}>
            <div className="input-group">
                <input
                    type="text"
                    placeholder={t('navbar.searchPlaceholder')}
                    className="form-control border-0 bg-light"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="btn btn-secondary text-white">
                    <Search size={18} />
                </button>
            </div>
          </form>

          {/* Links */}
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center gap-2">
            <li className="nav-item">
              <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active fw-bold' : ''}`}>
                {t('navbar.home')}
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/#categories" className="nav-link">
                {t('navbar.categories')}
              </Link>
            </li>

            {/* Cart Icon */}
             <li className="nav-item me-2">
              <Link to="/cart" className="nav-link position-relative text-white">
                <ShoppingCart size={22} />
                {cartItems.length > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger border border-light text-white" style={{fontSize: '0.65rem'}}>
                        {cartItems.length}
                    </span>
                )}
              </Link>
            </li>
            
            {/* Auth Buttons or User Profile */}
            {user ? (
                <>
                  {/* Seller Actions */}
                  {user.role === 'seller' && (
                     <li className="nav-item">
                        <Link 
                          to="/seller-dashboard" 
                          className="btn btn-light rounded-pill text-primary fw-bold d-flex align-items-center gap-1 px-3 me-2"
                        >
                          <Store size={16} />
                          {t('navbar.sellerDashboard')}
                        </Link>
                     </li>
                  )}

                  {/* Revisor Actions */}
                  {user.role === 'revisor' && (
                     <li className="nav-item">
                        <Link 
                          to="/revisor-dashboard" 
                          className="btn btn-secondary rounded-pill text-white fw-bold d-flex align-items-center gap-1 px-3 me-2 border-white"
                        >
                          <CheckSquare size={16} />
                          {t('navbar.revisorDashboard')}
                        </Link>
                     </li>
                  )}
                  
                  <li className="nav-item dropdown position-relative">
                    <button 
                        className="nav-link btn btn-link text-white fw-medium d-flex align-items-center gap-1 text-decoration-none"
                        onClick={(e) => { e.preventDefault(); setUserOpen(!userOpen); }}
                    >
                        <UserIcon size={16} /> {user.name}
                    </button>
                    <div className={`dropdown-menu dropdown-menu-end ${userOpen ? 'show' : ''}`} style={{position: 'absolute'}}>
                        <Link 
                            to="/profile" 
                            className="dropdown-item d-flex align-items-center gap-2"
                            onClick={() => setUserOpen(false)}
                        >
                            <UserIcon size={16}/> {t('navbar.profile')}
                        </Link>
                        <div className="dropdown-divider"></div>
                        <button 
                            onClick={() => { logout(); setUserOpen(false); }} 
                            className="dropdown-item text-danger d-flex align-items-center gap-2"
                        >
                            <LogOut size={16} /> {t('auth.logout')}
                        </button>
                    </div>
                  </li>
                </>
            ) : (
                <>
                    <li className="nav-item">
                        <Link to="/login" className="nav-link text-white fw-medium">
                            {t('auth.loginTitle')}
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/register" className="btn btn-outline-light btn-sm rounded-pill px-3 fw-bold">
                            {t('auth.registerTitle')}
                        </Link>
                    </li>
                </>
            )}

            {/* Language Dropdown */}
            <li className="nav-item dropdown position-relative ms-2">
                <button 
                    className="nav-link btn btn-link text-white text-uppercase fw-bold d-flex align-items-center gap-1 text-decoration-none"
                    onClick={(e) => { e.preventDefault(); setLangOpen(!langOpen); }}
                >
                    <Globe size={18} /> {language}
                </button>
                <div className={`dropdown-menu dropdown-menu-end ${langOpen ? 'show' : ''}`} style={{position: 'absolute'}}>
                    <button onClick={() => { setLanguage('en'); setLangOpen(false); }} className={`dropdown-item ${language === 'en' ? 'active' : ''}`}>English</button>
                    <button onClick={() => { setLanguage('it'); setLangOpen(false); }} className={`dropdown-item ${language === 'it' ? 'active' : ''}`}>Italiano</button>
                    <button onClick={() => { setLanguage('es'); setLangOpen(false); }} className={`dropdown-item ${language === 'es' ? 'active' : ''}`}>Español</button>
                </div>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;