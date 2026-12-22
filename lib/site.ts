export const site = {
  name: "Beatriz Serra",
  profession: "Nutricionista",
  title: "Beatriz Serra | Nutricionista em Fortaleza e online",
  // Número confirmado no destino do link da bio do Instagram
  // (@biaserranutri): bit.ly/beatrizserranutri leva à página dela, cujo
  // botão de WhatsApp aponta para este número.
  phone: "5585996587963",
  displayPhone: "+55 85 99658-7963",
  contactUrl: "https://api.whatsapp.com/send?phone=5585996587963",
  instagram: "https://www.instagram.com/biaserranutri/",
  instagramHandle: "@biaserranutri",
  description:
    "Beatriz Serra, nutricionista em Fortaleza (CE) e online. Especialista em mudar hábitos de forma prática e sem sofrimento, com acompanhamento nutricional pensado para a sua rotina.",
};

const messages = {
  presencial:
    "Olá, Beatriz! Gostaria de mais informações sobre o acompanhamento nutricional presencial em Fortaleza.",
  online:
    "Olá, Beatriz! Gostaria de mais informações sobre o acompanhamento nutricional online.",
  geral:
    "Olá, Beatriz! Gostaria de mais informações sobre o acompanhamento nutricional.",
};

export function bookingLink(kind: "presencial" | "online" | "geral" = "geral") {
  return `${site.contactUrl}&text=${encodeURIComponent(messages[kind])}`;
}
