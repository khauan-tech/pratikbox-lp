// Tracking utilities for GA4 and Meta Pixel.
// Substitua os IDs abaixo pelos seus reais quando tiver:
//  - GA4_MEASUREMENT_ID: formato "G-XXXXXXXXXX" (Google Analytics 4)
//  - META_PIXEL_ID:      formato numérico "123456789012345" (Meta / Facebook Pixel)
// Deixe como "" (string vazia) para desativar o carregamento do provedor.

export const GA4_MEASUREMENT_ID = "G-XXXXXXXXXX";
export const META_PIXEL_ID = "000000000000000";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Dispara um evento de clique em CTA de WhatsApp, marcando qual seção
 * da landing page originou o lead. Usa GA4 (evento `whatsapp_click` +
 * `generate_lead`) e Meta Pixel (`Lead` + `Contact`).
 */
export function trackWhatsAppClick(section: string, label?: string) {
  if (typeof window === "undefined") return;

  // Google Analytics 4
  if (typeof window.gtag === "function") {
    window.gtag("event", "whatsapp_click", {
      section,
      cta_label: label ?? section,
    });
    // Conversão padrão do GA4 para leads
    window.gtag("event", "generate_lead", {
      method: "whatsapp",
      section,
      cta_label: label ?? section,
      value: 1,
      currency: "BRL",
    });
  }

  // Meta Pixel
  if (typeof window.fbq === "function") {
    window.fbq("track", "Lead", {
      content_name: section,
      content_category: label ?? section,
    });
    window.fbq("trackCustom", "WhatsAppClick", {
      section,
      cta_label: label ?? section,
    });
  }

  // Log local útil para debug rápido no console do navegador
  if (typeof console !== "undefined") {
    console.info("[tracking] whatsapp_click", { section, label });
  }
}
