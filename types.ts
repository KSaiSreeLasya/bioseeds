
export interface HealthConsultationResponse {
  summary: string;
  recommendations: string[];
  scientificContext: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: string;
}
