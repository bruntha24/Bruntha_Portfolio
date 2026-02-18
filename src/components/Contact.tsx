'use client';

import { motion, useInView } from 'framer-motion';
import { Mail, MapPin, Phone, Github, Linkedin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import React, { useRef, useState } from 'react';

const Contact = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '5056f6fe-c8df-41da-a2ba-1404ef7db393',
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        toast.success('✅ Message sent successfully! I will get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
      } else {
        toast.error('❌ Failed to send message. Please try again later.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error('⚠️ Something went wrong. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'mbruntha43@gmail.com',
      link: 'mailto:mbruntha43@gmail.com',
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '9789251090',
      link: 'tel:+91-9789251090',
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Tiruchendur, Thoothukudi, Tamil Nadu',
      link: '#',
    },
  ];

  const socialLinks = [
    { icon: Github, href: 'https://github.com/bruntha24', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/m-bruntha-5a3a57308', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:mbruntha43@gmail.com', label: 'Email' },
  ];

  return (
    <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="container mx-auto max-w-6xl">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 px-2 sm:px-4"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 break-words">
            Get In <span className="text-primary glow-text">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto glow rounded-full" />
          <p className="text-muted-foreground mt-6 text-lg max-w-full sm:max-w-2xl mx-auto break-words">
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </motion.div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <motion.a
                key={info.title}
                href={info.link}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -3, scale: 1.02 }}
                className="bg-card rounded-xl p-5 sm:p-6 border border-border hover:border-primary/50 transition-all duration-300 text-center group hover:glow break-words"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-primary/10 rounded-full mb-3 sm:mb-4 group-hover:bg-primary/20 transition-colors flex-shrink-0">
                  <Icon className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-1 sm:mb-2 break-words">{info.title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground break-words">{info.value}</p>
              </motion.a>
            );
          })}
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-card rounded-2xl p-6 sm:p-10 border border-border relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
          <div className="relative z-10">
            <h3 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center break-words">Send Me a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <Input
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-background border-border focus:border-primary transition-all duration-300 break-words"
                />
                <Input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-background border-border focus:border-primary transition-all duration-300 break-words"
                />
              </div>
              <Textarea
                placeholder="Your Message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows={5}
                className="bg-background border-border focus:border-primary transition-all duration-300 resize-none break-words"
              />
              <div className="text-center">
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSending}
                  className="bg-primary hover:bg-primary/90 glow px-10 sm:px-12 group"
                >
                  {isSending ? (
                    <span className="animate-pulse">Sending...</span>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      Send Message
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-10 sm:mt-12 text-center"
        >
          <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base break-words">
            Connect with me on social media
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                  transition={{ duration: 0.3, delay: 0.9 + index * 0.1 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className="p-4 sm:p-5 rounded-full bg-black border-2 border-transparent hover:border-blue-500 transition-all duration-500 flex-shrink-0 group hover:shadow-[0_0_20px_4px_rgba(59,130,246,0.7)]"
                  aria-label={social.label}
                >
                  {/* Default red icon -> hover blue */}
                  <Icon className="h-6 w-6 sm:h-7 sm:w-7 text-red-500 group-hover:text-blue-400 transition-colors duration-500" />
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
