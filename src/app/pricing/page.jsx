"use client";
import React, { useState, useEffect, useMemo } from "react";
import {
  CheckCircleIcon,
  ArrowRightCircleIcon,
  CheckBadgeIcon,
} from "@heroicons/react/24/solid";
import {
  CheckIcon,
  BoltIcon,
  ClockIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
// app/layout.tsx (Next.js 13+)

const plansData = [
  {
    id: "basic",
    name: "Basic Plan",
    description: "Perfect for individuals and small teams starting out.",
    priceMonthly: 10,
    priceAnnual: 96,
    pricePeriodMonthly: "/month",
    pricePeriodAnnual: "/year",
    annualSavingsText: "Save 20%",
    isRecommended: false,
    features: [
      { text: "Up to 5 projects", available: true },
      { text: "Basic analytics", available: true },
      { text: "Email support", available: true },
      { text: "Custom branding", available: false },
    ],
    ctaText: "Choose Basic",
  },
  {
    id: "pro",
    name: "Pro Plan",
    description: "Advanced features for growing teams.",
    priceMonthly: 20,
    priceAnnual: 192,
    pricePeriodMonthly: "/month",
    pricePeriodAnnual: "/year",
    annualSavingsText: "Save 20%",
    isRecommended: true,
    features: [
      { text: "Unlimited projects", available: true },
      { text: "Advanced analytics", available: true },
      { text: "Priority email support", available: true },
      { text: "Custom branding", available: true },
    ],
    ctaText: "Choose Pro",
  },
  {
    id: "premium",
    name: "Premium Plan",
    description: "Complete solution for enterprises.",
    priceMonthly: 50,
    priceAnnual: 480,
    pricePeriodMonthly: "/month",
    pricePeriodAnnual: "/year",
    annualSavingsText: "Save 20%",
    isRecommended: false,
    features: [
      { text: "Everything in Pro", available: true },
      { text: "Dedicated account manager", available: true },
      { text: "24/7 phone support", available: true },
      { text: "Custom integrations", available: true },
    ],
    ctaText: "Choose Premium",
  },
];

const roadmap = [
  {
    name: "Q3 2023",
    description: "Launch core transcription engine",
    status: "complete",
    features: ["Basic transcription", "Web interface"],
  },
  {
    name: "Q4 2023",
    description: "Enhance accuracy and add features",
    status: "complete",
    features: ["Speaker identification", "Summary generation"],
  },
  {
    name: "Q1 2024",
    description: "Expand platform capabilities",
    status: "current",
    features: ["API access", "Bulk processing"],
  },
  {
    name: "Q2 2024",
    description: "Advanced analytics dashboard",
    status: "upcoming",
    features: ["Sentiment analysis", "Content insights"],
  },
];

const services = [
  {
    name: "Basic Transcription",
    description: "Accurate text conversion from your video/audio files",
    features: [
      "Up to 60 minutes of content",
      "90%+ accuracy guarantee",
      "Standard turnaround (24-48 hrs)",
      "Text-only output",
    ],
    price: "$0.10/minute",
    popular: false,
  },
  {
    name: "Advanced Summary",
    description: "AI-powered summaries of your video content",
    features: [
      "Up to 120 minutes of content",
      "Key point extraction",
      "Bullet-point summaries",
      "12-24 hour turnaround",
      "Highlight timestamps",
    ],
    price: "$0.25/minute",
    popular: true,
  },
  {
    name: "Enterprise Solution",
    description: "Custom solutions for large-scale needs",
    features: [
      "Unlimited content length",
      "98%+ accuracy guarantee",
      "Multiple speaker identification",
      "Custom summary formats",
      "API access available",
      "Priority support",
    ],
    price: "Custom pricing",
    popular: false,
  },
];

const PricingPage = () => {
  const initialSelectedPlanId = useMemo(() => {
    return plansData.find((p) => p.isRecommended)?.id || plansData[0].id;
  }, []);

  const [selectedPlanId, setSelectedPlanId] = useState(initialSelectedPlanId);
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [cardsVisible, setCardsVisible] = useState(false);
  const [animateBackground, setAnimateBackground] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCardsVisible(true);
      setAnimateBackground(true);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  const handleSelectPlan = (planId) => {
    setSelectedPlanId(planId);
  };

  const commonSavingText = useMemo(() => {
    const planWithSavings = plansData.find((plan) => plan.annualSavingsText);
    return planWithSavings ? planWithSavings.annualSavingsText : "Save Big";
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 antialiased">
      <header
        className={`relative py-10 sm:py-12 text-white shadow-hero overflow-hidden transition-all duration-1000 ease-in-out ${
          animateBackground
            ? "bg-gradient-to-br from-indigo-800 via-purple-800 to-pink-800"
            : "bg-gradient-to-br from-indigo-700/50 via-purple-700/30 to-pink-700/20"
        }`}
      >
        <div className="absolute inset-0 animate-aurora opacity-70 pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-2xl font-black sm:text-3xl lg:text-4xl tracking-tight text-shadow-lg">
            Find Your Perfect Plan
          </h1>
          <p className="mt-3 text-lg sm:text-xl text-indigo-100 max-w-xl mx-auto">
            Unlock powerful video insights with LightScript. Transparent
            pricing, exceptional value.
          </p>

          <div className="mt-6 flex justify-center">
            <div className="relative flex items-center bg-indigo-900/60 p-1 rounded-xl shadow-xl backdrop-blur-sm">
              <div
                className="absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] h-[calc(100%-6px)] rounded-lg bg-white shadow-2xl transition-transform duration-300 ease-in-out"
                style={{
                  transform:
                    billingCycle === "monthly"
                      ? "translateX(0%)"
                      : "translateX(calc(100% + 6px))",
                }}
              />

              <button
                onClick={() => setBillingCycle("monthly")}
                className={`relative px-3 py-2 sm:px-5 rounded-md text-sm font-semibold z-10 w-1/2 ${
                  billingCycle === "monthly"
                    ? "text-indigo-700"
                    : "text-indigo-100 hover:text-white"
                }`}
              >
                Monthly
              </button>

              <button
                onClick={() => setBillingCycle("annual")}
                className={`relative px-3 py-2 sm:px-5 rounded-md text-sm font-semibold z-10 w-1/2 flex items-center justify-center ${
                  billingCycle === "annual"
                    ? "text-indigo-700"
                    : "text-indigo-100 hover:text-white"
                }`}
              >
                Annually
                {plansData.some((p) => p.annualSavingsText) && (
                  <span
                    className={`ml-2.5 inline-block text-xs font-bold px-2 py-0.5 rounded-full transition-all duration-300 ${
                      billingCycle === "annual"
                        ? "bg-emerald-500 text-white scale-110"
                        : "bg-emerald-200 text-emerald-700 scale-100"
                    }`}
                  >
                    {commonSavingText}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plansData.map((plan, index) => {
            const isSelected = plan.id === selectedPlanId;
            const price =
              billingCycle === "monthly" ? plan.priceMonthly : plan.priceAnnual;
            const pricePeriod =
              billingCycle === "monthly"
                ? plan.pricePeriodMonthly
                : plan.pricePeriodAnnual;
            const monthlyEquivalent =
              billingCycle === "annual"
                ? (plan.priceAnnual / 12).toFixed(0)
                : plan.priceMonthly;

            const cardClasses = `
              relative flex flex-col rounded-2xl bg-white p-6 sm:p-8 shadow-lg
              transition-all duration-500 ease-in-out will-change-transform
              ${
                isSelected
                  ? "ring-2 ring-pink-500 scale-[1.05]"
                  : "hover:scale-[1.03]"
              }
              ${
                cardsVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }
            `;

            return (
              <div
                key={plan.id}
                className={cardClasses}
                onClick={() => handleSelectPlan(plan.id)}
                style={{
                  transitionDelay: cardsVisible ? `${index * 150}ms` : "0ms",
                }}
              >
                {plan.isRecommended && !isSelected && (
                  <div className="absolute top-0 right-0 z-20 overflow-hidden w-28 h-28">
                    <div className="absolute transform rotate-45 bg-gradient-to-br from-pink-500 to-purple-600 text-white text-xs font-semibold uppercase tracking-wider text-center py-1.5 right-[-34px] top-[30px] w-[170px] shadow-md">
                      Most Popular
                    </div>
                  </div>
                )}

                <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">
                  {plan.name}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  {plan.description}
                </p>

                <div className="mb-4">
                  <span className="text-4xl font-black text-slate-900">
                    ${price}
                  </span>
                  <span className="ml-1.5 text-base text-slate-500">
                    {pricePeriod}
                  </span>
                  {billingCycle === "annual" && (
                    <p className="text-sm text-emerald-600 font-semibold mt-1.5">
                      Just ${monthlyEquivalent}/month, billed annually
                    </p>
                  )}
                </div>

                <ul className="mb-6 space-y-3 text-slate-700 text-sm">
                  {plan.features.map((feature, i) => (
                    <li
                      key={i}
                      className={`flex items-start ${
                        !feature.available ? "opacity-70" : ""
                      }`}
                    >
                      <CheckCircleIcon
                        className={`h-5 w-5 mr-3 mt-0.5 shrink-0 ${
                          feature.available
                            ? "text-emerald-500"
                            : "text-slate-400"
                        }`}
                      />
                      <span
                        className={
                          feature.available
                            ? "font-medium"
                            : "line-through text-slate-500"
                        }
                      >
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectPlan(plan.id);
                  }}
                  className={`mt-auto w-full px-6 py-3.5 rounded-lg font-semibold transition-all ${
                    isSelected
                      ? "bg-pink-500 text-white"
                      : plan.isRecommended
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                      : "bg-indigo-600 text-white hover:bg-indigo-700"
                  }`}
                >
                  {isSelected ? (
                    <>
                      <CheckBadgeIcon className="w-5 h-5 mr-2 inline" />
                      Current Plan
                    </>
                  ) : (
                    <>
                      {plan.ctaText}
                      {plan.id !== "premium" && (
                        <ArrowRightCircleIcon className="w-5 h-5 ml-2 inline" />
                      )}
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Roadmap Section */}
        {/* Roadmap Section */}
<section className="py-24 sm:py-32 bg-gradient-to-br from-white via-slate-50 to-white">
  <div className="max-w-7xl mx-auto px-6 lg:px-8">
    <div className="max-w-2xl lg:max-w-none mx-auto text-center mb-16">
      <h2 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 sm:text-5xl transition-colors duration-300 hover:text-pink-600">
        Our Development Roadmap
      </h2>
      <p className="mt-4 text-lg text-gray-600">
        Explore our past achievements and upcoming innovations
      </p>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {roadmap.map((item, idx) => (
        <div
          key={item.name}
          className="group transition-all duration-300 ease-in-out bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transform hover:-translate-y-1 border border-transparent hover:border-pink-500 hover:ring-2 hover:ring-pink-400"
          style={{ transitionDelay: `${idx * 100}ms` }}
        >
          <div className="flex items-center mb-4">
            {item.status === "complete" && (
              <CheckIcon className="h-6 w-6 text-green-500" />
            )}
            {item.status === "current" && (
              <BoltIcon className="h-6 w-6 text-indigo-500 animate-pulse" />
            )}
            {item.status === "upcoming" && (
              <ClockIcon className="h-6 w-6 text-gray-500" />
            )}
            <h3 className="ml-3 text-lg font-semibold text-gray-900 group-hover:text-pink-600 transition-colors duration-300">
              {item.name}
            </h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">{item.description}</p>
          <ul className="text-sm text-gray-500 space-y-2">
            {item.features.map((feature) => (
              <li key={feature} className="flex items-center">
                <CheckIcon className="h-4 w-4 text-indigo-400 mr-2" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </div>
</section>


        {/* Comparison Section */}
        <section className="py-24 sm:py-32 bg-white">
  <div className="max-w-7xl mx-auto px-6 lg:px-8">
    <div className="text-center max-w-2xl mx-auto mb-12">
      <h2 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 sm:text-5xl transition-all duration-300 hover:brightness-110">
        Feature Comparison
      </h2>
      <p className="mt-4 text-lg text-gray-600">
        Compare LightScript services to find the best fit for your workflow.
      </p>
    </div>

    <div className="overflow-x-auto ring-1 ring-gray-200 rounded-xl shadow-2xl">
      <table className="min-w-full bg-white divide-y divide-gray-200 text-sm">
        <thead className="bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 sticky top-0 z-10">
          <tr>
            <th className="sticky left-0 bg-inherit backdrop-blur-lg text-left px-6 py-4 font-bold text-gray-800 border-r border-gray-200 rounded-l-xl">
              Feature
            </th>
            {services.map((s) => (
              <th
                key={s.name}
                className="text-left px-6 py-4 font-semibold text-gray-800 border-l border-gray-100"
              >
                {s.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {[
            ["Input Source", (s) =>
              s.features.some(f => f.toLowerCase().includes("youtube") || f.toLowerCase().includes("video"))
                ? "Audio & Video (Local + YouTube)"
                : "Limited"
            ],
            ["Accuracy", (s) =>
              s.features.find(f => f.includes("%")) || "Standard"
            ],
            ["Turnaround Time", (s) =>
              s.features.find(f => f.toLowerCase().includes("hour")) || "Varies"
            ],
            ["Export Format", (s) =>
              s.features.find(f => f.toLowerCase().includes("output"))?.replace("output", ".txt / .srt") || ".txt / .srt"
            ],
          ].map(([label, getter], rowIdx) => (
            <tr
              key={label}
              className={`transition-all hover:bg-indigo-50/40 ${
                rowIdx % 2 === 0 ? "bg-slate-50/50" : ""
              }`}
            >
              <td className="sticky left-0 bg-inherit backdrop-blur-lg px-6 py-4 font-semibold text-indigo-700 border-r border-gray-200">
                {label}
              </td>
              {services.map((s) => (
                <td key={s.name} className="px-6 py-4 text-gray-700">
                  <div className="flex items-center space-x-2">
                    <CheckCircleIcon className="h-5 w-5 text-emerald-500 shrink-0" />
                    <span>{getter(s)}</span>
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
</section>

      </main>

      <footer className="py-6 sm:py-8 text-center bg-slate-800 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center mb-2">
            <svg
              className="h-5 w-5 text-indigo-400 mr-1"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-base font-medium text-slate-200">
              LightScript Technologies
            </span>
          </div>
          <p>
            &copy; {new Date().getFullYear()} LightScript Technologies. All
            rights reserved.
          </p>
          <p className="text-[10px] mt-1 max-w-md mx-auto">
            Discover the power of clarity with LightScript. Your partner in
            intelligent audio transcription.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default PricingPage;
