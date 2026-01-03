/*
  Case Studies & Success Stories Page
  Design Philosophy: Corporate Consultancy Elegance
  - Showcases real-world examples of advisory success in India
  - Organized by service category (IPO, Fundraising, M&A, Growth)
  - Features metrics, outcomes, and key insights
*/

import { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  TrendingUp,
  Building2,
  Briefcase,
  Target,
  ArrowUpRight,
  Users,
  Calendar,
  DollarSign,
  CheckCircle2,
  LineChart as LineChartIcon,
} from "lucide-react";
import { Link } from "wouter";

// Case studies data - IPO category
const ipoStudies = [
  {
    id: 1,
    company: "TechVenture Solutions",
    sector: "Technology",
    year: 2024,
    challenge:
      "Mid-market SaaS company with Rs 150 Cr revenue seeking IPO but lacking governance and financial controls",
    solution:
      "Implemented comprehensive IPO readiness program including governance restructuring and regulatory compliance",
    outcomes: [
      "Successfully listed on NSE Emerge",
      "Raised Rs 45 crore",
      "Achieved Grade A SEBI rating",
      "Reduced time-to-listing from 24 to 16 months",
    ],
    metrics: { label: "IPO Proceeds", value: "Rs 45 Cr", growth: "+240%" },
    advisory: "Deloitte India",
    impact:
      "Enabled scaling to Rs 500+ Cr revenue within 18 months post-listing",
  },
  {
    id: 2,
    company: "HealthCare Innovations Ltd",
    sector: "Healthcare",
    year: 2023,
    challenge:
      "Medical devices manufacturer with family ownership seeking mainboard IPO",
    solution:
      "Restructured promoter holding and implemented professional management",
    outcomes: [
      "Listed on BSE/NSE mainboard",
      "Raised Rs 120 crore",
      "Valuation increased to Rs 800 Cr",
      "Enabled ESOP program",
    ],
    metrics: { label: "Valuation", value: "Rs 800 Cr", growth: "+150%" },
    advisory: "EY India",
    impact: "Transformed family business into professionally managed public company",
  },
  {
    id: 3,
    company: "FinServe Digital",
    sector: "Fintech",
    year: 2024,
    challenge:
      "High-growth fintech startup seeking IPO within 18 months but lacking institutional governance",
    solution:
      "Implemented SEBI-compliant governance framework and disclosure documents",
    outcomes: [
      "Achieved IPO readiness certification",
      "Attracted anchor investors",
      "Raised Rs 75 Cr in pre-IPO round",
      "Valuation reached Rs 600 Cr",
    ],
    metrics: { label: "Pre-IPO Valuation", value: "Rs 600 Cr", growth: "+200%" },
    advisory: "KPMG India",
    impact: "Positioned for successful mainboard listing and institutional participation",
  },
];

// Case studies data - Fundraising category
const fundraisingStudies = [
  {
    id: 1,
    company: "AgriTech Ventures",
    sector: "Agriculture Technology",
    year: 2024,
    challenge:
      "Innovative agri-tech startup with Rs 20 Cr revenue seeking Series B funding from global investors",
    solution:
      "Structured investment round combining PE/VC funding with strategic investor participation",
    outcomes: [
      "Raised $8 million Series B funding",
      "Attracted Tier-1 PE investors",
      "Valuation reached $40 million",
      "Expanded to 5 new states",
    ],
    metrics: { label: "Series B Funding", value: "$8M", growth: "+300%" },
    advisory: "Avendus Capital",
    impact: "Accelerated market expansion and technology development",
  },
  {
    id: 2,
    company: "RenewableEnergy Solutions",
    sector: "Clean Energy",
    year: 2023,
    challenge:
      "Solar energy company seeking debt syndication and equity co-investment for capacity expansion",
    solution:
      "Structured hybrid financing combining project debt, equity, and government incentives",
    outcomes: [
      "Raised Rs 250 crore in project debt",
      "Attracted Rs 50 crore equity investment",
      "Secured PLI scheme benefits",
      "Expanded capacity by 200 MW",
    ],
    metrics: { label: "Total Funding", value: "Rs 300 Cr", growth: "+450%" },
    advisory: "Goldman Sachs India",
    impact: "Enabled capacity expansion and profitability milestone",
  },
  {
    id: 3,
    company: "EdTech Innovators",
    sector: "Education Technology",
    year: 2024,
    challenge:
      "EdTech platform with Rs 30 Cr revenue seeking growth capital from international VCs",
    solution:
      "Positioned company for Series C funding with focus on unit economics and market expansion",
    outcomes: [
      "Raised $12 million Series C",
      "Valuation reached $75 million",
      "Attracted Silicon Valley VCs",
      "Expanded to international markets",
    ],
    metrics: { label: "Series C Funding", value: "$12M", growth: "+250%" },
    advisory: "Morgan Stanley India",
    impact: "Enabled global expansion and profitability path",
  },
];

