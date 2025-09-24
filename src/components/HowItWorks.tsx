import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    icon: '🔍',
    title: 'Recherchez',
    description: 'Trouvez le service dont vous avez besoin parmi les nombreuses offres disponibles dans votre quartier.'
  },
  {
    icon: '💬',
    title: 'Discutez',
    description: 'Contactez directement le prestataire pour discuter des détails et convenir d\'un rendez-vous.'
  },
  {
    icon: '🤝',
    title: 'Rencontrez',
    description: 'Rencontrez votre voisin prestataire et bénéficiez du service demandé en toute simplicité.'
  },
  {
    icon: '⭐',
    title: 'Évaluez',
    description: 'Partagez votre expérience en laissant une évaluation pour aider la communauté.'
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Comment ça marche ?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Échanger des services avec vos voisins n'a jamais été aussi simple. Suivez ces étapes et rejoignez notre communauté locale.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
            >
              <div className="bg-white rounded-2xl shadow-lg p-6 h-full relative z-10 hover:shadow-xl transition-shadow duration-300">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 flex items-center justify-center bg-primary/10 rounded-full mb-4">
                    <span className="text-3xl">{step.icon}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
                <div className="absolute top-6 right-6 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary">
                  {index + 1}
                </div>
              </div>
              
              {/* Connecteurs entre les étapes (sauf pour la dernière) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform translate-x-1/2 -translate-y-1/2 z-0">
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 0L40 20L20 40L0 20L20 0Z" fill="#007BFF" fillOpacity="0.1" />
                    <path d="M16 20H24M24 20L20 16M24 20L20 24" stroke="#007BFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>
        
        <motion.div
          className="mt-16 flex flex-col items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <a href="#" className="bg-gradient text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300">
            Rejoindre la communauté
          </a>
          <p className="mt-4 text-sm text-gray-500">Déjà plus de 2000 utilisateurs dans votre région</p>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
