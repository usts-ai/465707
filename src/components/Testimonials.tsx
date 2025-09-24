import React from 'react';
import { motion } from 'framer-motion';
import { testimonials } from '../data/services';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-16 bg-light">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ce que disent nos utilisateurs</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez les expériences positives vécues par les membres de notre communauté et rejoignez-les dès aujourd'hui.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="bg-white rounded-2xl shadow-lg p-6 relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <div className="absolute -top-5 left-6">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14.0002 21.9997C15.1045 21.9997 16.0002 21.104 16.0002 19.9997C16.0002 18.8954 15.1045 17.9997 14.0002 17.9997C12.8958 17.9997 12.0002 18.8954 12.0002 19.9997C12.0002 21.104 12.8958 21.9997 14.0002 21.9997Z" fill="#007BFF"/>
                  <path d="M22.0002 21.9997C23.1045 21.9997 24.0002 21.104 24.0002 19.9997C24.0002 18.8954 23.1045 17.9997 22.0002 17.9997C20.8958 17.9997 20.0002 18.8954 20.0002 19.9997C20.0002 21.104 20.8958 21.9997 22.0002 21.9997Z" fill="#007BFF"/>
                  <path fillRule="evenodd" clipRule="evenodd" d="M18.0002 28C22.4185 28 26.0002 24.4183 26.0002 20C26.0002 15.5817 22.4185 12 18.0002 12C13.5818 12 10.0002 15.5817 10.0002 20C10.0002 21.9122 10.7227 23.6701 11.9097 25.0186L11.5574 28.5754C11.4869 29.1024 12.0547 29.4858 12.5326 29.2229L15.9309 27.3257C16.5868 27.7696 17.3208 28.1145 18.0002 28Z" fill="#007BFF" fillOpacity="0.2"/>
                </svg>
              </div>

              <div className="pt-6">
                <p className="text-gray-600 italic mb-6">"{testimonial.text}"</p>
                
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-3">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.author}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold">{testimonial.author}</h4>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