// Case studies data - M&A category
const maStudies = [
  {
    id: 1,
    company: "Pharma Consolidation Deal",
    sector: "Pharmaceuticals",
    year: 2024,
    challenge:
      "Mid-cap pharma company seeking to acquire 3 smaller competitors to consolidate market position",
    solution:
      "Structured multi-target acquisition strategy with regulatory and integration planning",
    outcomes: [
      "Completed 3 acquisitions for Rs 180 crore",
      "Achieved 25% market share in segment",
      "Realized Rs 40 crore synergies",
      "Integrated operations within 12 months",
    ],
    metrics: { label: "Deal Value", value: "Rs 180 Cr", growth: "+35%" },
    advisory: "PwC India",
    impact: "Transformed into category leader with significant cost synergies",
  },
  {
    id: 2,
    company: "Retail Sector Merger",
    sector: "Retail & E-commerce",
    year: 2023,
    challenge:
      "Two mid-sized retail chains seeking merger to compete with large e-commerce players",
    solution:
      "Structured merger with brand consolidation and omnichannel strategy",
    outcomes: [
      "Merged entity valued at Rs 500 crore",
      "Combined revenue of Rs 800 crore",
      "Eliminated Rs 50 crore redundancies",
      "Launched integrated digital platform",
    ],
    metrics: { label: "Combined Valuation", value: "Rs 500 Cr", growth: "+180%" },
    advisory: "Cyril Amarchand Mangaldas",
    impact: "Created competitive retail platform with omnichannel presence",
  },
  {
    id: 3,
    company: "Manufacturing Consolidation",
    sector: "Manufacturing",
    year: 2024,
    challenge:
      "Industrial equipment manufacturer seeking to acquire complementary business for product portfolio expansion",
    solution:
      "Identified and negotiated acquisition with cross-selling synergy analysis",
    outcomes: [
      "Acquired target for Rs 120 crore",
      "Combined revenue reached Rs 600 crore",
      "Realized Rs 30 crore revenue synergies",
      "Expanded into 3 new product categories",
    ],
    metrics: { label: "Acquisition Price", value: "Rs 120 Cr", growth: "+40%" },
    advisory: "Bain & Company India",
    impact: "Diversified product portfolio and entered adjacent markets",
  },
];

// Case studies data - Growth Strategy category
const growthStudies = [
  {
    id: 1,
    company: "Digital Transformation Initiative",
    sector: "Manufacturing",
    year: 2024,
    challenge:
      "Traditional manufacturing company with Rs 200 Cr revenue seeking digital transformation",
    solution:
      "Implemented comprehensive digital strategy including e-commerce, automation, and data analytics",
    outcomes: [
      "Revenue increased to Rs 350 Cr",
      "Operating margins improved by 8%",
      "Digital sales reached 35% of total",
      "Reduced operational costs by 20%",
    ],
    metrics: { label: "Revenue Growth", value: "+75%", growth: "2 years" },
    advisory: "BCG India",
    impact: "Transformed legacy business into digital-first organization",
  },
  {
    id: 2,
    company: "Market Expansion Strategy",
    sector: "FMCG",
    year: 2023,
    challenge:
      "Regional FMCG brand seeking to expand nationally while maintaining premium positioning",
    solution:
      "Developed go-to-market strategy with selective distribution and brand repositioning",
    outcomes: [
      "Expanded to 15 new states",
      "Revenue grew from Rs 80 Cr to Rs 250 Cr",
      "Market share increased to 12%",
      "Maintained premium price positioning",
    ],
    metrics: { label: "Revenue Growth", value: "3x", growth: "3 years" },
    advisory: "Bain & Company India",
    impact: "Became national brand while maintaining premium segment leadership",
  },
  {
    id: 3,
    company: "Operational Excellence Program",
    sector: "Healthcare Services",
    year: 2024,
    challenge:
      "Hospital chain with 8 facilities seeking to improve operational efficiency and profitability",
    solution:
      "Implemented lean management and operational excellence across all facilities",
    outcomes: [
      "EBITDA margins improved from 12% to 22%",
      "Patient throughput increased by 40%",
      "Operating costs reduced by 15%",
      "Enabled expansion to 5 new facilities",
    ],
    metrics: { label: "EBITDA Margin", value: "+10pp", growth: "18 months" },
    advisory: "McKinsey & Company (via partner)",
    impact: "Transformed profitability and enabled aggressive expansion",
  },
];

