import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { SectionHeader } from '@/components/ui/SectionComponents';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Message envoyé !',
      description: 'Nous vous répondrons dans les plus brefs délais.',
    });
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <Layout>
      <section className="pt-32 pb-16 bg-gradient-hero">
        <div className="container-luxury">
          <SectionHeader
            badge="Contact"
            title="Contactez-Nous"
            subtitle="Notre équipe est à votre disposition pour répondre à toutes vos questions"
          />
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-luxury">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-2xl font-display font-bold mb-6">Nos Coordonnées</h2>
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4 p-4 bg-accent rounded-lg">
                  <Phone className="w-6 h-6 text-gold mt-1" />
                  <div>
                    <p className="font-semibold mb-1">Téléphone / WhatsApp</p>
                    <a href="tel:+212661299420" className="text-muted-foreground hover:text-gold">+212 661-299420</a>
                    <br />
                    <a href="tel:+212662021536" className="text-muted-foreground hover:text-gold">+212 662-021536</a>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-accent rounded-lg">
                  <Mail className="w-6 h-6 text-gold mt-1" />
                  <div>
                    <p className="font-semibold mb-1">Email</p>
                    <a href="mailto:contact@autoconfiance.ma" className="text-muted-foreground hover:text-gold">contact@autoconfiance.ma</a>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-accent rounded-lg">
                  <Clock className="w-6 h-6 text-gold mt-1" />
                  <div>
                    <p className="font-semibold mb-1">Horaires</p>
                    <p className="text-muted-foreground">Lun - Sam: 9h00 - 19h00</p>
                  </div>
                </div>
              </div>
              <a href="https://wa.me/212661299420" target="_blank" rel="noopener noreferrer">
                <Button variant="gold" size="lg" className="w-full">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Contacter via WhatsApp
                </Button>
              </a>
            </motion.div>

            {/* Contact Form */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <form onSubmit={handleSubmit} className="luxury-card p-6 md:p-8 space-y-6">
                <h3 className="text-xl font-display font-semibold">Envoyez-nous un message</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input placeholder="Votre nom *" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                  <Input type="email" placeholder="Votre email *" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                </div>
                <Input type="tel" placeholder="Votre téléphone" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                <Input placeholder="Sujet *" value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} required />
                <Textarea placeholder="Votre message *" rows={5} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} required />
                <Button type="submit" variant="gold" size="lg" className="w-full">
                  <Send className="w-5 h-5 mr-2" />
                  Envoyer le message
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
