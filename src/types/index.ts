export interface Testimonial {
  text: string;
  name: string;
  avatar: string;
}

export interface PortfolioClient {
  name: string;
  meta: string;
  description: string;
  gradient: string;
  imageSrc: string;
  videoSrc?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ImplementationStep {
  number: string;
  title: string;
  description: string;
  timeInvestment: string;
}

export interface ComparisonItem {
  platform: string;
  competitorTitle: string;
  competitorText: string;
  glomaTitle: string;
  glomaText: string;
}

export interface ReaderPoint {
  icon: string;
  text: string;
}

export interface ChartAnnotation {
  color: 'blue' | 'cyan' | 'teal';
  text: string;
}

export interface WorkStep {
  icon: string;
  title: string;
  description: string;
}