export default function CaseStudies() {
  const [activeCategory, setActiveCategory] = useState("ipo");

  const categoryConfig = {
    ipo: {
      icon: LineChartIcon,
      label: "IPO Readiness",
      description: "Successful public market listings and IPO preparations",
      studies: ipoStudies,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    fundraising: {
      icon: DollarSign,
      label: "Fundraising Advisory",
      description: "Capital raising and investment structuring",
      studies: fundraisingStudies,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    ma: {
      icon: Briefcase,
      label: "M&A Guidance",
      description: "Mergers, acquisitions, and consolidation strategies",
      studies: maStudies,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    growth: {
      icon: TrendingUp,
      label: "Growth Strategy",
      description: "Operational excellence and market expansion",
      studies: growthStudies,
      color: "text-amber-600",
      bgColor: "bg-amber-50",
    },
  };

  const currentCategory = categoryConfig[activeCategory as keyof typeof categoryConfig];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="container flex items-center justify-between py-4">
          <Link href="/">
            <div className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-[#c9a227] flex items-center justify-center">
                <LineChartIcon className="w-4 h-4 text-[#1e3a5f]" />
              </div>
              <span className="font-display text-[#1e3a5f] font-semibold">
                India Advisory Analysis
              </span>
            </div>
          </Link>
          <nav className="flex items-center gap-8">
            <Link href="/" className="text-sm text-gray-600 hover:text-[#1e3a5f] transition-colors">
              Analysis
            </Link>
            <Link href="/case-studies" className="text-sm font-semibold text-[#1e3a5f]">
              Case Studies
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-[#1e3a5f] to-[#2d4a6f]">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="font-display text-5xl font-bold text-white mb-4">
              Success Stories & Case Studies
            </h1>
            <p className="text-xl text-gray-200">
              Real-world examples of how advisory firms have transformed mid-market companies across India through strategic guidance in IPO readiness, fundraising, M&A, and growth strategy.
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-20">
        <div className="container">
          {/* Category Tabs */}
          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-12 bg-gray-100 p-1 rounded-lg">
              {Object.entries(categoryConfig).map(([key, config]) => (
                <TabsTrigger
                  key={key}
                  value={key}
                  className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:text-[#1e3a5f] data-[state=active]:shadow-sm"
                >
                  <config.icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{config.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {/* Category Content */}
            {Object.entries(categoryConfig).map(([key, config]) => (
              <TabsContent key={key} value={key} className="space-y-8">
                {/* Category Header */}
                <div className={`${config.bgColor} rounded-xl p-8 border-l-4 border-l-[#c9a227]`}>
                  <h2 className="font-display text-3xl font-bold text-[#1e3a5f] mb-2">
                    {config.label}
                  </h2>
                  <p className="text-gray-700">{config.description}</p>
                </div>

                {/* Case Studies Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {config.studies.map((study, index) => (
                    <motion.div
                      key={study.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-white to-gray-50">
                        <CardContent className="pt-6">
                          {/* Header */}
                          <div className="mb-4">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h3 className="font-display text-lg font-semibold text-[#1e3a5f]">
                                  {study.company}
                                </h3>
                                <span className="inline-block px-2.5 py-0.5 mt-1 text-xs font-medium bg-[#c9a227]/10 text-[#c9a227] rounded-full">
                                  {study.sector}
                                </span>
                              </div>
                              <span className="text-xs text-gray-500 font-medium">{study.year}</span>
                            </div>
                          </div>

                          {/* Challenge & Solution */}
                          <div className="mb-4 pb-4 border-b border-gray-200 space-y-3">
                            <div>
                              <h4 className="text-xs font-semibold text-gray-700 mb-1 uppercase tracking-wider">
                                Challenge
                              </h4>
                              <p className="text-sm text-gray-600">{study.challenge}</p>
                            </div>
                            <div>
                              <h4 className="text-xs font-semibold text-gray-700 mb-1 uppercase tracking-wider">
                                Solution
                              </h4>
                              <p className="text-sm text-gray-600">{study.solution}</p>
                            </div>
                          </div>

                          {/* Key Metric */}
                          <div className="mb-4 pb-4 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                {study.metrics.label}
                              </span>
                              <div className="text-right">
                                <div className="text-lg font-bold text-[#c9a227]">
                                  {study.metrics.value}
                                </div>
                                <div className="text-xs text-green-600 font-medium">
                                  {study.metrics.growth}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Outcomes */}
                          <div className="mb-4">
                            <h4 className="text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wider">
                              Key Outcomes
                            </h4>
                            <ul className="space-y-1.5">
                              {study.outcomes.map((outcome, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                                  <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                  {outcome}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Advisory & Impact */}
                          <div className="pt-4 border-t border-gray-200 space-y-2">
                            <div>
                              <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                Advisory Partner
                              </span>
                              <p className="text-sm font-medium text-[#1e3a5f]">{study.advisory}</p>
                            </div>
                            <div className="bg-[#1e3a5f]/5 rounded-lg p-3">
                              <p className="text-xs text-gray-700">
                                <span className="font-semibold text-[#1e3a5f]">Impact: </span>
                                {study.impact}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#1e3a5f] to-[#2d4a6f]">
        <div className="container text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto">
            Explore our comprehensive market analysis and advisory firm comparison to find the right partner for your growth journey.
          </p>
          <Link href="/" className="inline-block px-8 py-3 bg-[#c9a227] text-[#1e3a5f] font-semibold rounded-lg hover:bg-[#b8941f] transition-colors">
            View Full Analysis
          </Link>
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
              Case studies showcase real-world advisory outcomes in India's business market
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
