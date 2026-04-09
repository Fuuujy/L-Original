import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Instagram, Facebook, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      // Utilisation de l'heure de Paris pour la vérification
      const parisTime = new Date(now.toLocaleString("en-US", {timeZone: "Europe/Paris"}));
      const day = parisTime.getDay();
      const hours = parisTime.getHours();
      const minutes = parisTime.getMinutes();
      const currentTime = hours + minutes / 60;

      const schedule: Record<number, {start: number, end: number}[]> = {
        1: [], // Lundi
        2: [{start: 12, end: 14.5}, {start: 18.5, end: 22}], // Mardi
        3: [{start: 12, end: 14.5}, {start: 18.5, end: 22}], // Mercredi
        4: [{start: 12, end: 14.5}, {start: 18.5, end: 22}], // Jeudi
        5: [{start: 12, end: 14.5}, {start: 18.5, end: 22.5}], // Vendredi
        6: [{start: 12, end: 14.5}, {start: 18.5, end: 22.5}], // Samedi
        0: [{start: 10.5, end: 14.5}], // Dimanche
      };

      const todaySchedule = schedule[day];
      if (!todaySchedule || todaySchedule.length === 0) {
        setIsOpen(false);
        return;
      }

      setIsOpen(todaySchedule.some(slot => currentTime >= slot.start && currentTime < slot.end));
    };

    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000); // Vérifier chaque minute
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/fond.png" 
            alt="Restaurant méditerranéen" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 drop-shadow-lg"
          >
            L'Original
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 mb-10 font-light tracking-wide"
          >
            Saveurs authentiques de la Méditerranée à Montpellier
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a href="#menu" className="bg-white text-text hover:bg-gray-100 px-8 py-3 rounded-full font-medium transition-colors text-lg">
              Découvrir la carte
            </a>
            <a href="tel:+33981987285" className="bg-primary text-white hover:bg-primary-dark px-8 py-3 rounded-full font-medium transition-colors text-lg">
              Réserver une table
            </a>
          </motion.div>
        </div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 hover:text-white transition-colors z-20 cursor-pointer"
        >
          <ChevronDown size={40} />
        </motion.a>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-serif text-secondary mb-6">Un voyage culinaire</h2>
              <div className="w-20 h-1 bg-primary mb-8"></div>
              <p className="text-lg text-text-muted mb-6 leading-relaxed">
                Situé au cœur de Montpellier, L'Original vous invite à découvrir une cuisine méditerranéenne authentique et généreuse. Notre chef sélectionne avec soin des produits frais et de saison pour vous offrir une expérience gustative inoubliable.
              </p>
              <p className="text-lg text-text-muted leading-relaxed">
                Que ce soit pour partager quelques tapas entre amis, déguster nos plats signatures ou profiter de nos formules du midi, L'Original est le lieu idéal pour toutes vos envies gourmandes dans une ambiance chaleureuse.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070&auto=format&fit=crop" 
                alt="Plat méditerranéen" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Specialties Section */}
      <section id="specialties" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-secondary mb-4">Nos Spécialités</h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-text-muted max-w-2xl mx-auto text-lg">Découvrez les plats signatures qui font la renommée de L'Original, de l'entrée au dessert.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Entrée */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-surface rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-gray-100 flex flex-col"
            >
              <div className="h-64 overflow-hidden relative">
                <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full z-10 uppercase tracking-wide">Entrée</div>
                <img src="/entree.png" alt="Œuf poché crémeux" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-serif text-secondary">L'Œuf Poché Crémeux</h3>
                  <span className="text-primary font-serif text-xl font-medium whitespace-nowrap ml-4">8,50 €</span>
                </div>
                <p className="text-text-muted flex-grow">Œuf poché parfait sur son lit de crème onctueuse, éclats croustillants et croûtons dorés. Une entrée tout en douceur.</p>
              </div>
            </motion.div>

            {/* Plat */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-surface rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-gray-100 flex flex-col"
            >
              <div className="h-64 overflow-hidden relative">
                <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full z-10 uppercase tracking-wide">Plat</div>
                <img src="/plat.png" alt="Toast de Chèvre Chaud" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-serif text-secondary">Toast de Chèvre Chaud</h3>
                  <span className="text-primary font-serif text-xl font-medium whitespace-nowrap ml-4">15,50 €</span>
                </div>
                <p className="text-text-muted flex-grow">Généreux toast de chèvre fondu aux noix et pointe de miel, accompagné de sa salade fraîcheur au vinaigre balsamique.</p>
              </div>
            </motion.div>

            {/* Dessert */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-surface rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-gray-100 flex flex-col"
            >
              <div className="h-64 overflow-hidden relative">
                <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full z-10 uppercase tracking-wide">Dessert</div>
                <img src="/dessert.png" alt="Pancakes Gourmands" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-serif text-secondary">Pancakes Gourmands</h3>
                  <span className="text-primary font-serif text-xl font-medium whitespace-nowrap ml-4">7,50 €</span>
                </div>
                <p className="text-text-muted flex-grow">Pancakes moelleux maison, fruits rouges frais, banane, crème fouettée légère et son coulis gourmand.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-secondary mb-4">Notre Carte</h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-text-muted max-w-2xl mx-auto">Découvrez nos spécialités, préparées avec passion.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Formules & Entrées */}
            <div className="space-y-12">
              <div>
                <h3 className="text-3xl font-serif text-primary mb-6 border-b border-gray-200 pb-2">Formules</h3>
                <ul className="space-y-4">
                  <li className="flex justify-between items-baseline">
                    <span className="text-lg font-medium">Plat du jour</span>
                    <span className="text-primary font-serif text-xl">12 €</span>
                  </li>
                  <li className="flex justify-between items-baseline">
                    <span className="text-lg font-medium">Entrée + Plat <span className="text-sm text-text-muted font-normal">ou</span> Plat + Dessert</span>
                    <span className="text-primary font-serif text-xl">16 €</span>
                  </li>
                  <li className="flex justify-between items-baseline">
                    <span className="text-lg font-medium">Entrée + Plat + Dessert</span>
                    <span className="text-primary font-serif text-xl">20 €</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-3xl font-serif text-primary mb-6 border-b border-gray-200 pb-2">Tapas à partager</h3>
                <ul className="space-y-4">
                  <li className="flex justify-between items-baseline">
                    <span className="text-lg">Patatas bravas</span>
                    <span className="text-primary font-serif text-xl">5,50 €</span>
                  </li>
                  <li className="flex justify-between items-baseline">
                    <span className="text-lg">Pollo rebozado</span>
                    <span className="text-primary font-serif text-xl">7,00 €</span>
                  </li>
                  <li className="flex justify-between items-baseline">
                    <span className="text-lg">Croquetas de jamón</span>
                    <span className="text-primary font-serif text-xl">7,50 €</span>
                  </li>
                  <li className="flex justify-between items-baseline">
                    <span className="text-lg">Calamares fritos</span>
                    <span className="text-primary font-serif text-xl">8,50 €</span>
                  </li>
                  <li className="flex justify-between items-baseline">
                    <span className="text-lg">Assiette de fromages</span>
                    <span className="text-primary font-serif text-xl">14,00 €</span>
                  </li>
                  <li className="flex justify-between items-baseline">
                    <span className="text-lg">Assiette de charcuterie</span>
                    <span className="text-primary font-serif text-xl">16,00 €</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Plats & Desserts */}
            <div className="space-y-12">
              <div>
                <h3 className="text-3xl font-serif text-primary mb-6 border-b border-gray-200 pb-2">Plats</h3>
                <ul className="space-y-6">
                  <li>
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-lg font-medium">Blanc de poulet mariné</span>
                      <span className="text-primary font-serif text-xl">14,50 €</span>
                    </div>
                    <p className="text-sm text-text-muted">Aux épices du monde</p>
                  </li>
                  <li>
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-lg font-medium">Magret de canard</span>
                      <span className="text-primary font-serif text-xl">18,50 €</span>
                    </div>
                  </li>
                  <li>
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-lg font-medium">Saumon à la plancha</span>
                      <span className="text-primary font-serif text-xl">17,50 €</span>
                    </div>
                  </li>
                  <li>
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-lg font-medium">Entrecôte de bœuf</span>
                      <span className="text-primary font-serif text-xl">19,50 €</span>
                    </div>
                  </li>
                  <li>
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-lg font-medium">Lasagnes maison</span>
                      <span className="text-primary font-serif text-xl">15,50 €</span>
                    </div>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-3xl font-serif text-primary mb-6 border-b border-gray-200 pb-2">Desserts</h3>
                <ul className="space-y-4">
                  <li className="flex justify-between items-baseline">
                    <span className="text-lg">Tiramisu (Café ou Nutella)</span>
                    <span className="text-primary font-serif text-xl">6,50 €</span>
                  </li>
                  <li className="flex justify-between items-baseline">
                    <span className="text-lg">Fondant au chocolat</span>
                    <span className="text-primary font-serif text-xl">6,50 €</span>
                  </li>
                  <li className="flex justify-between items-baseline">
                    <span className="text-lg">Crème brûlée à la vanille</span>
                    <span className="text-primary font-serif text-xl">6,00 €</span>
                  </li>
                  <li className="flex justify-between items-baseline">
                    <span className="text-lg">Mousse au chocolat</span>
                    <span className="text-primary font-serif text-xl">5,50 €</span>
                  </li>
                  <li className="flex justify-between items-baseline">
                    <span className="text-lg">Café gourmand</span>
                    <span className="text-primary font-serif text-xl">10,00 €</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-3xl font-serif text-primary mb-6 border-b border-gray-200 pb-2">Crêpes & Gaufres</h3>
                <ul className="space-y-4">
                  <li className="flex justify-between items-baseline">
                    <span className="text-lg">Sucre</span>
                    <span className="text-primary font-serif text-xl">3,00 €</span>
                  </li>
                  <li className="flex justify-between items-baseline">
                    <span className="text-lg">Nutella</span>
                    <span className="text-primary font-serif text-xl">4,00 €</span>
                  </li>
                  <li className="flex justify-between items-baseline">
                    <span className="text-lg">Confiture</span>
                    <span className="text-primary font-serif text-xl">3,50 €</span>
                  </li>
                  <li className="flex justify-between items-baseline">
                    <span className="text-lg">Miel</span>
                    <span className="text-primary font-serif text-xl">3,50 €</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="mt-16 text-center">
             <p className="text-text-muted italic">Notre carte propose également un large choix de boissons chaudes, jus de fruits, sodas et sirops.</p>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section id="info" className="py-24 bg-secondary text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Infos Pratiques</h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {/* Adresse */}
            <a 
              href="https://maps.google.com/?q=16+Rue+Henri+René,+34000+Montpellier" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center text-center bg-gray-800/40 p-8 rounded-2xl border border-gray-700/50 hover:bg-gray-800/60 transition-all group hover:-translate-y-1 cursor-pointer"
            >
              <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <MapPin className="text-primary" size={32} />
              </div>
              <h4 className="text-xl font-medium mb-4 text-white">Adresse</h4>
              <div className="text-gray-300 group-hover:text-primary transition-colors">
                16 Rue Henri René<br />
                34000 Montpellier
                <span className="block mt-4 text-sm text-primary font-medium underline underline-offset-4 group-hover:text-primary-dark">Ouvrir dans Google Maps</span>
              </div>
            </a>

            {/* Téléphone */}
            <a 
              href="tel:+33981987285" 
              className="flex flex-col items-center text-center bg-gray-800/40 p-8 rounded-2xl border border-gray-700/50 hover:bg-gray-800/60 transition-all group hover:-translate-y-1 cursor-pointer"
            >
              <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Phone className="text-primary" size={32} />
              </div>
              <h4 className="text-xl font-medium mb-4 text-white">Réservation</h4>
              <div className="text-gray-300 group-hover:text-primary transition-colors text-xl font-medium">
                09 81 98 72 85
                <span className="block mt-4 text-sm text-primary font-medium underline underline-offset-4 group-hover:text-primary-dark">Appeler maintenant</span>
              </div>
            </a>

            {/* Horaires */}
            <div className="flex flex-col items-center text-center bg-gray-800/40 p-8 rounded-2xl border border-gray-700/50">
              <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-6 shadow-lg">
                <Clock className="text-primary" size={32} />
              </div>
              <h4 className="text-xl font-medium mb-4 flex flex-col items-center gap-3">
                Horaires
                <span className={`text-xs px-3 py-1.5 rounded-full font-medium tracking-wide ${isOpen ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                  {isOpen ? 'OUVERT ACTUELLEMENT' : 'FERMÉ ACTUELLEMENT'}
                </span>
              </h4>
              <ul className="space-y-3 text-gray-300 text-sm w-full">
                <li className="flex justify-between items-center border-b border-gray-700/50 pb-2">
                  <span className="font-medium">Lundi</span> 
                  <span className="text-primary">Fermé</span>
                </li>
                <li className="flex justify-between items-center border-b border-gray-700/50 pb-2">
                  <span className="font-medium">Mardi</span> 
                  <span className="text-right">12:00–14:30<br/>18:30–22:00</span>
                </li>
                <li className="flex justify-between items-center border-b border-gray-700/50 pb-2">
                  <span className="font-medium">Mercredi</span> 
                  <span className="text-right">12:00–14:30<br/>18:30–22:00</span>
                </li>
                <li className="flex justify-between items-center border-b border-gray-700/50 pb-2">
                  <span className="font-medium">Jeudi</span> 
                  <span className="text-right">12:00–14:30<br/>18:30–22:00</span>
                </li>
                <li className="flex justify-between items-center border-b border-gray-700/50 pb-2">
                  <span className="font-medium">Vendredi</span> 
                  <span className="text-right">12:00–14:30<br/>18:30–22:30</span>
                </li>
                <li className="flex justify-between items-center border-b border-gray-700/50 pb-2">
                  <span className="font-medium">Samedi</span> 
                  <span className="text-right">12:00–14:30<br/>18:30–22:30</span>
                </li>
                <li className="flex justify-between items-center pt-1">
                  <span className="font-medium">Dimanche</span> 
                  <span className="text-right">10:30–14:30</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <span className="font-serif text-2xl font-bold text-white block mb-2">L'Original</span>
            <p className="text-sm">Restaurant Méditerranéen à Montpellier</p>
          </div>
          
          <div className="flex space-x-6 mb-6 md:mb-0">
            <a href="#" className="hover:text-white transition-colors"><Instagram size={24} /></a>
            <a href="#" className="hover:text-white transition-colors"><Facebook size={24} /></a>
          </div>
          
          <div className="text-sm text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} L'Original. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
      <Analytics />
    </div>
  );
}
