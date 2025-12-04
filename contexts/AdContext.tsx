import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Ad, Category, AdStatus } from '../types';
import { Language } from '../translations';
import { useLanguage } from './LanguageContext';

// Multilingual Initial Data with Status
const INITIAL_ADS_DATA: Record<Language, Ad[]> = {
  en: [
    // Requested Items
    {
      id: 'req_1',
      title: 'Complete Full Webstack Developer Course 2024',
      price: 1300,
      category: Category.Services,
      description: 'Master React, Node.js, Laravel and more. 80+ hours of video content. Lifetime access.',
      imageUrl: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      sellerName: 'Dev Academy',
      sellerId: 'system_req_1',
      location: 'Online / Remote',
      status: 'approved'
    },
    {
      id: 'req_2',
      title: 'Harry Potter Complete Book Series',
      price: 80,
      category: Category.BooksMovies,
      description: 'The complete 7-book collection of Harry Potter by J.K. Rowling. Hardcover, excellent condition.',
      imageUrl: 'https://images.unsplash.com/photo-1626618012641-bfbca5a31239?auto=format&fit=crop&w=1000&q=80',
      createdAt: new Date(Date.now() - 7200000).toISOString(),
      sellerName: 'BookWorm',
      sellerId: 'system_req_2',
      location: 'Milan, Italy',
      status: 'approved'
    },
    {
      id: 'req_3',
      title: 'Star Wars: The Skywalker Saga (Blu-ray 4K)',
      price: 120,
      category: Category.BooksMovies,
      description: 'Complete 9-movie collection in 4K Ultra HD. Includes bonus features disc.',
      imageUrl: 'https://images.unsplash.com/photo-1478479405421-ce83c92fb3ba?auto=format&fit=crop&w=1000&q=80',
      createdAt: new Date(Date.now() - 10800000).toISOString(),
      sellerName: 'Galaxy Collector',
      sellerId: 'system_req_3',
      location: 'Rome, Italy',
      status: 'approved'
    },
    // Electronics
    { id: 'el_1', title: 'iPhone 14 Pro Max 256GB', price: 900, category: Category.Electronics, description: 'Deep Purple, unlocked, battery health 95%.', imageUrl: 'https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Tech Store', sellerId: 's1', location: 'Milan, Italy', status: 'approved' },
    { id: 'el_2', title: 'Sony WH-1000XM5 Headphones', price: 280, category: Category.Electronics, description: 'Noise cancelling, silver, barely used.', imageUrl: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Audio Phil', sellerId: 's2', location: 'Turin, Italy', status: 'approved' },
    { id: 'el_3', title: 'Canon EOS R6 Camera Body', price: 1800, category: Category.Electronics, description: 'Mirrorless camera, low shutter count.', imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Snap Shot', sellerId: 's3', location: 'Florence, Italy', status: 'approved' },
    // Vehicles
    { id: 'vh_1', title: '2019 Ford Mustang GT', price: 32000, category: Category.Vehicles, description: 'V8 Manual, 25k miles, red exterior.', imageUrl: 'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Mike Motors', sellerId: 's4', location: 'Bologna, Italy', status: 'approved' },
    { id: 'vh_2', title: 'Vespa Primavera 150', price: 4500, category: Category.Vehicles, description: 'Classic Italian style, mint green, low mileage.', imageUrl: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'City Scoots', sellerId: 's5', location: 'Rome, Italy', status: 'approved' },
    // Real Estate
    { id: 're_1', title: 'Modern Downtown Loft', price: 450000, category: Category.RealEstate, description: '1 bed 1 bath, exposed brick, large windows.', imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Urban Living', sellerId: 's6', location: 'Verona, Italy', status: 'approved' },
    { id: 're_2', title: 'Cozy Cottage by the Lake', price: 275000, category: Category.RealEstate, description: '2 bed, huge garden, private dock.', imageUrl: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Nature Homes', sellerId: 's7', location: 'Como, Italy', status: 'approved' },
    // Fashion
    { id: 'fa_1', title: 'Vintage Levi 501 Jeans', price: 45, category: Category.Fashion, description: 'Original 90s wash, size 32/32.', imageUrl: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Retro Fit', sellerId: 's8', location: 'Naples, Italy', status: 'approved' },
    { id: 'fa_2', title: 'Nike Air Jordan 1 High', price: 220, category: Category.Fashion, description: 'Chicago colorway, brand new in box.', imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Sneaker Head', sellerId: 's9', location: 'Venice, Italy', status: 'approved' },
    // Home & Garden
    { id: 'hg_1', title: 'Weber Gas Grill', price: 300, category: Category.HomeGarden, description: 'Spirit II E-310, 3 burners, cover included.', imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'BBQ King', sellerId: 's10', location: 'Genoa, Italy', status: 'approved' },
    { id: 'hg_2', title: 'Large Monstera Plant', price: 60, category: Category.HomeGarden, description: 'Healthy, 3ft tall, includes ceramic pot.', imageUrl: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Plant Parent', sellerId: 's11', location: 'Palermo, Italy', status: 'approved' },
    // Sports
    { id: 'sp_1', title: 'Wilson Pro Staff Tennis Racket', price: 140, category: Category.Sports, description: 'Federer edition, grip size 3.', imageUrl: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Ace Serve', sellerId: 's12', location: 'Bari, Italy', status: 'approved' },
    // Jobs
    { id: 'jb_1', title: 'Senior React Developer', price: 800, category: Category.Jobs, description: 'Remote role, $120k-$150k yr. 5+ years exp required.', imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Tech Corp', sellerId: 's13', location: 'Remote', status: 'approved' },
    // Books & Movies Extras
    { id: 'bm_1', title: 'Lord of the Rings Box Set', price: 45, category: Category.BooksMovies, description: 'Paperback anniversary edition.', imageUrl: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Fantasy Fan', sellerId: 's14', location: 'Pisa, Italy', status: 'approved' },
  ],
  it: [
     // Requested Items
    {
      id: 'req_1',
      title: 'Corso Completo Sviluppatore Web Fullstack 2024',
      price: 1300,
      category: Category.Services,
      description: 'Padroneggia React, Node.js, Laravel e altro. Oltre 80 ore di contenuti video. Accesso a vita.',
      imageUrl: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      sellerName: 'Dev Academy',
      sellerId: 'system_req_1',
      location: 'Online / Remoto',
      status: 'approved'
    },
    {
      id: 'req_2',
      title: 'Serie Completa Libri Harry Potter',
      price: 80,
      category: Category.BooksMovies,
      description: 'La collezione completa di 7 libri di Harry Potter di J.K. Rowling. Copertina rigida, condizioni eccellenti.',
      imageUrl: 'https://images.unsplash.com/photo-1626618012641-bfbca5a31239?auto=format&fit=crop&w=1000&q=80',
      createdAt: new Date(Date.now() - 7200000).toISOString(),
      sellerName: 'BookWorm',
      sellerId: 'system_req_2',
      location: 'Milano, IT',
      status: 'approved'
    },
    {
      id: 'req_3',
      title: 'Star Wars: La Saga degli Skywalker (Blu-ray 4K)',
      price: 120,
      category: Category.BooksMovies,
      description: 'Collezione completa di 9 film in 4K Ultra HD. Include disco contenuti speciali.',
      imageUrl: 'https://images.unsplash.com/photo-1478479405421-ce83c92fb3ba?auto=format&fit=crop&w=1000&q=80',
      createdAt: new Date(Date.now() - 10800000).toISOString(),
      sellerName: 'Galaxy Collector',
      sellerId: 'system_req_3',
      location: 'Roma, IT',
      status: 'approved'
    },
    // Electronics
    { id: 'el_1', title: 'iPhone 14 Pro Max 256GB', price: 900, category: Category.Electronics, description: 'Viola scuro, sbloccato, salute batteria 95%.', imageUrl: 'https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Tech Store', sellerId: 's1', location: 'Napoli, IT', status: 'approved' },
    { id: 'el_2', title: 'Cuffie Sony WH-1000XM5', price: 280, category: Category.Electronics, description: 'Cancellazione rumore, argento, usate pochissimo.', imageUrl: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Audio Phil', sellerId: 's2', location: 'Torino, IT', status: 'approved' },
    { id: 'el_3', title: 'Canon EOS R6 Corpo', price: 1800, category: Category.Electronics, description: 'Mirrorless, pochi scatti.', imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Snap Shot', sellerId: 's3', location: 'Firenze, IT', status: 'approved' },
    // Vehicles
    { id: 'vh_1', title: '2019 Ford Mustang GT', price: 32000, category: Category.Vehicles, description: 'V8 Manuale, 40k km, rossa.', imageUrl: 'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Mike Motors', sellerId: 's4', location: 'Bologna, IT', status: 'approved' },
    { id: 'vh_2', title: 'Vespa Primavera 150', price: 4500, category: Category.Vehicles, description: 'Stile classico, verde menta, pochi km.', imageUrl: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'City Scoots', sellerId: 's5', location: 'Genova, IT', status: 'approved' },
    // Real Estate
    { id: 're_1', title: 'Loft Moderno in Centro', price: 450000, category: Category.RealEstate, description: 'Bilocale, mattoni a vista, ampie finestre.', imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Urban Living', sellerId: 's6', location: 'Milano, IT', status: 'approved' },
    { id: 're_2', title: 'Villetta sul Lago', price: 275000, category: Category.RealEstate, description: 'Trilocale, giardino enorme, molo privato.', imageUrl: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Nature Homes', sellerId: 's7', location: 'Como, IT', status: 'approved' },
    // Fashion
    { id: 'fa_1', title: 'Jeans Levi 501 Vintage', price: 45, category: Category.Fashion, description: 'Lavaggio anni 90 originale, taglia 32/32.', imageUrl: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Retro Fit', sellerId: 's8', location: 'Verona, IT', status: 'approved' },
    { id: 'fa_2', title: 'Nike Air Jordan 1 High', price: 220, category: Category.Fashion, description: 'Colorazione Chicago, nuove in scatola.', imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Sneaker Head', sellerId: 's9', location: 'Milano, IT', status: 'approved' },
    // Home & Garden
    { id: 'hg_1', title: 'Griglia a Gas Weber', price: 300, category: Category.HomeGarden, description: 'Spirit II E-310, 3 fuochi, copertura inclusa.', imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'BBQ King', sellerId: 's10', location: 'Bari, IT', status: 'approved' },
     // Books & Movies Extras
    { id: 'bm_1', title: 'Cofanetto Signore degli Anelli', price: 45, category: Category.BooksMovies, description: 'Edizione anniversario copertina flessibile.', imageUrl: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Fantasy Fan', sellerId: 's14', location: 'Pisa, IT', status: 'approved' },
    // Jobs
    { id: 'jb_1', title: 'Sviluppatore React Senior', price: 800, category: Category.Jobs, description: 'Ruolo remoto, 5+ anni esperienza richiesta.', imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Tech Corp', sellerId: 's13', location: 'Remoto', status: 'approved' },
  ],
  es: [
    // Requested Items
    {
      id: 'req_1',
      title: 'Curso Completo Desarrollador Web Fullstack 2024',
      price: 1300,
      category: Category.Services,
      description: 'Domina React, Node.js, Laravel y más. Más de 80 horas de video. Acceso de por vida.',
      imageUrl: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      sellerName: 'Dev Academy',
      sellerId: 'system_req_1',
      location: 'Online / Remoto',
      status: 'approved'
    },
    {
      id: 'req_2',
      title: 'Serie Completa Libros Harry Potter',
      price: 80,
      category: Category.BooksMovies,
      description: 'La colección completa de 7 libros de Harry Potter por J.K. Rowling. Tapa dura, excelente condición.',
      imageUrl: 'https://images.unsplash.com/photo-1626618012641-bfbca5a31239?auto=format&fit=crop&w=1000&q=80',
      createdAt: new Date(Date.now() - 7200000).toISOString(),
      sellerName: 'BookWorm',
      sellerId: 'system_req_2',
      location: 'Madrid, ES',
      status: 'approved'
    },
    {
      id: 'req_3',
      title: 'Star Wars: La Saga Skywalker (Blu-ray 4K)',
      price: 120,
      category: Category.BooksMovies,
      description: 'Colección completa de 9 películas en 4K Ultra HD. Incluye disco de extras.',
      imageUrl: 'https://images.unsplash.com/photo-1478479405421-ce83c92fb3ba?auto=format&fit=crop&w=1000&q=80',
      createdAt: new Date(Date.now() - 10800000).toISOString(),
      sellerName: 'Galaxy Collector',
      sellerId: 'system_req_3',
      location: 'Barcelona, ES',
      status: 'approved'
    },
    // Electronics
    { id: 'el_1', title: 'iPhone 14 Pro Max 256GB', price: 900, category: Category.Electronics, description: 'Morado oscuro, libre, salud batería 95%.', imageUrl: 'https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Tech Store', sellerId: 's1', location: 'Valencia, ES', status: 'approved' },
    { id: 'el_2', title: 'Auriculares Sony WH-1000XM5', price: 280, category: Category.Electronics, description: 'Cancelación de ruido, plata, apenas usado.', imageUrl: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Audio Phil', sellerId: 's2', location: 'Sevilla, ES', status: 'approved' },
    // Vehicles
    { id: 'vh_1', title: '2019 Ford Mustang GT', price: 32000, category: Category.Vehicles, description: 'V8 Manual, 40k km, rojo.', imageUrl: 'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Mike Motors', sellerId: 's4', location: 'Bilbao, ES', status: 'approved' },
    // Real Estate
    { id: 're_1', title: 'Loft Moderno en Centro', price: 450000, category: Category.RealEstate, description: '1 hab 1 baño, ladrillo visto, grandes ventanas.', imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Urban Living', sellerId: 's6', location: 'Madrid, ES', status: 'approved' },
    // Fashion
    { id: 'fa_1', title: 'Vaqueros Levi 501 Vintage', price: 45, category: Category.Fashion, description: 'Lavado años 90 original, talla 32/32.', imageUrl: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Retro Fit', sellerId: 's8', location: 'Granada, ES', status: 'approved' },
     // Books & Movies Extras
    { id: 'bm_1', title: 'Set El Señor de los Anillos', price: 45, category: Category.BooksMovies, description: 'Edición aniversario tapa blanda.', imageUrl: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Fantasy Fan', sellerId: 's14', location: 'Malaga, ES', status: 'approved' },
    // Jobs
    { id: 'jb_1', title: 'Desarrollador React Senior', price: 800, category: Category.Jobs, description: 'Remoto, 5+ años de experiencia.', imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80', createdAt: new Date().toISOString(), sellerName: 'Tech Corp', sellerId: 's13', location: 'Remoto', status: 'approved' },
  ]
};

interface AdContextType {
  ads: Ad[];
  allAds: Ad[]; // Includes pending/rejected
  addAd: (ad: Ad) => void;
  approveAd: (id: string) => void;
  rejectAd: (id: string) => void;
  resetAdStatus: (id: string) => void;
}

const AdContext = createContext<AdContextType | undefined>(undefined);

export const AdProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { language } = useLanguage();
  const [localAds, setLocalAds] = useState<Ad[]>([]);

  // Merge initial localized data with user added ads
  const allAds = [...(INITIAL_ADS_DATA[language] || INITIAL_ADS_DATA['en']), ...localAds];
  
  // Public facing ads (Approved only)
  const ads = allAds.filter(ad => ad.status === 'approved');

  const addAd = (newAd: Ad) => {
    // New ads default to pending
    setLocalAds(prev => [newAd, ...prev]);
  };

  const approveAd = (id: string) => {
    setLocalAds(prev => prev.map(ad => ad.id === id ? { ...ad, status: 'approved' } : ad));
  };

  const rejectAd = (id: string) => {
    setLocalAds(prev => prev.map(ad => ad.id === id ? { ...ad, status: 'rejected' } : ad));
  };

  const resetAdStatus = (id: string) => {
    setLocalAds(prev => prev.map(ad => ad.id === id ? { ...ad, status: 'pending' } : ad));
  };

  return (
    <AdContext.Provider value={{ ads, allAds, addAd, approveAd, rejectAd, resetAdStatus }}>
      {children}
    </AdContext.Provider>
  );
};

export const useAds = () => {
  const context = useContext(AdContext);
  if (!context) {
    throw new Error('useAds must be used within an AdProvider');
  }
  return context;
};
