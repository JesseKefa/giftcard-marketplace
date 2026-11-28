
"use client";

import { useState } from "react";
import {
  Handshake,
  Send,
  X,
  CheckCircle2,
  Info,
} from "lucide-react";

export default function PartnershipPage() {
  const [forum, setForum] = useState("");
  const [nickname, setNickname] = useState("");
  const [source, setSource] = useState("");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [notice, setNotice] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!forum.trim() || !nickname.trim() || !source.trim()) {
      setNotice("Please complete all required fields.");
      return;
    }

    setSubmitted(true);
    setNotice("");
  }

  return (
    <main className="min-h-screen bg-[#f4f5f7] p-5 text-[#252a32]">
      <div className="w-full max-w-4xl space-y-5">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span>Home</span>
          <span>/</span>
          <span className="text-gray-600">Partnership</span>
        </div>

        {/* Heading */}
        <div>
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-[#eaf1e2]">
            <Handshake size={23} className="text-[#6B9638]" />
          </div>

          <h1 className="text-xl font-semibold">Partnership</h1>

          <p className="mt-1 text-xs text-gray-500">
            Interested in working with Patrick Stash? Send us a partnership request.
          </p>
        </div>

        {/* Information */}
        <div className="flex items-start gap-3 rounded-lg bg-white p-4">
          <Info size={17} className="mt-0.5 text-[#6B9638]" />

          <div>
            <h2 className="text-sm font-semibold">
              Become a partner
            </h2>

            <p className="mt-1 text-xs leading-5 text-gray-500">
              We welcome applications from gift card suppliers, vendors
              and other businesses interested in working with our marketplace.
              Tell us a little about your business and how you source your cards.
            </p>
          </div>
        </div>

        {/* Partnership Form */}
        <div className="rounded-lg bg-white p-5">
          <h2 className="mb-5 text-sm font-semibold">
            Send request for Partnership
          </h2>

          {submitted ? (
            <div className="py-8 text-center">
              <CheckCircle2
                size={35}
                className="mx-auto mb-3 text-[#6B9638]"
              />

              <h3 className="text-sm font-semibold">
                Request submitted
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-gray-500">
                Your partnership request has been prepared successfully.
                Backend submission is not connected yet.
              </p>

              <button
                onClick={() => {
                  setSubmitted(false);
                  setForum("");
                  setNickname("");
                  setSource("");
                  setDetails("");
                }}
                className="mt-5 rounded-md bg-[#6B9638] px-5 py-2.5 text-xs font-medium text-white"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Forum */}
              <div>
                <label className="mb-1.5 block text-xs font-medium">
                  Forum <span className="text-red-500">*</span>
                </label>

                <input
                  value={forum}
                  onChange={(e) => setForum(e.target.value)}
                  placeholder="Enter forum or community"
                  required
                  maxLength={100}
                  className="w-full rounded-md bg-[#f4f5f7] px-3 py-2.5 text-xs outline-none focus:ring-1 focus:ring-[#6B9638]"
                />
              </div>

              {/* Nickname */}
              <div>
                <label className="mb-1.5 block text-xs font-medium">
                  Nickname <span className="text-red-500">*</span>
                </label>

                <input
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="Your marketplace username"
                  required
                  maxLength={50}
                  className="w-full rounded-md bg-[#f4f5f7] px-3 py-2.5 text-xs outline-none focus:ring-1 focus:ring-[#6B9638]"
                />
              </div>

              {/* Source of cards */}
              <div>
                <label className="mb-1.5 block text-xs font-medium">
                  Source of cards <span className="text-red-500">*</span>
                </label>

                <textarea
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  placeholder="Describe where you obtain your gift cards and how you source them..."
                  required
                  maxLength={1000}
                  rows={4}
                  className="w-full resize-y rounded-md bg-[#f4f5f7] px-3 py-3 text-xs outline-none focus:ring-1 focus:ring-[#6B9638]"
                />

                <p className="mt-1 text-right text-[10px] text-gray-400">
                  {source.length}/1000
                </p>
              </div>

              {/* Additional information */}
              <div>
                <label className="mb-1.5 block text-xs font-medium">
                  Additional information
                  <span className="ml-1 font-normal text-gray-400">
                    (Optional)
                  </span>
                </label>

                <textarea
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell us about your experience, products or proposed partnership..."
                  maxLength={1500}
                  rows={3}
                  className="w-full resize-y rounded-md bg-[#f4f5f7] px-3 py-3 text-xs outline-none focus:ring-1 focus:ring-[#6B9638]"
                />
              </div>

              {/* CAPTCHA placeholder */}
              <div className="rounded-md border border-gray-100 bg-[#fafafa] p-3">
                <p className="mb-2 text-xs font-medium">
                  Verification
                </p>

                <div className="flex h-12 items-center justify-center rounded bg-white text-sm font-semibold tracking-[5px] text-gray-500">
                  CAPTCHA
                </div>

                <p className="mt-2 text-[10px] text-gray-400">
                  Verification will be connected when backend support is added.
                </p>
              </div>

              {notice && (
                <p className="rounded-md bg-red-50 p-3 text-xs text-red-600">
                  {notice}
                </p>
              )}

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-md bg-[#6B9638] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#5b812f]"
                >
                  <Send size={14} />
                  Send Partnership Request
                </button>
              </div>
            </form>
          )}
        </div>

        <p className="pb-4 text-center text-[10px] text-gray-400">
          Partnership applications are subject to review and approval.
        </p>
      </div>
    </main>
  );
}
