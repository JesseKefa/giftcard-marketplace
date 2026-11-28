
"use client";

import { useState } from "react";
import { Plus, X, Ticket, MessageSquare, Search } from "lucide-react";

type SupportTicket = {
  id: number;
  date: string;
  title: string;
  status: "Open" | "In Progress" | "Resolved" | "Closed";
};

export default function TicketsPage() {
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("General");
  const [search, setSearch] = useState("");

  const filteredTickets = tickets.filter((ticket) =>
    ticket.title.toLowerCase().includes(search.toLowerCase())
  );

  function createTicket(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!title.trim() || !description.trim()) return;

    const newTicket: SupportTicket = {
      id: Date.now(),
      date: new Date().toLocaleDateString("en-GB"),
      title: title.trim(),
      status: "Open",
    };

    setTickets((current) => [newTicket, ...current]);
    setTitle("");
    setDescription("");
    setCategory("General");
    setShowForm(false);
  }

  const statusStyles: Record<SupportTicket["status"], string> = {
    Open: "bg-blue-50 text-blue-700",
    "In Progress": "bg-amber-50 text-amber-700",
    Resolved: "bg-green-50 text-green-700",
    Closed: "bg-gray-100 text-gray-500",
  };

  return (
    <main className="min-h-screen bg-[#f4f5f7] p-5 text-[#252a32]">
      <div className="w-full max-w-5xl space-y-5">

        {/* Page heading */}
        <div>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span>Home</span>
            <span>/</span>
            <span className="text-gray-600">Tickets</span>
          </div>

          <h1 className="mt-3 text-xl font-semibold">Tickets</h1>

          <p className="mt-1 text-xs text-gray-500">
            Raise a complaint or contact support if you experience an issue.
          </p>
        </div>

        {/* Create ticket section */}
        <div className="rounded-lg bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-[#f0f5e9] p-2">
                <MessageSquare size={19} className="text-[#6B9638]" />
              </div>

              <div>
                <h2 className="text-sm font-semibold">
                  Create new ticket
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Tell us about an issue you're experiencing.
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 rounded-md bg-[#6B9638] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#5b812f]"
            >
              <Plus size={15} />
              New Ticket
            </button>
          </div>
        </div>

        {/* Ticket form */}
        {showForm && (
          <div className="rounded-lg bg-white p-5">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-sm font-semibold">
                Submit a complaint
              </h2>

              <button
                onClick={() => setShowForm(false)}
                className="rounded-md p-1 text-gray-400 hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={createTicket} className="space-y-4">

              <div>
                <label className="mb-1.5 block text-xs font-medium">
                  Issue title
                </label>

                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Briefly describe your issue"
                  required
                  maxLength={100}
                  className="w-full rounded-md bg-[#f4f5f7] px-3 py-2.5 text-xs outline-none focus:ring-1 focus:ring-[#6B9638]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium">
                  Category
                </label>

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-md bg-[#f4f5f7] px-3 py-2.5 text-xs outline-none"
                >
                  <option>General</option>
                  <option>Payment Issue</option>
                  <option>Gift Card Issue</option>
                  <option>SOCKS Proxy Issue</option>
                  <option>Account Issue</option>
                  <option>Seller Complaint</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium">
                  Description
                </label>

                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Explain what happened and include any relevant details..."
                  required
                  rows={5}
                  maxLength={2000}
                  className="w-full resize-y rounded-md bg-[#f4f5f7] px-3 py-3 text-xs outline-none focus:ring-1 focus:ring-[#6B9638]"
                />

                <p className="mt-1 text-right text-[10px] text-gray-400">
                  {description.length}/2000
                </p>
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

              <div className="flex flex-wrap justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-md bg-gray-100 px-4 py-2.5 text-xs text-gray-600"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-md bg-[#6B9638] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#5b812f]"
                >
                  Submit Ticket
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Tickets table */}
        <div className="rounded-lg bg-white p-4">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold">My Tickets</h2>
              <p className="mt-1 text-xs text-gray-500">
                Track the status of your submitted complaints.
              </p>
            </div>

            <div className="relative w-full sm:w-52">
              <Search
                size={14}
                className="absolute left-3 top-2.5 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tickets..."
                className="w-full rounded-md bg-[#f4f5f7] py-2 pl-8 pr-3 text-xs outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[450px] text-left text-xs">
              <thead className="border-b border-gray-100 text-gray-500">
                <tr>
                  <th className="px-3 py-3">Date</th>
                  <th className="px-3 py-3">Title</th>
                  <th className="px-3 py-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredTickets.length > 0 ? (
                  filteredTickets.map((ticket) => (
                    <tr
                      key={ticket.id}
                      className="border-b border-gray-50 hover:bg-gray-50"
                    >
                      <td className="px-3 py-3 text-gray-500">
                        {ticket.date}
                      </td>

                      <td className="px-3 py-3 font-medium">
                        {ticket.title}
                      </td>

                      <td className="px-3 py-3">
                        <span
                          className={`rounded px-2 py-1 text-[10px] ${statusStyles[ticket.status]}`}
                        >
                          {ticket.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="py-12 text-center">
                      <Ticket
                        size={24}
                        className="mx-auto mb-2 text-gray-300"
                      />

                      <p className="text-xs font-medium text-gray-500">
                        {search
                          ? "No matching tickets found."
                          : "No tickets raised yet."}
                      </p>

                      <p className="mt-1 text-[10px] text-gray-400">
                        Your submitted complaints will appear here.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-3 text-[10px] text-gray-400">
            {filteredTickets.length} ticket(s)
          </div>
        </div>
      </div>
    </main>
  );
}
