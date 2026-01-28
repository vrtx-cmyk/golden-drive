import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { SectionHeader, FeatureCard, StatCard, TestimonialCard } from '@/components/ui/SectionComponents';
import { CarCard } from '@/components/cars/CarCard';
import { getFeaturedCars, categories } from '@/data/cars';
import { 
  Shield, 
  Award, 
  Users, 
  ThumbsUp, 
  Car, 
  Wrench, 
  FileCheck, 
  CreditCard,
  ArrowRight,
  CheckCircle,
  Phone
} from 'lucide-react';
import heroShowroom from '@/assets/hero-showroom.jpg';
import teamPhoto from '@/assets/team-photo.jpg';

const Index = () => {
  const featuredCars = getFeaturedCars();

  const features = [
    {
      icon: <Shield className="w-7 h-7" />,
      title: 'Confiance Garantie',
      description: 'Chaque véhicule est rigoureusement inspecté et certifié pour votre tranquillité d\'esprit.',
    },
    {
      icon: <Award className="w-7 h-7" />,
      title: 'Qualité Premium',
      description: 'Sélection minutieuse des meilleures voitures du marché avec historique complet.',
    },
    {
      icon: <Users className="w-7 h-7" />,
      title: 'Service Personnalisé',
      description: 'Une équipe dédiée pour vous accompagner dans chaque étape de votre achat.',
    },
    {
      icon: <ThumbsUp className="w-7 h-7" />,
      title: 'Satisfaction Client',
      description: 'Plus de 1000 clients satisfaits nous font confiance pour leur véhicule.',
    },
  ];

  const services = [
    {
      icon: <CreditCard className="w-6 h-6" />,
      title: 'Financement Flexible',
      description: 'Solutions de paiement adaptées à votre budget.',
    },
    {
      icon: <FileCheck className="w-6 h-6" />,
      title: 'Véhicules Certifiés',
      description: 'Inspection en 150 points pour chaque véhicule.',
    },
    {
      icon: <Wrench className="w-6 h-6" />,
      title: 'Service Après-Vente',
      description: 'Maintenance et réparations par nos experts.',
    },
    {
      icon: <Car className="w-6 h-6" />,
      title: 'Reprise Véhicule',
      description: 'Estimation gratuite et reprise immédiate.',
    },
  ];

  const testimonials = [
    {
      quote: 'Un service exceptionnel ! J\'ai trouvé la voiture parfaite pour ma famille. L\'équipe a été très professionnelle et transparente tout au long du processus.',
      author: 'Mohamed Alami',
      role: 'Client depuis 2023',
    },
    {
      quote: 'AUTOCONFIANCE a dépassé toutes mes attentes. Le véhicule était exactement comme décrit et le financement a été simple et rapide.',
      author: 'Fatima Benali',
      role: 'Cliente satisfaite',
    },
    {
      quote: 'Je recommande vivement ! Le service après-vente est excellent et l\'équipe est toujours disponible pour répondre à mes questions.',
      author: 'Youssef Kadiri',
      role: 'Client fidèle',
    },
  ];

  const stats = [
    { value: '1000+', label: 'Clients Satisfaits' },
    { value: '500+', label: 'Véhicules Vendus' },
    { value: '15+', label: 'Années d\'Expérience' },
    { value: '98%', label: 'Taux de Satisfaction' },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroShowroom}
            alt="Showroom AUTOCONFIANCE"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-transparent" />
        </div>

        {/* Content */}
        <div className="container-luxury relative z-10">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-wider bg-gold/20 text-gold-light rounded-full mb-6">
                Excellence Automobile
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-ivory mb-6 leading-tight">
                Votre Partenaire de{' '}
                <span className="text-gradient-gold">Confiance</span>
                {' '}Automobile
              </h1>
              <p className="text-lg md:text-xl text-ivory/80 mb-8 leading-relaxed">
                Découvrez notre sélection de véhicules de qualité, soigneusement inspectés 
                et certifiés pour vous garantir une expérience d'achat en toute sérénité.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/vehicules">
                  <Button variant="gold" size="lg" className="w-full sm:w-auto">
                    Découvrir nos véhicules
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="goldOutline" size="lg" className="w-full sm:w-auto text-ivory border-ivory/50 hover:bg-ivory/10">
                    Nous contacter
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 border-t border-ivory/20"
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-display font-bold text-gold-light">
                    {stat.value}
                  </div>
                  <div className="text-xs text-ivory/60 uppercase tracking-wider mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 border-2 border-ivory/30 rounded-full flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-gold rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="section-padding bg-background">
        <div className="container-luxury">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative z-10 rounded-lg overflow-hidden shadow-elevated">
                <img
                  src={teamPhoto}
                  alt="Équipe AUTOCONFIANCE"
                  className="w-full h-auto"
                />
              </div>
              {/* Decorative Element */}
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-gold-subtle rounded-lg -z-10" />
              <div className="absolute -top-6 -left-6 w-32 h-32 border-2 border-gold/30 rounded-lg -z-10" />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-wider bg-accent text-gold rounded-full mb-4">
                À Propos
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                AUTOCONFIANCE, Votre Destination Automobile de Confiance
              </h2>
              <div className="gold-divider mb-6" />
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Depuis plus de 15 ans, AUTOCONFIANCE s'est imposé comme le leader de la vente 
                de véhicules de qualité au Maroc. Notre mission est simple : vous offrir une 
                expérience d'achat transparente et sereine.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Chaque véhicule de notre parc est soigneusement sélectionné et inspecté par 
                nos experts pour garantir sa qualité et sa fiabilité. Nous croyons que l'achat 
                d'une voiture doit être un moment de joie, pas de stress.
              </p>

              {/* Highlights */}
              <div className="space-y-4 mb-8">
                {[
                  'Véhicules inspectés en 150 points',
                  'Historique complet et transparent',
                  'Garantie satisfaction ou remboursement',
                  'Service après-vente dédié',
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-gold flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <Link to="/a-propos">
                <Button variant="gold">
                  En savoir plus
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-secondary">
        <div className="container-luxury">
          <SectionHeader
            badge="Nos Engagements"
            title="Pourquoi Choisir AUTOCONFIANCE ?"
            subtitle="Des valeurs fortes qui font de nous votre partenaire de confiance"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="section-padding bg-background">
        <div className="container-luxury">
          <SectionHeader
            badge="Notre Sélection"
            title="Véhicules en Vedette"
            subtitle="Découvrez notre sélection de véhicules de qualité, prêts à vous accompagner"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {featuredCars.map((car, index) => (
              <CarCard key={car.id} car={car} index={index} />
            ))}
          </div>

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/vehicules?category=${category.id}`}
                className="px-6 py-3 bg-card border border-border rounded-full hover:border-gold/50 hover:shadow-soft transition-all duration-300 text-sm font-medium"
              >
                <span className="mr-2">{category.icon}</span>
                {category.label}
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link to="/vehicules">
              <Button variant="gold" size="lg">
                Voir tous les véhicules
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding bg-charcoal text-ivory">
        <div className="container-luxury">
          <SectionHeader
            badge="Nos Services"
            title="Un Accompagnement Complet"
            subtitle="De la recherche au service après-vente, nous sommes à vos côtés"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-lg bg-ivory/5 border border-ivory/10 hover:border-gold/30 transition-all duration-300 text-center group"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center text-gold-light group-hover:bg-gold group-hover:text-charcoal transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-lg font-display font-semibold text-ivory mb-2">
                  {service.title}
                </h3>
                <p className="text-ivory/60 text-sm">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/services">
              <Button variant="goldOutline" size="lg" className="border-gold-light text-gold-light hover:bg-gold-light/10">
                Découvrir nos services
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-background">
        <div className="container-luxury">
          <SectionHeader
            badge="Témoignages"
            title="Ce Que Disent Nos Clients"
            subtitle="La satisfaction de nos clients est notre plus grande fierté"
          />

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                quote={testimonial.quote}
                author={testimonial.author}
                role={testimonial.role}
                index={index}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/temoignages">
              <Button variant="outline">
                Voir tous les témoignages
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-gold-subtle">
        <div className="container-luxury">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                Prêt à Trouver Votre Véhicule Idéal ?
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Contactez-nous dès maintenant pour découvrir notre sélection ou prendre 
                rendez-vous pour un essai. Notre équipe est à votre écoute.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/rendez-vous">
                  <Button variant="gold" size="lg">
                    Prendre Rendez-vous
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <a href="https://wa.me/212661299420" target="_blank" rel="noopener noreferrer">
                  <Button variant="goldOutline" size="lg">
                    <Phone className="w-5 h-5 mr-2" />
                    WhatsApp
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
