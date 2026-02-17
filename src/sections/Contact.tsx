import { useState } from 'react';
import { useScrollAnimation, useReducedMotion } from '@/hooks/useScrollAnimation';
import { useLanguage } from '@/i18n/LanguageContext';
import { Send, Mail, MapPin, Phone, Linkedin, Github, CheckCircle, AlertCircle } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Contact() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();
  const prefersReducedMotion = useReducedMotion();
  
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'juanluissierra0321@gmail.com',
      href: 'mailto:juanluissierra0321@gmail.com',
    },
    {
      icon: MapPin,
      label: t.contact.infoTitle,
      value: t.contact.availability,
      href: null,
    },
    {
      icon: Phone,
      label: t.contact.availability,
      value: 'Full-time / Freelance',
      href: null,
    },
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://linkedin.com',
      ariaLabel: t.a11y.connectLinkedIn,
    },
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com',
      ariaLabel: t.a11y.viewGitHub,
    },
  ];

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = t.contact.validation.nameRequired;
    } else if (formData.name.length < 2) {
      newErrors.name = t.contact.validation.nameMinLength;
    }
    
    if (!formData.email.trim()) {
      newErrors.email = t.contact.validation.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t.contact.validation.emailInvalid;
    }
    
    if (!formData.subject.trim()) {
      newErrors.subject = t.contact.validation.subjectRequired;
    }
    
    if (!formData.message.trim()) {
      newErrors.message = t.contact.validation.messageRequired;
    } else if (formData.message.length < 10) {
      newErrors.message = t.contact.validation.messageMinLength;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mailtoLink = `mailto:juanluissierra0321@gmail.com?subject=${encodeURIComponent(
        formData.subject
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;
      
      window.location.href = mailtoLink;
      
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contacto"
      ref={ref}
      className="section relative overflow-hidden"
      aria-labelledby="contact-title"
    >
      {/* Background */}
      <div 
        className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-green-500/5 to-transparent pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="section-container relative z-10">
        {/* Header */}
        <div 
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            isVisible && !prefersReducedMotion
              ? 'opacity-100 translate-y-0'
              : isVisible
              ? 'opacity-100'
              : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-4">
            {t.contact.badge}
          </span>
          <h2 
            id="contact-title"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6"
          >
            {t.contact.title}{' '}
            <span className="text-gradient">{t.contact.gradientText}</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            {t.contact.description}
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div 
            className={`lg:col-span-2 space-y-8 transition-all duration-700 delay-100 ${
              isVisible && !prefersReducedMotion
                ? 'opacity-100 translate-x-0'
                : isVisible
                ? 'opacity-100'
                : 'opacity-0 -translate-x-8'
            }`}
          >
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-6">
                {t.contact.infoTitle}
              </h3>
              
              <div className="space-y-4">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-secondary/50 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{label}</p>
                      {href ? (
                        <a 
                          href={href}
                          className="text-foreground hover:text-primary transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-foreground">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">
                {t.contact.followMe}
              </h4>
              <div className="flex gap-3">
                {socialLinks.map(({ icon: Icon, label, href, ariaLabel }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon"
                    aria-label={ariaLabel}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Availability Badge */}
            <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
                <div>
                  <p className="font-medium text-green-400">{t.contact.availability}</p>
                  <p className="text-sm text-muted-foreground">
                    {t.contact.responseTime}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div 
            className={`lg:col-span-3 transition-all duration-700 delay-200 ${
              isVisible && !prefersReducedMotion
                ? 'opacity-100 translate-x-0'
                : isVisible
                ? 'opacity-100'
                : 'opacity-0 translate-x-8'
            }`}
          >
            <form 
              onSubmit={handleSubmit}
              className="card-glass p-6 sm:p-8"
              aria-label="Contact form"
            >
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    {t.contact.form.name} <span className="text-red-400" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`input-field ${errors.name ? 'border-red-400 focus:border-red-400' : ''}`}
                    placeholder={t.contact.form.namePlaceholder}
                    aria-required="true"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1 text-sm text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    {t.contact.form.email} <span className="text-red-400" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`input-field ${errors.email ? 'border-red-400 focus:border-red-400' : ''}`}
                    placeholder={t.contact.form.emailPlaceholder}
                    aria-required="true"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1 text-sm text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" aria-hidden="true" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="mb-6">
                <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                  {t.contact.form.subject} <span className="text-red-400" aria-hidden="true">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`input-field ${errors.subject ? 'border-red-400 focus:border-red-400' : ''}`}
                  placeholder={t.contact.form.subjectPlaceholder}
                  aria-required="true"
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                />
                {errors.subject && (
                  <p id="subject-error" className="mt-1 text-sm text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" aria-hidden="true" />
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  {t.contact.form.message} <span className="text-red-400" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className={`input-field resize-none ${errors.message ? 'border-red-400 focus:border-red-400' : ''}`}
                  placeholder={t.contact.form.messagePlaceholder}
                  aria-required="true"
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1 text-sm text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" aria-hidden="true" />
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" aria-hidden="true" />
                    {t.contact.form.sending}
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" aria-hidden="true" />
                    {t.contact.form.send}
                  </>
                )}
              </button>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div 
                  className="mt-4 p-4 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center gap-3"
                  role="alert"
                >
                  <CheckCircle className="w-5 h-5 text-green-400" aria-hidden="true" />
                  <p className="text-green-400">{t.contact.form.success}</p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div 
                  className="mt-4 p-4 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center gap-3"
                  role="alert"
                >
                  <AlertCircle className="w-5 h-5 text-red-400" aria-hidden="true" />
                  <p className="text-red-400">{t.contact.form.error}</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
