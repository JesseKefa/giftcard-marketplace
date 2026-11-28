
import Link from "next/link";
import {
  ArrowUpRight,
  Bitcoin,
  Clock3,
  Gift,
  Megaphone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const featuredCards = [
  {
    name: "Amazon Gift Cards",
    category: "Shopping",
    description: "Gift cards for shopping and digital purchases.",
    label: "POPULAR",
    icon: Gift,
  },
  {
    name: "Steam Gift Cards",
    category: "Gaming",
    description: "Add funds to your Steam wallet.",
    label: "GAMING",
    icon: Sparkles,
  },
  {
    name: "Apple Gift Cards",
    category: "Entertainment",
    description: "For apps, subscriptions and Apple services.",
    label: "FEATURED",
    icon: Gift,
  },
  {
    name: "Google Play Cards",
    category: "Digital",
    description: "Discover apps, games and digital content.",
    label: "DIGITAL",
    icon: Gift,
  },
];

const announcements = [
  {
    title: "Welcome to Patrick Stash",
    date: "November 26, 2026",
    category: "Store update",
    description:
      "Welcome to Patrick Stash. Browse our gift card collection, check product availability and stay updated with announcements from the store.",
  },
  {
    title: "Bitcoin payments",
    date: "November 26, 2026",
    category: "Payments",
    description:
      "We're building a simple checkout experience that allows customers to pay for their gift cards using Bitcoin. More payment information will be shared here.",
  },
  {
    title: "Stay connected",
    date: "November 26, 2026",
    category: "Community",
    description:
      "Follow our official Telegram channel for store announcements, updates and important information.",
  },
];

export default function NewsPage() {
  return (
    <div className="space-y-8">
      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-5">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
            <Clock3 size={15} />
            Patrick Time
          </div>
          <h1 className="text-2xl font-bold text-gray-900">News</h1>
        </div>

        <div className="text-sm text-gray-500">
          <Link href="/news" className="hover:text-[#6B9638]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-gray-800">News</span>
        </div>
      </div>

      {/* Featured gift cards */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Featured Gift Cards
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Explore some of the cards available at Patrick Stash.
            </p>
          </div>

          <Link
            href="/gift-cards/option-1"
            className="hidden items-center gap-1 text-sm font-semibold text-[#6B9638] hover:underline sm:flex"
          >
            View all <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {featuredCards.map((card) => {
            const Icon = card.icon;

            return (
              <Link
                href="/gift-cards/option-1"
                key={card.name}
                className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#8FBD56] hover:shadow-md"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf4e5] text-[#6B9638]">
                    <Icon size={24} />
                  </div>
                  <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-bold tracking-wide text-gray-500">
                    {card.label}
                  </span>
                </div>

                <p className="mb-1 text-xs font-medium text-[#6B9638]">
                  {card.category}
                </p>

                <h3 className="font-bold text-gray-900 group-hover:text-[#6B9638]">
                  {card.name}
                </h3>

                <p className="mt-2 min-h-10 text-sm leading-5 text-gray-500">
                  {card.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4 text-sm">
                  <span className="font-medium text-gray-600">
                    Explore card
                  </span>
                  <ArrowUpRight
                    size={17}
                    className="text-gray-400 transition group-hover:text-[#6B9638]"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Store information */}
      <section className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-[#dce8cf] bg-[#f0f6e9] p-5 lg:col-span-2">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-[#6B9638]">
              <Bitcoin size={23} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">
                Pay with Bitcoin
              </h3>
              <p className="mt-1 text-sm leading-6 text-gray-600">
                Patrick Stash is building a straightforward way to purchase
                digital gift cards using Bitcoin.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <ShieldCheck size={22} className="text-[#6B9638]" />
            <h3 className="font-bold text-gray-900">Store information</h3>
          </div>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            Check official announcements for updates about orders, payments
            and store policies.
          </p>
        </div>
      </section>

      {/* News feed */}
      <section>
        <div className="mb-4 flex items-center gap-2">
          <Megaphone size={20} className="text-[#6B9638]" />
          <h2 className="text-lg font-bold text-gray-900">News & Updates</h2>
        </div>

        <div className="space-y-4">
          {announcements.map((announcement) => (
            <article
              key={announcement.title}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-[#edf4e5] px-3 py-1 text-xs font-semibold text-[#638b36]">
                  {announcement.category}
                </span>
                <span className="text-xs text-gray-400">
                  {announcement.date}
                </span>
              </div>

              <h3 className="text-base font-bold text-gray-900">
                {announcement.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                {announcement.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Telegram footer card */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#263b24] p-6 text-white">
        <div>
          <h3 className="font-bold">Don't miss store updates</h3>
          <p className="mt-1 text-sm text-white/70">
            Follow Patrick Stash on Telegram.
          </p>
        </div>

        <a
          href="https://t.me/yourchannel"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#263b24] transition hover:bg-gray-100"
        >
          Join channel
        </a>
      </section>
    </div>
  );
}
