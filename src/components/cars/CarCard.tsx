import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Car } from '@/data/cars';
import { ArrowRight, CheckCircle, MapPin, Users, Gauge } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CarCardProps {
  car: Car;
  index?: number;
}

export const CarCard = ({ car, index = 0 }: CarCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group"
    >
      <Link to={`/vehicules/${car.id}`}>
        <div className="luxury-card-hover overflow-hidden">
          {/* Image Container */}
          <div className="relative h-48 sm:h-56 overflow-hidden bg-gradient-gold-subtle">
            <img
              src={car.image}
              alt={car.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Category Badge */}
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 text-xs font-medium bg-background/90 backdrop-blur-sm rounded-full text-foreground">
                {car.categoryLabel}
              </span>
            </div>
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>

          {/* Content */}
          <div className="p-5 sm:p-6">
            {/* Brand & Name */}
            <div className="mb-3">
              <p className="text-xs font-medium text-gold uppercase tracking-wider mb-1">
                {car.brand}
              </p>
              <h3 className="text-lg font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                {car.name}
              </h3>
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
              {car.description}
            </p>

            {/* Usage Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {car.usage.slice(0, 3).map((use, i) => (
                <span
                  key={i}
                  className="px-2 py-1 text-xs bg-accent text-accent-foreground rounded"
                >
                  {use}
                </span>
              ))}
            </div>

            {/* CTA */}
            <div className="flex items-center justify-between pt-4 border-t border-border">
              <span className="text-sm font-medium text-primary">
                Voir détails
              </span>
              <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export const CarCardCompact = ({ car, index = 0 }: CarCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      viewport={{ once: true }}
      className="group"
    >
      <Link to={`/vehicules/${car.id}`}>
        <div className="flex items-center gap-4 p-4 rounded-lg bg-card border border-border hover:border-gold/30 hover:shadow-soft transition-all duration-300">
          {/* Image */}
          <div className="w-20 h-20 rounded-lg overflow-hidden bg-accent flex-shrink-0">
            <img
              src={car.image}
              alt={car.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-gold uppercase tracking-wider">
              {car.brand}
            </p>
            <h4 className="font-display font-semibold text-foreground truncate">
              {car.name}
            </h4>
            <p className="text-xs text-muted-foreground">
              {car.categoryLabel}
            </p>
          </div>

          {/* Arrow */}
          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-gold group-hover:translate-x-1 transition-all duration-300" />
        </div>
      </Link>
    </motion.div>
  );
};
