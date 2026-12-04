import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Mail, Linkedin, Github, Send, ShieldCheck } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { captureContactConsent, PRIVACYLEDGER_CONFIG } from '../lib/privacyledger';
import '../styles/contact.css';

const Contact = ({ isVisible }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!consentAccepted) {
      toast({
        title: 'Consent Required',
        description: 'Please accept the DPDPA consent notice before submitting.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const consentReceipt = await captureContactConsent({
        name: formData.name,
        email: formData.email,
      });

      // Optionally forward message to custom backend when deployed outside localhost.
      const baseUrl = process.env.REACT_APP_BACKEND_URL;
      const isLocalhost = !baseUrl || baseUrl.includes('localhost') || baseUrl.includes('127.0.0.1');
      if (!isLocalhost) {
        await fetch(`${baseUrl}/api/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        }).catch(() => {});
      }

      toast({
        title: 'Message & Consent Recorded',
        description: `Consent logged in PrivacyLedger (Ledger ID: ${consentReceipt.ledger_id.slice(0, 8)}...). Thank you for reaching out!`,
      });
      setFormData({ name: '', email: '', message: '' });
      setConsentAccepted(false);
    } catch (err) {
      toast({
        title: 'Submission Failed',
        description: err?.message || 'Could not record your consent/message.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      label: 'Email',
      value: 'kmnaveenkm85@gmail.com',
      link: 'mailto:kmnaveenkm85@gmail.com',
    },
    {
      icon: <Linkedin size={24} />,
      label: 'LinkedIn',
      value: 'naveenkm07',
      link: 'https://www.linkedin.com/in/naveenkm07/',
    },
    {
      icon: <Github size={24} />,
      label: 'GitHub',
      value: 'Naveenkm07',
      link: 'https://github.com/Naveenkm07',
    },
  ];

  return (
    <section id="contact" className={`contact ${isVisible ? 'visible' : ''}`}>
      <div className="contact-container">
        <div className="section-header">
          <h2 className="section-title">Get In Touch</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">
            Let's connect and discuss opportunities
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h3 className="contact-info-title">Contact Information</h3>
            <p className="contact-info-description">
              Feel free to reach out for internships, collaborations, or just to say hello!
            </p>

            <div className="contact-details">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.link}
                  target={info.label === 'Email' ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  className="contact-item"
                >
                  <div className="contact-icon">{info.icon}</div>
                  <div className="contact-text">
                    <span className="contact-label">{info.label}</span>
                    <span className="contact-value">{info.value}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <Card className="contact-form-card">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Name
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Your message..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="form-textarea"
                />
              </div>

              <div className="consent-checkbox-group">
                <label className="consent-checkbox-label">
                  <input
                    type="checkbox"
                    checked={consentAccepted}
                    onChange={(e) => setConsentAccepted(e.target.checked)}
                    required
                    className="consent-checkbox-input"
                  />
                  <span>
                    I consent to Naveen Kumar K M processing my name and email to respond to my inquiry. Consent is captured in{' '}
                    <a
                      href={PRIVACYLEDGER_CONFIG.collectionPointFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="consent-inline-link"
                    >
                      PrivacyLedger
                    </a>
                    .
                  </span>
                </label>
                <div className="consent-rights-hint">
                  <ShieldCheck size={14} />
                  <span>
                    Manage or withdraw data anytime via the{' '}
                    <a
                      href={PRIVACYLEDGER_CONFIG.rightsPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="consent-inline-link"
                    >
                      Privacy Rights Portal
                    </a>
                    .
                  </span>
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting || !consentAccepted}
                className="submit-btn"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send size={18} />
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
