export const WHATSAPP_NUMBER = "5561992743428";

export const WHATSAPP_MESSAGES = {
  general:
    "Olá! Acessei o site da CNSOUSATEC e gostaria de solicitar um orçamento.",
  urgent:
    "Olá! Preciso de suporte técnico elétrico ou hidráulico. Gostaria de confirmar a disponibilidade para um chamado urgente.",
} as const;

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getLocalityWhatsAppUrl(locality: string, service = "manutenção") {
  return getWhatsAppUrl(
    `Olá! Acessei o site da CNSOUSATEC e preciso de ${service} em ${locality}. Gostaria de solicitar um orçamento.`,
  );
}

export function getUrgentWhatsAppUrl() {
  return getWhatsAppUrl(WHATSAPP_MESSAGES.urgent);
}

export function getGeneralWhatsAppUrl() {
  return getWhatsAppUrl(WHATSAPP_MESSAGES.general);
}

export type WhatsAppIconProps = {
  size?: number;
  title?: string;
};
