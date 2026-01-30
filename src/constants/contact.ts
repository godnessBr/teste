import { Instagram, Facebook, MessageCircle } from "lucide-react";

export const CONTACT_INFO = {
  WHATSAPP_NUMBER: "5500000000000", // TODO: Update with real number
  EMAIL_ADDRESS: "contato@janainazago.com.br",
  ADDRESS: "Sua Cidade, Estado",
};

export const SOCIAL_LINKS = [
  { 
    icon: Instagram, 
    href: "https://instagram.com/janainazago.festas", 
    label: "Instagram" 
  },
  { 
    icon: Facebook, 
    href: "https://facebook.com/janainazago.festas", 
    label: "Facebook" 
  },
  { 
    icon: MessageCircle, 
    href: `https://wa.me/${CONTACT_INFO.WHATSAPP_NUMBER}`, 
    label: "WhatsApp" 
  },
];

export const WHATSAPP_MESSAGES = {
  DEFAULT: "Olá! Gostaria de solicitar um orçamento para decoração de festa.",
};

export const getWhatsAppLink = (message: string = WHATSAPP_MESSAGES.DEFAULT) => {
  return `https://wa.me/${CONTACT_INFO.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};
