import {
  Building2,
  Home,
  PackageOpen,
  Warehouse,
  type LucideIcon,
} from "lucide-react";

export const CONTACT = {
  phone: { name: "Movara Movers", role: "Call & WhatsApp", display: "+971 56 565 9475", tel: "+971565659475", wa: "971565659475" },
  email: "contact@movaramovers.com",
  website: "www.movaramovers.com",
  location: "Dubai, UAE",
} as const;

export const WHATSAPP_GREETING = "Hello, I would like to get a moving quote.";

export const waLink = (number: string, message: string = WHATSAPP_GREETING) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

export type Service = { id: string; title: string; description: string; icon: LucideIcon };

export const SERVICES: Service[] = [
  { id: "home-shifting", title: "Home & Villa Shifting", description: "Villa, apartment and studio moves handled end to end by trained crews.", icon: Home },
  { id: "office-shifting", title: "Office Shifting", description: "Planned office relocations with minimal downtime for your business.", icon: Building2 },
  { id: "packing-unpacking", title: "Packing & Unpacking", description: "Quality materials and careful wrapping for every fragile item.", icon: PackageOpen },
  { id: "storage", title: "Storage Solutions", description: "Short and long-term storage in clean, secure facilities.", icon: Warehouse },
];

export const EMIRATES = [
  "Dubai",
  "Sharjah",
  "Abu Dhabi",
  "Ajman",
  "Ras Al Khaimah",
  "Fujairah",
  "Umm Al Quwain",
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Coverage Areas", href: "#coverage" },
  { label: "Contact", href: "#quote" },
];

/**
 * Web3Forms delivers quote submissions to contact@movaramovers.com.
 * Get a free access key at https://web3forms.com (sign up with contact@movaramovers.com)
 * and paste it below. Until the key is added, the form falls back to a pre-filled
 * mailto: link so no enquiry is ever lost.
 */
export const WEB3FORMS_ACCESS_KEY = "38c3e49a-c749-4e49-958f-dee86540ebd0";
