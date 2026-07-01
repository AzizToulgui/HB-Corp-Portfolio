export interface Country {
  name: string;
  code: string;
  lat: number;
  lon: number;
}
export interface Service {
  n: string;
  title: string;
  desc: string;
}
export interface Project {
  name: string;
  client: string;
  year: string;
  stack: string[];
  accent: string;
}

export const COUNTRIES: Country[] = [
  { name: "United States", code: "USA", lat: 38.9, lon: -77.0 },
  { name: "United Kingdom", code: "UK", lat: 51.5, lon: -0.1 },
  { name: "Germany", code: "DE", lat: 52.5, lon: 13.4 },
  { name: "France", code: "FR", lat: 48.9, lon: 2.4 },
  { name: "Japan", code: "JP", lat: 35.7, lon: 139.7 },
  { name: "Australia", code: "AU", lat: -33.9, lon: 151.2 },
  { name: "Brazil", code: "BR", lat: -23.5, lon: -46.6 },
  { name: "UAE", code: "UAE", lat: 25.2, lon: 55.3 },
  { name: "Canada", code: "CA", lat: 45.4, lon: -75.7 },
  { name: "India", code: "IN", lat: 28.6, lon: 77.2 },
  { name: "Singapore", code: "SG", lat: 1.4, lon: 103.8 },
  { name: "South Africa", code: "ZA", lat: -25.7, lon: 28.2 },
];

export const CONNECTIONS: Array<[number, number]> = [
  [0, 8],
  [0, 1],
  [0, 6],
  [1, 2],
  [1, 3],
  [2, 7],
  [7, 9],
  [9, 10],
  [10, 4],
  [4, 5],
  [3, 11],
  [2, 11],
];

export const SERVICES: Service[] = [
  {
    n: "01",
    title: "Custom Software Development",
    desc: "End-to-end platforms engineered for scale, reliability, and years of operation.",
  },
  {
    n: "02",
    title: "Cloud Architecture & DevOps",
    desc: "Multi-cloud infrastructure on AWS, GCP, and Azure — designed for unstoppable growth.",
  },
  {
    n: "03",
    title: "AI & Machine Learning Systems",
    desc: "Intelligent engines that learn from data and outpace every competitor.",
  },
  {
    n: "04",
    title: "API & Systems Integration",
    desc: "Connecting disparate ecosystems into a single, coherent, real-time data fabric.",
  },
  {
    n: "05",
    title: "UX & Design Systems",
    desc: "Interfaces so intuitive and precise that users never want to leave.",
  },
];

export const PROJECTS: Project[] = [
  {
    name: "FinCore Platform",
    client: "Meridian Capital",
    year: "2024",
    stack: ["Go", "React", "AWS"],
    accent: "#c8a84b",
  },
  {
    name: "Logistics OS",
    client: "Atlas Freight",
    year: "2024",
    stack: ["Node.js", "Vue", "GCP"],
    accent: "#8a7340",
  },
  {
    name: "HealthAI Portal",
    client: "NovaMed Group",
    year: "2023",
    stack: ["Python", "FastAPI", "Azure"],
    accent: "#e5c97a",
  },
  {
    name: "RealEstate Nexus",
    client: "Pinnacle Homes",
    year: "2023",
    stack: ["Next.js", "Postgres", "AWS"],
    accent: "#a08830",
  },
  {
    name: "RetailSync Engine",
    client: "Vantage Brands",
    year: "2022",
    stack: ["Rust", "React", "GCP"],
    accent: "#c8a84b",
  },
];

export const TICKER_ITEMS = [
  "React",
  "Go",
  "Rust",
  "Python",
  "TypeScript",
  "AWS",
  "GCP",
  "Azure",
  "PostgreSQL",
  "Redis",
  "Kubernetes",
  "GraphQL",
  "FastAPI",
  "Next.js",
  "TensorFlow",
  "Docker",
  "Terraform",
  "gRPC",
  "Kafka",
  "Elixir",
];
