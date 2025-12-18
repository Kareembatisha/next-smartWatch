export interface Feature {
  icon: string;
  title: string;
  description: string;
  value: string;
  unit: string;
  color: string;
  gradient: string;
}

export const features: Feature[] = [
  {
    icon: "⚡",
    title: "Advanced Power Management",
    description: "Intelligent battery optimization with 7-day endurance",
    value: "168",
    unit: "hours",
    color: "#3b82f6",
    gradient: "linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)",
  },
  {
    icon: "🎯",
    title: "Precision Biometrics",
    description: "Medical-grade sensors with 99.9% heart rate accuracy",
    value: "99.9",
    unit: "% accuracy",
    color: "#10b981",
    gradient: "linear-gradient(135deg, #10b981 0%, #047857 100%)",
  },
  {
    icon: "🌊",
    title: "Ocean-Ready Depth",
    description:
      "Professional-grade 100m water resistance with real-time pressure monitoring",
    value: "100",
    unit: "meters",
    color: "#0ea5e9",
    gradient: "linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)",
  },
  {
    icon: "📊",
    title: "AI-Powered Analytics",
    description: "Real-time insights with predictive performance optimization",
    value: "24/7",
    unit: "monitoring",
    color: "#8b5cf6",
    gradient: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
  },
];
