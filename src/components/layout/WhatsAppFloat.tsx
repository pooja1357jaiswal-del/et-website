import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import './Chrome.css';

export const WhatsAppFloat: React.FC = () => (
  <a
    className="cw-site-whatsapp-float"
    href={SITE_CONFIG.whatsappUrl}
    target="_blank"
    rel="noreferrer"
    aria-label="Chat with EMRALD TECHNOLOGIES on WhatsApp"
  >
    <MessageCircle size={28} aria-hidden="true" />
  </a>
);
