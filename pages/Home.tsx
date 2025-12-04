import React, { useMemo } from 'react';
import { Ad, Category } from '../types';
import AdCard from '../components/AdCard';
import { ArrowRight, Sparkles, Monitor, Car, Home as HomeIcon, Shirt, Dumbbell, Briefcase, Wrench, ShoppingBag, MapPin, X, BookOpen } from 'lucide-react';
import { Link, useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

interface HomeProps {
  ads: Ad[];
}

const CATEGORY_ICONS: Record<Category, React.ReactNode> = {
  [Category.Electronics]: <Monitor size={24} />,
  [Category.Vehicles]: <Car size={24} />,
  [Category.RealEstate]: <HomeIcon size={24} />,
  [Category.Fashion]: <Shirt size={24} />,
  [Category.Sports]: <Dumbbell size={24} />,
  [Category.Jobs]: <Briefcase size={24} />,
  [Category.Services]: <Wrench size={24} />,
  [Category.HomeGarden]: <HomeIcon size={24} />,
  [Category.BooksMovies]: <BookOpen size={24} />,
};

const Home: React.FC<HomeProps> = ({ ads }) => {
  const { t } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const currentCategory = searchParams.get('category');
  const currentSearch = searchParams.get('search');
  const isSearchPage = location.pathname === '/search';

  // If a filter is active OR we are on the search page, show all matching ads. If not (Home), show latest 8.
  const displayAds = useMemo(() => {
    if (currentCategory || currentSearch || isSearchPage) {
        return [...ads].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return [...ads].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 8);
  }, [ads, currentCategory, currentSearch, isSearchPage]);

  const handleHeroAction = () => {
    if (!user) {
        navigate('/login');
    } else if (user.role === 'seller') {
        navigate('/post-ad');
    } else if (user.role === 'revisor') {
        navigate('/revisor-dashboard');
    } else {
        navigate('/register'); 
    }
  };

  const getHeroButtonText = () => {
      if (!user) return t('home.startSelling');
      if (user.role === 'seller') return t('home.startSelling');
      if (user.role === 'revisor') return t('navbar.revisorDashboard');
      return t('auth.roles.seller'); // Become a seller
  };

  const scrollToLatest = () => {
      const element = document.getElementById('latest');
      if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
      }
  };

  const handleCategoryClick = (category: string) => {
    setSearchParams(prev => {
        const newParams = new URLSearchParams(prev);
        if (currentCategory === category) {
            newParams.delete('category'); // Toggle off
        } else {
            newParams.set('category', category);
        }
        return newParams;
    });
    // Slight delay to allow render then scroll
    setTimeout(scrollToLatest, 100);
  };

  const clearFilters = () => {
      setSearchParams(new URLSearchParams());
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Hero Section */}
      <div className="hero-section text-white py-5 py-md-5 mb-5 position-relative">
        <div className="container py-5 text-center position-relative z-1">
          <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-white bg-opacity-10 border border-light mb-4">
            <Sparkles size={16} className="text-info" />
            <span className="small fw-bold text-uppercase tracking-wider">{t('home.aiBadge')}</span>
          </div>
          <h1 className="display-4 fw-bold mb-3">
            {t('home.heroTitle')} <br className="d-md-none"/> 
            <span className="text-info">{t('home.heroSubtitle')}</span>
          </h1>
          <p className="lead mb-5 mx-auto opacity-75" style={{maxWidth: '700px'}}>
            {t('home.heroDesc')}
          </p>
          <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
            <button onClick={handleHeroAction} className="btn btn-secondary btn-lg fw-bold px-5 shadow">
              {getHeroButtonText()}
            </button>
            <button onClick={scrollToLatest} className="btn btn-outline-light btn-lg px-5">
              {t('home.exploreListings')}
            </button>
          </div>
        </div>
      </div>

      {/* Categories Strip */}
      <div className="container mb-5" id="categories">
        <div className="d-flex justify-content-between align-items-center mb-4">
            <h6 className="text-muted fw-bold text-uppercase mb-0">{t('home.browseCategory')}</h6>
        </div>
        <div className="row row-cols-2 row-cols-md-4 row-cols-lg-9 g-3">
            {Object.values(Category).map((cat) => {
                const isActive = currentCategory === cat;
                return (
                    <div key={cat} className="col">
                        <div 
                            onClick={() => handleCategoryClick(cat)}
                            className={`category-card h-100 p-3 rounded text-center cursor-pointer user-select-none ${isActive ? 'border-primary bg-light shadow' : ''}`}
                            style={{cursor: 'pointer'}}
                        >
                            <div className={`category-icon-wrapper mx-auto mb-3 ${isActive ? 'bg-primary text-white' : ''}`}>
                                {CATEGORY_ICONS[cat]}
                            </div>
                            <span className={`d-block small fw-bold ${isActive ? 'text-primary' : 'text-dark'}`}>
                                {t(`categories.${cat}`)}
                            </span>
                        </div>
                    </div>
                );
            })}
        </div>
      </div>

      {/* Latest Ads Grid */}
      <div className="bg-white py-5 flex-grow-1" id="latest">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-4">
            <div>
              <h2 className="fw-bold mb-1">
                  {currentCategory 
                    ? t(`categories.${currentCategory}`) 
                    : (isSearchPage ? t('home.viewAllMobile') : t('home.latestListings'))
                  }
                  {currentSearch && <span className="text-muted fs-4 ms-2">"{currentSearch}"</span>}
              </h2>
              <p className="text-muted mb-0">
                  {currentCategory || currentSearch || isSearchPage
                    ? `${displayAds.length} results found` 
                    : t('home.latestDesc')}
              </p>
            </div>
            
            {(currentCategory || currentSearch) ? (
                <button onClick={clearFilters} className="btn btn-outline-danger btn-sm d-flex align-items-center gap-1">
                    <X size={16} /> Clear Filters
                </button>
            ) : (
                !isSearchPage && (
                    <Link to="/search" className="btn btn-link text-decoration-none fw-bold d-none d-sm-inline-flex align-items-center gap-1">
                      {t('home.viewAll')} <ArrowRight size={16} />
                    </Link>
                )
            )}
          </div>

          {displayAds.length === 0 ? (
             <div className="text-center py-5 bg-light rounded border">
                <div className="bg-white rounded-circle p-4 d-inline-block mb-3 shadow-sm">
                    <ShoppingBag size={48} className="text-secondary" />
                </div>
                <h4 className="fw-bold">{t('home.noListings')}</h4>
                <p className="text-muted mb-4">{t('home.beFirst')}</p>
                <Link to="/post-ad" className="btn btn-primary">{t('home.postAd')}</Link>
             </div>
          ) : (
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
                {displayAds.map((ad) => (
                <AdCard key={ad.id} ad={ad} />
                ))}
            </div>
          )}
          
          {!currentCategory && !currentSearch && !isSearchPage && (
            <div className="mt-4 text-center d-sm-none">
                <Link to="/search" className="btn btn-outline-secondary w-100">
                    {t('home.viewAllMobile')}
                </Link>
            </div>
          )}
        </div>
      </div>

      {/* Trust Section */}
      {!currentCategory && !currentSearch && (
          <div className="bg-light bg-opacity-50 py-5">
            <div className="container">
                <div className="row g-4 text-center">
                    <div className="col-md-4">
                        <div className="d-inline-flex align-items-center justify-content-center bg-success bg-opacity-10 text-success rounded-circle p-3 mb-3">
                            <Sparkles size={32} />
                        </div>
                        <h5 className="fw-bold">{t('home.trust.aiTitle')}</h5>
                        <p className="text-muted small px-4">{t('home.trust.aiDesc')}</p>
                    </div>
                    <div className="col-md-4">
                        <div className="d-inline-flex align-items-center justify-content-center bg-primary bg-opacity-10 text-primary rounded-circle p-3 mb-3">
                            <MapPin size={32} />
                        </div>
                        <h5 className="fw-bold">{t('home.trust.localTitle')}</h5>
                        <p className="text-muted small px-4">{t('home.trust.localDesc')}</p>
                    </div>
                    <div className="col-md-4">
                        <div className="d-inline-flex align-items-center justify-content-center bg-info bg-opacity-10 text-info rounded-circle p-3 mb-3">
                            <Monitor size={32} />
                        </div>
                        <h5 className="fw-bold">{t('home.trust.verifiedTitle')}</h5>
                        <p className="text-muted small px-4">{t('home.trust.verifiedDesc')}</p>
                    </div>
                </div>
            </div>
          </div>
      )}
    </div>
  );
};

export default Home;