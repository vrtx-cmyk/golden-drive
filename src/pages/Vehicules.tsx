import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { SectionHeader } from '@/components/ui/SectionComponents';
import { CarCard } from '@/components/cars/CarCard';
import { cars, categories, getCarsByCategory } from '@/data/cars';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Filter, Grid, List, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const Vehicules = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  const selectedCategory = searchParams.get('category') || 'all';

  const filteredCars = useMemo(() => {
    let result = selectedCategory === 'all' ? cars : getCarsByCategory(selectedCategory);
    
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (car) =>
          car.name.toLowerCase().includes(term) ||
          car.brand.toLowerCase().includes(term) ||
          car.description.toLowerCase().includes(term)
      );
    }
    
    return result;
  }, [selectedCategory, searchTerm]);

  const handleCategoryChange = (categoryId: string) => {
    if (categoryId === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', categoryId);
    }
    setSearchParams(searchParams);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-hero">
        <div className="container-luxury">
          <SectionHeader
            badge="Notre Collection"
            title="Nos Véhicules"
            subtitle="Découvrez notre sélection de véhicules de qualité, soigneusement inspectés et certifiés"
          />
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-background border-b border-border sticky top-16 z-40 backdrop-blur-md bg-background/95">
        <div className="container-luxury">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full lg:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Rechercher un véhicule..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                </button>
              )}
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-2">
              <button
                onClick={() => handleCategoryChange('all')}
                className={cn(
                  'px-4 py-2 text-sm font-medium rounded-full transition-all duration-300',
                  selectedCategory === 'all'
                    ? 'bg-gold text-primary-foreground shadow-gold'
                    : 'bg-secondary text-secondary-foreground hover:bg-accent'
                )}
              >
                Tous
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.id)}
                  className={cn(
                    'px-4 py-2 text-sm font-medium rounded-full transition-all duration-300',
                    selectedCategory === category.id
                      ? 'bg-gold text-primary-foreground shadow-gold'
                      : 'bg-secondary text-secondary-foreground hover:bg-accent'
                  )}
                >
                  <span className="mr-1">{category.icon}</span>
                  {category.label}
                </button>
              ))}
            </div>

            {/* View Toggle */}
            <div className="hidden lg:flex items-center gap-2 bg-secondary rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={cn(
                  'p-2 rounded transition-colors',
                  viewMode === 'grid' ? 'bg-background shadow-sm' : 'hover:bg-accent'
                )}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={cn(
                  'p-2 rounded transition-colors',
                  viewMode === 'list' ? 'bg-background shadow-sm' : 'hover:bg-accent'
                )}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="section-padding bg-background">
        <div className="container-luxury">
          {/* Results Count */}
          <div className="mb-8">
            <p className="text-muted-foreground">
              <span className="text-foreground font-semibold">{filteredCars.length}</span> véhicule{filteredCars.length > 1 ? 's' : ''} trouvé{filteredCars.length > 1 ? 's' : ''}
            </p>
          </div>

          {/* Cars Grid */}
          {filteredCars.length > 0 ? (
            <div className={cn(
              'grid gap-6',
              viewMode === 'grid' 
                ? 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                : 'grid-cols-1 max-w-3xl'
            )}>
              {filteredCars.map((car, index) => (
                <CarCard key={car.id} car={car} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-accent flex items-center justify-center">
                <Search className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                Aucun véhicule trouvé
              </h3>
              <p className="text-muted-foreground mb-6">
                Essayez de modifier vos critères de recherche
              </p>
              <Button onClick={() => { setSearchTerm(''); handleCategoryChange('all'); }}>
                Réinitialiser les filtres
              </Button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Vehicules;
