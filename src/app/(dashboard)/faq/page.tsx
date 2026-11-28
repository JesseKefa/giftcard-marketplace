
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Home,
  ChevronRight,
  Plus,
  Minus,
  HelpCircle,
} from "lucide-react";

const faqs = [
  {
    id: 1,
    question: "Do you remove my items on the Cart and Orders pages?",
    answer: [
      "Yes, items are removed automatically.",
      "All items older than 3 days are deleted from your Shopping Cart.",
      "All orders older than 3 months are also deleted.",
      "Tickets and payment records may also be deleted automatically after a certain period.",
      "These measures help protect your security and maintain database performance.",
    ],
  },
];

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<number[]>([1]);

  const toggleFAQ = (id: number) => {
    setOpenItems((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 text-[#252a32]">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-gray-500 mb-5">
        <Link
          href="/news"
          className="flex items-center gap-1 hover:text-[#6B9638]"
        >
          <Home size={13} />
          Home
        </Link>
        <ChevronRight size={13} />
        <span className="text-gray-800">Faq's</span>
      </div>

      {/* Heading */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Faq's</h1>
        <p className="text-sm text-gray-500 mt-1">
          Frequently asked questions and helpful information.
        </p>
      </div>

      {/* FAQ list */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center gap-2">
          <HelpCircle size={19} className="text-[#6B9638]" />
          <h2 className="font-semibold text-sm">Frequently Asked Questions</h2>
        </div>

        {faqs.map((faq) => {
          const isOpen = openItems.includes(faq.id);

          return (
            <div key={faq.id} className="border-b border-gray-100 last:border-0">
              <button
                onClick={() => toggleFAQ(faq.id)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-gray-50 transition"
              >
                <span className="text-sm font-medium">
                  {faq.question}
                </span>

                <span className="shrink-0 text-[#6B9638]">
                  {isOpen ? <Minus size={17} /> : <Plus size={17} />}
                </span>
              </button>

              {isOpen && (
                <div className="px-5 pb-5">
                  <div className="bg-[#f7f9f4] rounded-lg p-4 space-y-2">
                    {faq.answer.map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-xs text-gray-600 leading-5"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
