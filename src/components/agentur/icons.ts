import {
  BedDouble, Briefcase, Building2, Bus, CalendarCheck, Calculator, Car, Code, FileCheck2, Hammer, HeartPulse, MonitorSmartphone,
  MousePointerClick, Palette, Printer, Scale, Search, ShoppingBag, Smile, Sparkles, Stamp, Stethoscope, Store, ThumbsUp,
  TrendingUp, Truck, UtensilsCrossed, Wrench, type LucideIcon,
} from 'lucide-react';

const SERVICES: Record<string, LucideIcon> = {
  branding: Palette,
  'social-media': ThumbsUp,
  'google-ads': MousePointerClick,
  webdesign: MonitorSmartphone,
  seo: Search,
  'print-werbemittel': Printer,
  fahrzeugbeschriftung: Truck,
  webentwicklung: Code,
  'online-marketing': TrendingUp,
  'e-commerce': ShoppingBag,
  'buchungssysteme-crm': CalendarCheck,
  'wartung-hosting': Wrench,
};

const INDUSTRIES: Record<string, LucideIcon> = {
  fahrschulen: Car,
  anwaelte: Scale,
  rechtsanwaelte: Scale,
  kanzleien: Briefcase,
  steuerberater: Calculator,
  notare: Stamp,
  wirtschaftspruefer: FileCheck2,
  aerzte: Stethoscope,
  zahnaerzte: Smile,
  physiotherapie: HeartPulse,
  immobilien: Building2,
  handwerk: Hammer,
  autowerkstaetten: Wrench,
  gastronomie: UtensilsCrossed,
  hotels: BedDouble,
  busunternehmen: Bus,
  onlineshops: Store,
};

export const serviceIcon = (slug: string): LucideIcon => SERVICES[slug] ?? Sparkles;
export const industryIcon = (slug: string): LucideIcon => INDUSTRIES[slug] ?? Sparkles;
