
export type SiteConfiguration = {
  brandName: string;
  location: string;
  city: string;
  region: string;
  country: string;
  countryCode: string;
  phone: string;
  whatsapp: string;
  instagram: string;
  facebook: string;
  baseUrl: string;
};

export const configurations: SiteConfiguration = {
  brandName: "Assad Aesthetics",
  location: "B3 111, behind Federal Science College Boys Campus, Block 4 Phase B Wapda Town, Gujranwala, 52250, Pakistan",
  city: "Gujranwala",
  region: "Punjab",
  country: "Pakistan",
  countryCode: "PK",
  phone: "+92 320 6939134",
  whatsapp: "+92 320 6939134",
  instagram: "",
  facebook: "",
  baseUrl: "https://assad-aesthetics-grw.vercel.app",
};

const digitsOnly = (value: string) => value.replace(/\D/g, "");
const phoneNumber = configurations.phone.trim();
const baseUrl = configurations.baseUrl.replace(/\/+$/, "");

export const siteIdentity = {
  ...configurations,
  baseUrl,
  fullLocation: [configurations.location, configurations.city]
    .filter(Boolean)
    .join(", "),
  phoneHref: `tel:${phoneNumber.startsWith("+") ? "+" : ""}${digitsOnly(phoneNumber)}`,
  whatsappHref: `https://wa.me/${digitsOnly(configurations.whatsapp)}`,
  googleReviewsHref: `https://www.google.com/search?q=${encodeURIComponent(
    `${configurations.brandName} ${configurations.city} reviews`,
  )}`,
};
