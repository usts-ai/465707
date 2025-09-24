import React from 'react';
import { motion } from 'framer-motion';
import { categories } from '../data/services';

const Categories: React.FC = () => {
  return (
    <section id="categories" className="py-16 bg-light">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Explorez par catégories</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Découvrez tous les services disponibles dans votre quartier, classés par catégories pour faciliter votre recherche.</p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-4 text-center cursor-pointer group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ 
                scale: 1.05,
                backgroundColor: '#007BFF',
                color: '#FFFFFF'
              }}
            >
              <div className="flex flex-col items-center justify-center h-full">
                <span className="text-3xl sm:text-4xl mb-3 group-hover:animate-bounce">{category.icon}</span>
                <h3 className="font-medium text-sm sm:text-base">{category.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
