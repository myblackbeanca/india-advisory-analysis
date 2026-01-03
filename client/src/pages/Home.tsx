/*
  Design Philosophy: Corporate Consultancy Elegance
  - Swiss International Style meets Contemporary Corporate
  - Deep Navy primary with Warm Gold accents
  - Playfair Display for headers, DM Sans for body
  - Information hierarchy through bold typography contrasts
*/

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
} from "recharts";
import {
  TrendingUp,
  Building2,
  Landmark,
  LineChart as LineChartIcon,
  ChevronDown,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Target,
  Users,
  Globe,
  Shield,
  Zap,
  Scale,
  Leaf,
  Briefcase,
  ArrowUpRight,
  FileText,
  Filter,
  X,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// Market size data
const marketSizeData = [
  { year: "2020", value: 8 },
  { year: "2021", value: 9 },
  { year: "2022", value: 13 },
  { year: "2023", value: 17 },
  { year: "2024", value: 21 },
  { year: "2025", value: 24 },
];

// Service segment data
const serviceSegmentData = [
  { name: "IPO Readiness", value: 28, color: "#c9a227" },
  { name: "Fundraising Advisory", value: 25, color: "#2d8a8a" },
  { name: "M&A Guidance", value: 27, color: "#1e3a5f" },
  { name: "Growth Strategy", value: 20, color: "#5a7a9a" },
];

// IPO market data
const ipoMarketData = [
  { year: "2021", deals: 285, proceeds: 18 },
  { year: "2022", deals: 150, proceeds: 8 },
  { year: "2023", deals: 220, proceeds: 12 },
  { year: "2024", deals: 310, proceeds: 19 },
  { year: "2025", deals: 367, proceeds: 23 },
];

// Porter's Five Forces data
const porterData = [
  { force: "New Entrants", value: 60 },
  { force: "Buyer Power", value: 75 },
  { force: "Supplier Power", value: 45 },
  { force: "Substitutes", value: 50 },
  { force: "Rivalry", value: 85 },
];

// Navigation items
const navItems = [
  { id: "overview", label: "Overview" },
  { id: "pestel", label: "PESTEL" },
  { id: "porter", label: "Porter's Forces" },
  { id: "swot", label: "SWOT" },
  { id: "insights", label: "Insights" },
];

// PESTEL factors data
const pestelData = {
  political: {
    icon: Landmark,
    title: "Political Factors",
    factors: [
      {
        title: "Regulatory Reforms & Government Support",
        description:
          "The Indian government has implemented significant reforms to improve ease of doing business, with India's ranking improving from 142nd in 2014 to 63rd in 2020. SEBI has streamlined IPO processes and introduced the SME IPO platform.",
      },
      {
        title: "Policy Stability & Continuity",
        description:
          "Political stability under the current administration provides predictability for long-term business planning. PLI schemes across 14 sectors have attracted significant investment.",
      },
      {
        title: "Foreign Investment Policies",
        description:
          "Liberalization of FDI norms across sectors has increased cross-border M&A activity, creating complex regulatory environments requiring specialized advisory expertise.",
      },
    ],
    initiatives: ["Make in India", "Startup India", "Production-Linked Incentives (PLI)", "Digital India"],
  },
  economic: {
    icon: TrendingUp,
    title: "Economic Factors",
    factors: [
      {
        title: "Strong GDP Growth",
        description:
          "6-7% annual growth makes India one of the fastest-growing major economies, driving demand for advisory services.",
      },
      {
        title: "Capital Market Buoyancy",
        description:
          "367 IPOs raising $22.9B in 2025. Average mainboard IPO size increased to Rs 1,570 crore.",
      },
      {
        title: "PE/VC Investment Recovery",
        description:
          "$43B in PE-VC investments in 2024. India accounts for 20% of Asia-Pacific PE-VC investments.",
      },
    ],
  },
  social: {
    icon: Users,
    title: "Social Factors",
    factors: [
      {
        title: "Family Business Transition",
        description:
          "Over 70% of Indian businesses are family-owned, with many facing generational transitions requiring professional advisory support for succession planning and governance.",
      },
      {
        title: "Talent Pool Availability",
        description:
          "Premier institutions (IIMs, IITs, CA institutes) produce world-class talent, though retention remains challenging due to global competition.",
      },
      {
        title: "Entrepreneurial Culture",
        description:
          "Growing startup ecosystem with 100+ unicorns creates demand for fundraising and growth advisory services.",
      },
    ],
  },
  technological: {
    icon: Zap,
    title: "Technological Factors",
    factors: [
      {
        title: "Digital Transformation",
        description:
          "Rapid digitization across industries creates demand for technology-enabled advisory services and digital due diligence capabilities.",
      },
      {
        title: "AI & Analytics Adoption",
        description:
          "Advisory firms increasingly leverage AI for deal sourcing, valuation modeling, and market intelligence.",
      },
      {
        title: "Fintech Integration",
        description:
          "Growing fintech ecosystem enables innovative fundraising mechanisms and digital capital markets access.",
      },
    ],
  },
  environmental: {
    icon: Leaf,
    title: "Environmental Factors",
    factors: [
      {
        title: "ESG Compliance Requirements",
        description:
          "SEBI's BRSR (Business Responsibility and Sustainability Reporting) mandates create demand for ESG advisory services.",
      },
      {
        title: "Green Finance Growth",
        description:
          "Increasing focus on sustainable investments and green bonds opens new advisory service lines.",
      },
      {
        title: "Climate Risk Assessment",
        description:
          "Companies seeking IPO or PE funding increasingly require climate risk evaluation and mitigation strategies.",
      },
    ],
  },
  legal: {
    icon: Scale,
    title: "Legal Factors",
    factors: [
      {
        title: "IBC Framework",
        description:
          "Insolvency and Bankruptcy Code has created a robust framework for distressed asset advisory and restructuring services.",
      },
      {
        title: "Securities Regulations",
        description:
          "Evolving SEBI regulations require specialized compliance advisory for IPO-bound companies.",
      },
      {
        title: "Competition Law",
        description:
          "CCI oversight on M&A transactions above threshold limits necessitates competition law advisory expertise.",
      },
    ],
  },
};

// Porter's Five Forces detailed data
const porterForces = [
  {
    id: "new-entrants",
    title: "Threat of New Entrants",
    level: "MODERATE",
    levelColor: "bg-yellow-500",
    description:
      "While barriers exist through reputation and relationships, boutique firms can enter niche segments. Technology is lowering some barriers, but regulatory expertise and track record remain critical entry requirements.",
    factors: [
      "High capital requirements for full-service offerings",
      "Reputation and track record as key differentiators",
      "Regulatory licensing requirements (SEBI RIA, Merchant Banking)",
      "Technology enabling new entrants in specific niches",
    ],
  },
  {
    id: "buyer-power",
    title: "Bargaining Power of Buyers",
    level: "MODERATE-HIGH",
    levelColor: "bg-orange-500",
    description:
      "Mid-market corporates have increasing options and sophistication. Fee transparency and competitive bidding processes have intensified, though relationship-based engagements still command premium pricing.",
    factors: [
      "Multiple advisory options available",
      "Increasing client sophistication",
      "Fee pressure from competitive bidding",
      "Relationship stickiness in repeat engagements",
    ],
  },
  {
    id: "supplier-power",
    title: "Bargaining Power of Suppliers",
    level: "LOW-MODERATE",
    levelColor: "bg-green-500",
    description:
      "Key suppliers are talent and technology. While top talent commands premium compensation, the deep talent pool in India provides alternatives. Technology vendors have moderate power through switching costs.",
    factors: [
      "Talent as primary input with high mobility",
      "Deep talent pool from premier institutions",
      "Technology vendor lock-in considerations",
      "Data and research provider dependencies",
    ],
  },
  {
    id: "substitutes",
    title: "Threat of Substitutes",
    level: "LOW-MODERATE",
    levelColor: "bg-green-500",
    description:
      "In-house capabilities and technology platforms pose some threat, but complex transactions still require external expertise. DIY platforms for smaller deals are emerging but limited in scope.",
    factors: [
      "In-house corporate development teams",
      "Technology-enabled self-service platforms",
      "Accounting firms expanding into advisory",
      "Legal firms offering transaction support",
    ],
  },
  {
    id: "rivalry",
    title: "Competitive Rivalry",
    level: "HIGH",
    levelColor: "bg-red-500",
    description:
      "Intense competition among global investment banks, Big 4 firms, domestic boutiques, and independent advisors. Low differentiation in core services and high stakes create aggressive competition for mandates.",
    factors: [
      "Multiple well-funded competitors",
      "Low differentiation in core services",
      "High stakes driving aggressive competition",
      "Relationship-based competition for key accounts",
    ],
  },
];

// SWOT data
const swotData = {
  strengths: [
    "Strong market fundamentals with robust economic growth",
    "Deep talent pool from premier institutions (IIMs, IITs)",
    "Established SEBI regulatory framework",
    "Growing institutional ecosystem (PE/VC funds)",
    "High technology adoption enabling efficient delivery",
    "Family business transition creating sustained demand",
  ],
  weaknesses: [
    "Talent retention challenges with high attrition rates",
    "Fee pressure compressing margins",
    "Regional market fragmentation with diverse practices",
    "Dependence on market cycles creating volatility",
    "Limited global integration for domestic firms",
    "Quality inconsistency across providers",
  ],
  opportunities: [
    "IPO market expansion (367 IPOs in 2025, growing pipeline)",
    "Underserved mid-market segment (Rs 100-2,000 cr revenue)",
    "ESG advisory services from regulatory requirements",
    "Digital transformation advisory demand",
    "Cross-border M&A growth",
    "Distressed asset advisory under IBC framework",
    "Sector specialization in healthcare, fintech, renewables",
    "Technology-enabled service innovation",
  ],
  threats: [
    "Economic uncertainty from global volatility",
    "Unexpected regulatory changes disrupting business models",
    "Global competition intensifying fee pressure",
    "Technology disruption commoditizing services",
    "Market concentration from consolidation",
    "Client sophistication reducing reliance on advisors",
    "Talent poaching destabilizing teams",
    "Reputation risks from advisory failures",
  ],
};

// Market data summary
const marketDataSummary = [
  { metric: "India Consulting Market Size", value: "$24 billion", period: "2025" },
  { metric: "Market Growth Rate (CAGR)", value: "11-13%", period: "2024-2031" },
  { metric: "Number of IPOs", value: "367", period: "2025" },
  { metric: "IPO Proceeds", value: "$22.9 billion", period: "2025" },
  { metric: "Average Mainboard IPO Size", value: "Rs 1,570 crore", period: "2020-2025" },
  { metric: "PE-VC Investments", value: "$43 billion", period: "2024" },
  { metric: "India Share of APAC PE-VC", value: "20%", period: "2024" },
  { metric: "M&A Deal Value (Q3)", value: "$26 billion", period: "2025" },
  { metric: "GDP Growth Rate", value: "6-7%", period: "2025" },
];

// Advisory firms data
const advisoryFirms = [
  {
    id: 1,
    name: "Deloitte India",
    category: "Big 4",
    ipo: true,
    fundraising: true,
    ma: true,
    growth: true,
    sectors: ["Technology", "Healthcare", "Manufacturing", "Fintech"],
    strength: "Full-service capabilities with strong regulatory expertise",
    marketShare: "18%",
  },
  {
    id: 2,
    name: "EY India",
    category: "Big 4",
    ipo: true,
    fundraising: true,
    ma: true,
    growth: true,
    sectors: ["Technology", "Healthcare", "Fintech", "Renewable Energy"],
    strength: "Deep capital markets and transaction advisory experience",
    marketShare: "16%",
  },
  {
    id: 3,
    name: "KPMG India",
    category: "Big 4",
    ipo: true,
    fundraising: true,
    ma: true,
    growth: true,
    sectors: ["Manufacturing", "Healthcare", "Fintech", "Retail"],
    strength: "Strong mid-market focus with sector expertise",
    marketShare: "14%",
  },
  {
    id: 4,
    name: "PwC India",
    category: "Big 4",
    ipo: true,
    fundraising: true,
    ma: true,
    growth: true,
    sectors: ["Technology", "Healthcare", "Manufacturing", "Energy"],
    strength: "Comprehensive advisory with strong valuation capabilities",
    marketShare: "15%",
  },
  {
    id: 5,
    name: "Goldman Sachs India",
    category: "Investment Bank",
    ipo: true,
    fundraising: true,
    ma: true,
    growth: false,
    sectors: ["Technology", "Fintech", "Healthcare"],
    strength: "Premium IPO and M&A advisory for large deals",
    marketShare: "12%",
  },
  {
    id: 6,
    name: "Morgan Stanley India",
    category: "Investment Bank",
    ipo: true,
    fundraising: true,
    ma: true,
    growth: false,
    sectors: ["Technology", "Fintech", "Manufacturing"],
    strength: "Global network with strong institutional investor relationships",
    marketShare: "11%",
  },
  {
    id: 7,
    name: "Bain & Company India",
    category: "Boutique",
    ipo: false,
    fundraising: false,
    ma: false,
    growth: true,
    sectors: ["Technology", "Healthcare", "Manufacturing"],
    strength: "Specialized growth strategy and operational excellence",
    marketShare: "8%",
  },
  {
    id: 8,
    name: "BCG India",
    category: "Boutique",
    ipo: false,
    fundraising: false,
    ma: false,
    growth: true,
    sectors: ["Technology", "Healthcare", "Fintech"],
    strength: "Deep industry insights and digital transformation expertise",
    marketShare: "7%",
  },
  {
    id: 9,
    name: "Avendus Capital",
    category: "Boutique",
    ipo: true,
    fundraising: true,
    ma: true,
    growth: false,
    sectors: ["Technology", "Fintech", "Healthcare"],
    strength: "Mid-market specialist with strong PE/VC network",
    marketShare: "5%",
  },
  {
    id: 10,
    name: "Cyril Amarchand Mangaldas",
    category: "Boutique",
    ipo: true,
    fundraising: true,
    ma: true,
    growth: false,
    sectors: ["Technology", "Manufacturing", "Fintech"],
    strength: "Legal and regulatory expertise combined with transaction advisory",
    marketShare: "4%",
  },
];

// Sector data for filtering
const sectors = [
  { id: "technology", label: "Technology", icon: "💻" },
  { id: "healthcare", label: "Healthcare", icon: "🏥" },
  { id: "fintech", label: "Fintech", icon: "💳" },
  { id: "manufacturing", label: "Manufacturing", icon: "🏭" },
  { id: "retail", label: "Retail", icon: "🛍️" },
  { id: "energy", label: "Energy", icon: "⚡" },
];

// Service types for filtering
const serviceTypes = [
  { id: "ipo", label: "IPO Readiness", icon: FileText },
  { id: "fundraising", label: "Fundraising Advisory", icon: Building2 },
  { id: "ma", label: "M&A Guidance", icon: Briefcase },
  { id: "growth", label: "Growth Strategy", icon: TrendingUp },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState("overview");
  const [selectedSectors, setSelectedSectors] = useState<string[]>([]);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  // Filter advisory firms based on selected sectors and services
  const filteredFirms = advisoryFirms.filter((firm) => {
    const sectorMatch =
      selectedSectors.length === 0 ||
      selectedSectors.some((sector) =>
        firm.sectors.some((s) =>
          s.toLowerCase().includes(sector.toLowerCase())
        )
      );

    const serviceMatch =
      selectedServices.length === 0 ||
      selectedServices.every((service) => {
        if (service === "ipo") return firm.ipo;
        if (service === "fundraising") return firm.fundraising;
        if (service === "ma") return firm.ma;
        if (service === "growth") return firm.growth;
        return true;
      });

    return sectorMatch && serviceMatch;
  });

  const toggleSector = (sectorId: string) => {
    setSelectedSectors((prev) =>
      prev.includes(sectorId)
        ? prev.filter((s) => s !== sectorId)
        : [...prev, sectorId]
    );
  };

  const toggleService = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((s) => s !== serviceId)
        : [...prev, serviceId]
    );
  };

  const clearFilters = () => {
    setSelectedSectors([]);
    setSelectedServices([]);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#1e3a5f] flex items-center justify-center">
              <LineChartIcon className="w-5 h-5 text-[#c9a227]" />
            </div>
            <span className="font-display text-lg font-semibold text-[#1e3a5f]">
              India Advisory Analysis
            </span>
          </div>
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeSection === item.id
                    ? "bg-[#1e3a5f] text-white"
                    : "text-[#1e3a5f] hover:bg-[#1e3a5f]/10"
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href="/case-studies"
              className="px-4 py-2 text-sm font-medium text-[#1e3a5f] hover:bg-[#1e3a5f]/10 rounded-md transition-colors"
            >
              Case Studies
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="overview"
        className="relative min-h-[90vh] flex items-center pt-16"
        style={{
          backgroundImage: "url('/images/hero-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-[#1e3a5f]/85" />
        <div className="container relative z-10 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium bg-[#c9a227]/20 text-[#c9a227] rounded-full border border-[#c9a227]/30">
              Market Analysis 2025
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              India Business Advisory &{" "}
              <span className="text-[#c9a227]">Consulting Market</span>
            </h1>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
              Comprehensive analysis of IPO readiness, fundraising advisory, M&A
              guidance, and growth strategy consulting for mid-market corporates
              and promoters.
            </p>

            {/* Key Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
              {[
                { icon: TrendingUp, value: "$24B", label: "Market Size" },
                { icon: FileText, value: "367", label: "IPOs in 2025" },
                { icon: Building2, value: "$43B", label: "PE-VC Investment" },
                { icon: LineChartIcon, value: "11%", label: "CAGR Growth" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/10"
                >
                  <stat.icon className="w-6 h-6 text-[#c9a227] mb-3" />
                  <div className="text-3xl font-bold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <ChevronDown className="w-8 h-8 text-white/50 animate-bounce" />
          </motion.div>
        </div>
      </section>

      {/* Executive Summary */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-[#c9a227] font-medium text-sm tracking-wider uppercase">
              Executive Summary
            </span>
            <h2 className="font-display text-4xl font-bold text-[#1e3a5f] mt-3 mb-6">
              Market Overview
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              India's business advisory and consulting market for mid-market
              corporates represents one of the fastest-growing segments in the
              Asia-Pacific region. Valued at approximately $24 billion in 2025,
              the broader consulting market has tripled since 2020.
            </p>
          </div>

          {/* Charts Grid */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* Market Size Chart */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
                  <TrendingUp className="w-5 h-5 text-[#c9a227]" />
                  Market Size Growth (USD Billion)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={marketSizeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="year" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e3a5f",
                        border: "none",
                        borderRadius: "8px",
                        color: "white",
                      }}
                    />
                    <Bar dataKey="value" fill="#c9a227" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Service Segment Chart */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#1e3a5f]">
                  <Building2 className="w-5 h-5 text-[#c9a227]" />
                  Service Segment Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={serviceSegmentData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                      labelLine={true}
                    >
                      {serviceSegmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e3a5f",
                        border: "none",
                        borderRadius: "8px",
                        color: "white",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Service Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: FileText,
                title: "IPO Readiness",
                description:
                  "Pre-IPO restructuring, regulatory compliance, financial reporting standards, and corporate governance setup.",
              },
              {
                icon: Building2,
                title: "Fundraising Advisory",
                description:
                  "PE/VC fundraising, debt syndication, private placement, and growth capital advisory services.",
              },
              {
                icon: Briefcase,
                title: "M&A Guidance",
                description:
                  "Buy-side and sell-side advisory, due diligence, valuation, deal structuring, and post-merger integration.",
              },
              {
                icon: Target,
                title: "Growth Strategy",
                description:
                  "Market entry strategy, business transformation, digital transformation, and operational excellence.",
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-0 shadow-md hover:shadow-xl transition-shadow bg-gradient-to-br from-white to-gray-50">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 rounded-lg bg-[#c9a227]/10 flex items-center justify-center mb-4">
                      <service.icon className="w-6 h-6 text-[#c9a227]" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#1e3a5f] mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PESTEL Analysis */}
      <section id="pestel" className="py-20 bg-[#faf9f7]">
        <div className="container">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium bg-[#c9a227]/10 text-[#c9a227] rounded-full">
              Framework 1
            </span>
            <h2 className="font-display text-4xl font-bold text-[#1e3a5f] mb-4">
              PESTEL Analysis
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Macro-environmental factors shaping India's business advisory
              market
            </p>
          </div>

          <Tabs defaultValue="political" className="w-full">
            <TabsList className="flex flex-wrap justify-center gap-2 mb-8 bg-transparent h-auto p-0">
              {Object.entries(pestelData).map(([key, data]) => (
                <TabsTrigger
                  key={key}
                  value={key}
                  className="px-6 py-3 rounded-lg data-[state=active]:bg-[#1e3a5f] data-[state=active]:text-white bg-white shadow-sm border border-gray-200"
                >
                  <data.icon className="w-4 h-4 mr-2" />
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </TabsTrigger>
              ))}
            </TabsList>

            {Object.entries(pestelData).map(([key, data]) => (
              <TabsContent key={key} value={key}>
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-[#1e3a5f]">
                      <data.icon className="w-6 h-6 text-[#c9a227]" />
                      {data.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-6">
                        {data.factors.map((factor, index) => (
                          <div key={index} className="flex gap-4">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#c9a227]/10 flex items-center justify-center">
                              <CheckCircle2 className="w-4 h-4 text-[#c9a227]" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-[#1e3a5f] mb-1">
                                {factor.title}
                              </h4>
                              <p className="text-gray-600 text-sm leading-relaxed">
                                {factor.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                      {key === "political" && "initiatives" in data && (
                        <div className="bg-[#c9a227]/5 rounded-xl p-6">
                          <h4 className="font-semibold text-[#c9a227] mb-4">
                            Key Initiatives
                          </h4>
                          <ul className="space-y-3">
                            {(data as typeof pestelData.political).initiatives.map((initiative: string, index: number) => (
                              <li
                                key={index}
                                className="flex items-center gap-2 text-gray-700"
                              >
                                <ArrowUpRight className="w-4 h-4 text-[#c9a227]" />
                                {initiative}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {key === "economic" && (
                        <div className="bg-white rounded-xl p-4 border border-gray-100">
                          <h4 className="font-semibold text-[#1e3a5f] mb-4">
                            IPO Market Activity (2021-2025)
                          </h4>
                          <ResponsiveContainer width="100%" height={200}>
                            <LineChart data={ipoMarketData}>
                              <CartesianGrid
                                strokeDasharray="3 3"
                                stroke="#e5e7eb"
                              />
                              <XAxis dataKey="year" stroke="#6b7280" />
                              <YAxis yAxisId="left" stroke="#c9a227" />
                              <YAxis
                                yAxisId="right"
                                orientation="right"
                                stroke="#2d8a8a"
                              />
                              <Tooltip
                                contentStyle={{
                                  backgroundColor: "#1e3a5f",
                                  border: "none",
                                  borderRadius: "8px",
                                  color: "white",
                                }}
                              />
                              <Legend />
                              <Line
                                yAxisId="left"
                                type="monotone"
                                dataKey="deals"
                                stroke="#c9a227"
                                strokeWidth={2}
                                name="Number of Deals"
                              />
                              <Line
                                yAxisId="right"
                                type="monotone"
                                dataKey="proceeds"
                                stroke="#2d8a8a"
                                strokeWidth={2}
                                name="Proceeds ($B)"
                              />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Porter's Five Forces */}
      <section id="porter" className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium bg-[#c9a227]/10 text-[#c9a227] rounded-full">
              Framework 2
            </span>
            <h2 className="font-display text-4xl font-bold text-[#1e3a5f] mb-4">
              Porter's Five Forces Analysis
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Understanding the competitive dynamics of India's advisory market
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Radar Chart */}
            <Card className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <ResponsiveContainer width="100%" height={400}>
                  <RadarChart data={porterData}>
                    <PolarGrid stroke="#e5e7eb" />
                    <PolarAngleAxis dataKey="force" stroke="#6b7280" />
                    <PolarRadiusAxis
                      angle={90}
                      domain={[0, 100]}
                      stroke="#6b7280"
                    />
                    <Radar
                      name="Force Intensity"
                      dataKey="value"
                      stroke="#c9a227"
                      fill="#c9a227"
                      fillOpacity={0.3}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Forces Accordion */}
            <div>
              <Accordion type="single" collapsible className="space-y-3">
                {porterForces.map((force) => (
                  <AccordionItem
                    key={force.id}
                    value={force.id}
                    className="border rounded-xl overflow-hidden shadow-sm"
                  >
                    <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-gray-50">
                      <div className="flex items-center gap-4">
                        <span className="font-semibold text-[#1e3a5f]">
                          {force.title}
                        </span>
                        <span
                          className={`px-3 py-1 text-xs font-medium text-white rounded-full ${force.levelColor}`}
                        >
                          {force.level}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-4">
                      <p className="text-gray-600 mb-4">{force.description}</p>
                      <ul className="space-y-2">
                        {force.factors.map((factor, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-2 text-sm text-gray-700"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-[#c9a227] mt-2" />
                            {factor}
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* SWOT Analysis */}
      <section id="swot" className="py-20 bg-[#faf9f7]">
        <div className="container">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium bg-[#c9a227]/10 text-[#c9a227] rounded-full">
              Framework 3
            </span>
            <h2 className="font-display text-4xl font-bold text-[#1e3a5f] mb-4">
              SWOT Analysis
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Strategic assessment of India's business advisory market
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Strengths */}
            <Card className="border-0 shadow-lg border-l-4 border-l-green-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-700">
                  <CheckCircle2 className="w-5 h-5" />
                  Strengths
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {swotData.strengths.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Weaknesses */}
            <Card className="border-0 shadow-lg border-l-4 border-l-red-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-700">
                  <AlertTriangle className="w-5 h-5" />
                  Weaknesses
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {swotData.weaknesses.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <AlertTriangle className="w-4 h-4 text-red-500 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Opportunities */}
            <Card className="border-0 shadow-lg border-l-4 border-l-[#c9a227]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#c9a227]">
                  <Lightbulb className="w-5 h-5" />
                  Opportunities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {swotData.opportunities.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Lightbulb className="w-4 h-4 text-[#c9a227] mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Threats */}
            <Card className="border-0 shadow-lg border-l-4 border-l-orange-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-700">
                  <AlertTriangle className="w-5 h-5" />
                  Threats
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {swotData.threats.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <AlertTriangle className="w-4 h-4 text-orange-500 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Strategic Insights */}
      <section id="insights" className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium bg-[#c9a227]/10 text-[#c9a227] rounded-full">
              Strategic Insights
            </span>
            <h2 className="font-display text-4xl font-bold text-[#1e3a5f] mb-4">
              Key Takeaways & Recommendations
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* For Advisory Firms */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-[#1e3a5f] to-[#2d4a6f] text-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Building2 className="w-5 h-5 text-[#c9a227]" />
                  For Advisory Firms
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-4">
                  {[
                    "Develop deep sector specialization in high-growth areas",
                    "Invest in AI and data analytics capabilities",
                    "Focus on underserved mid-market segment",
                    "Build ESG advisory expertise",
                    "Strengthen talent retention programs",
                    "Develop cross-border partnerships",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#c9a227] text-[#1e3a5f] flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </span>
                      <span className="text-gray-200">{item}</span>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>

            {/* For Mid-Market Companies */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-[#c9a227] to-[#d4b33c] text-[#1e3a5f]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  For Mid-Market Companies & Promoters
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-4">
                  {[
                    "Start IPO readiness 18-24 months before planned listing",
                    "Select advisors with relevant sector expertise and track record",
                    "Invest in governance, controls, and reporting systems",
                    "Evaluate multiple capital sources (PE, VC, debt, public)",
                    "Address succession planning early",
                    "Build relationships with institutional investors",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#1e3a5f] text-white flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          </div>

          {/* Market Data Summary Table */}
          <Card className="border-0 shadow-lg overflow-hidden">
            <CardHeader className="bg-[#1e3a5f]">
              <CardTitle className="text-white">Market Data Summary</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-[#1e3a5f]">
                        Metric
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-[#1e3a5f]">
                        Value
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-[#1e3a5f]">
                        Year/Period
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {marketDataSummary.map((row, index) => (
                      <tr
                        key={index}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-4 text-gray-700">{row.metric}</td>
                        <td className="px-6 py-4 font-semibold text-[#c9a227]">
                          {row.value}
                        </td>
                        <td className="px-6 py-4 text-gray-500">{row.period}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Advisory Firms Comparison */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium bg-[#c9a227]/10 text-[#c9a227] rounded-full">
              Market Landscape
            </span>
            <h2 className="font-display text-4xl font-bold text-[#1e3a5f] mb-4">
              Advisory Firms Comparison
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Leading advisory firms in India's business advisory market with their service offerings and sector expertise
            </p>
          </div>

          {/* Filter Section */}
          <Card className="border-0 shadow-lg mb-8 bg-gradient-to-r from-[#1e3a5f]/5 to-[#c9a227]/5">
            <CardContent className="pt-6">
              <div className="space-y-6">
                {/* Sector Filters */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Filter className="w-4 h-4 text-[#c9a227]" />
                    <h3 className="font-semibold text-[#1e3a5f]">Filter by Sector</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {sectors.map((sector) => (
                      <button
                        key={sector.id}
                        onClick={() => toggleSector(sector.id)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedSectors.includes(sector.id)
                            ? "bg-[#1e3a5f] text-white shadow-md"
                            : "bg-white border border-gray-200 text-gray-700 hover:border-[#c9a227]"
                        }`}
                      >
                        {sector.icon} {sector.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Service Filters */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Filter className="w-4 h-4 text-[#c9a227]" />
                    <h3 className="font-semibold text-[#1e3a5f]">Filter by Service</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {serviceTypes.map((service) => (
                      <button
                        key={service.id}
                        onClick={() => toggleService(service.id)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                          selectedServices.includes(service.id)
                            ? "bg-[#c9a227] text-[#1e3a5f] shadow-md"
                            : "bg-white border border-gray-200 text-gray-700 hover:border-[#c9a227]"
                        }`}
                      >
                        <service.icon className="w-4 h-4" />
                        {service.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                {(selectedSectors.length > 0 || selectedServices.length > 0) && (
                  <div className="flex justify-end">
                    <button
                      onClick={clearFilters}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-[#1e3a5f] transition-colors"
                    >
                      <X className="w-4 h-4" />
                      Clear Filters
                    </button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Results Count */}
          <div className="mb-6 text-sm text-gray-600">
            Showing <span className="font-semibold text-[#1e3a5f]">{filteredFirms.length}</span> of{" "}
            <span className="font-semibold text-[#1e3a5f]">{advisoryFirms.length}</span> advisory firms
          </div>

          {/* Firms Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFirms.map((firm) => (
              <motion.div
                key={firm.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-white to-gray-50">
                  <CardContent className="pt-6">
                    {/* Header */}
                    <div className="mb-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-display text-lg font-semibold text-[#1e3a5f]">
                            {firm.name}
                          </h3>
                          <span className="inline-block px-2.5 py-0.5 mt-1 text-xs font-medium bg-[#c9a227]/10 text-[#c9a227] rounded-full">
                            {firm.category}
                          </span>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-[#c9a227]">
                            {firm.marketShare}
                          </div>
                          <div className="text-xs text-gray-500">Market Share</div>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mt-3">{firm.strength}</p>
                    </div>

                    {/* Services */}
                    <div className="mb-4 pb-4 border-b border-gray-200">
                      <h4 className="text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wider">
                        Services
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {[
                          { key: "ipo", label: "IPO" },
                          { key: "fundraising", label: "Fundraising" },
                          { key: "ma", label: "M&A" },
                          { key: "growth", label: "Growth" },
                        ].map((service) => (
                          <span
                            key={service.key}
                            className={`px-2 py-1 text-xs rounded font-medium ${
                              firm[service.key as keyof typeof firm]
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-100 text-gray-400"
                            }`}
                          >
                            {service.label}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Sectors */}
                    <div>
                      <h4 className="text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wider">
                        Key Sectors
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {firm.sectors.map((sector, index) => (
                          <span
                            key={index}
                            className="px-2.5 py-1 text-xs bg-[#1e3a5f]/10 text-[#1e3a5f] rounded-full"
                          >
                            {sector}
                          </span>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Empty State */}
          {filteredFirms.length === 0 && (
            <div className="text-center py-12">
              <AlertTriangle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 font-medium">No firms match your filters</p>
              <p className="text-sm text-gray-500 mt-1">Try adjusting your selection</p>
            </div>
          )}
        </div>
      </section>

      {/* Conclusion */}
      <section
        className="py-24 relative"
        style={{
          backgroundImage: "url('/images/conclusion-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-[#1e3a5f]/90" />
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-4xl font-bold text-white mb-6">
              Conclusion
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed mb-10">
              The India business advisory and consulting market for mid-market
              corporates presents compelling opportunities driven by strong
              economic fundamentals, robust capital market activity, and the
              ongoing professionalization of family businesses. Success will
              depend on the ability to deliver value through deep expertise,
              innovative approaches, and trusted relationships with promoters
              and institutional investors alike.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full text-white border border-white/20">
                $24B Market Size
              </span>
              <span className="px-6 py-3 bg-[#c9a227] rounded-full text-[#1e3a5f] font-semibold">
                11% CAGR Growth
              </span>
              <span className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full text-white border border-white/20">
                367 IPOs in 2025
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-[#1e3a5f]">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#c9a227] flex items-center justify-center">
                <LineChartIcon className="w-4 h-4 text-[#1e3a5f]" />
              </div>
              <span className="font-display text-white font-semibold">
                India Advisory Analysis
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              Comprehensive market analysis using PESTEL, Porter's Five Forces,
              and SWOT frameworks
            </p>
            <p className="text-gray-500 text-sm">
              Data sources: EY, Bain & Company, ConsultingQuest, SEBI, IVCA
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
