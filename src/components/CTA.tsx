import React from 'react';
import { motion } from 'framer-motion';

const CTA: React.FC = () => {
  return (
    <section id="cta" className="py-20 relative overflow-hidden">
      {/* Formes décoratives */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary opacity-5"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-secondary opacity-5"></div>
        <div className="absolute top-1/4 right-1/4 w-40 h-40 rounded-full bg-accent opacity-5"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="bg-gradient rounded-3xl shadow-xl overflow-hidden"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="md:flex">
              <div className="md:w-1/2 p-8 md:p-12">
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  <h2 className="text-3xl font-bold text-white mb-4">Prêt à rejoindre la communauté ?</h2>
                  <p className="text-white/80 mb-8">
                    Inscrivez-vous dès maintenant pour proposer vos services ou trouver de l'aide près de chez vous. Rejoignez des milliers de voisins qui s'entraident au quotidien.
                  </p>
                  <div className="space-y-4">
                    <motion.div 
                      className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4, duration: 0.5 }}
                    >
                      <input
                        type="email"
                        placeholder="Votre adresse email"
                        className="px-5 py-3 rounded-full bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-white/50 w-full"
                      />
                      <button className="px-6 py-3 bg-white text-primary font-semibold rounded-full shadow-md hover:shadow-lg transition-all duration-300 whitespace-nowrap">
                        S'inscrire
                      </button>
                    </motion.div>
                    <p className="text-sm text-white/70">
                      En vous inscrivant, vous acceptez nos conditions d'utilisation et notre politique de confidentialité.
                    </p>
                  </div>
                </motion.div>
              </div>
              
              <div className="hidden md:block md:w-1/2 relative">
                <motion.img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Voisins qui échangent des services"
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.7 }}
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-primary/30"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
