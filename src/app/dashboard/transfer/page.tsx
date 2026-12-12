"use client";

import { useState } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { useBank } from "@/context/BankContext";
import { AlertCircle, ArrowRight, DollarSign, Lock, ShieldAlert } from "lucide-react";
import Link from "next/link";

export default function TransferPage() {
  const { balance, user } = useBank();
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState<number | "">("");
  const [note, setNote] = useState("");
  const [type, setType] = useState<"internal" | "wire">("internal");
  const [error, setError] = useState("");
  const [showSuspendedModal, setShowSuspendedModal] = useState(false);

  const handleTransferAttempt = (e: React.FormEvent) => {
    e.preventDefault();
    setError(
      "Account Suspended: Your account is currently suspended and outgoing transfers cannot be processed. Please contact Support Concierge to resolve this restriction."
    );
    setShowSuspendedModal(true);
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8 animate-slide-up pb-12">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#2E1A11]">
            Fund Transfer
          </h1>
          <p className="text-sm text-[#6D4C41] mt-1">
            Send money securely to internal PennyWiseTrust accounts or external bank wire destinations.
          </p>
        </div>

        {/* Transfer Mode Selector */}
        <div className="grid grid-cols-2 gap-3 p-1.5 rounded-2xl bg-white border border-[#EADFD5] max-w-md shadow-xs">
          <button
            type="button"
            onClick={() => setType("internal")}
            className={`py-2.5 rounded-xl text-xs font-bold transition-all ${type === "internal"
              ? "bg-[#4E342E] text-white shadow-md shadow-[#4E342E]/25"
              : "text-[#6D4C41] hover:text-[#2E1A11]"
              }`}
          >
            PennyWiseTrust Internal
          </button>
          <button
            type="button"
            onClick={() => setType("wire")}
            className={`py-2.5 rounded-xl text-xs font-bold transition-all ${type === "wire"
              ? "bg-[#4E342E] text-white shadow-md shadow-[#4E342E]/25"
              : "text-[#6D4C41] hover:text-[#2E1A11]"
              }`}
          >
            External / Wire Transfer
          </button>
        </div>

        {/* Transfer Form Card */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#EADFD5] shadow-xs relative overflow-hidden">
          <form onSubmit={handleTransferAttempt} className="space-y-6">
            {error && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3 text-red-700 text-xs font-semibold">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#6D4C41] mb-2">
                {type === "internal" ? "Recipient Account Number" : "Account / IBAN / SWIFT Routing Code"}
              </label>
              <input
                type="text"
                required
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder={type === "internal" ? "e.g. 19570029182" : "e.g. US29PWTR0001928371"}
                className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#EADFD5] text-[#2E1A11] text-sm font-semibold focus:outline-none focus:border-[#4E342E]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-bold text-[#6D4C41]">
                  Transfer Amount (USD)
                </label>
                <span className="text-xs text-[#8D6E63]">
                  Available: <strong className="text-[#4E342E] font-mono">${balance.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
                </span>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8D6E63]">
                  <DollarSign className="w-4 h-4" />
                </div>
                <input
                  type="number"
                  step="any"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value ? Number(e.target.value) : "")}
                  placeholder="0.00"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#EADFD5] text-[#2E1A11] text-sm font-black focus:outline-none focus:border-[#4E342E]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#6D4C41] mb-2">
                Payment Reference / Memo
              </label>
              <textarea
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Optional transfer description..."
                className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#EADFD5] text-[#2E1A11] text-xs focus:outline-none focus:border-[#4E342E]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-[#4E342E] hover:bg-[#3E2723] text-white font-bold text-sm shadow-xl shadow-[#4E342E]/25 transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01]"
            >
              <span>Send Transfer</span>
              <ArrowRight className="w-4 h-4 text-[#D4A373]" />
            </button>
          </form>
        </div>
      </div>

      {/* ACCOUNT SUSPENDED MODAL */}
      {showSuspendedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6 text-center border border-red-200 animate-scale-up">
            <div className="w-16 h-16 rounded-full bg-red-100 text-red-700 flex items-center justify-center mx-auto shadow-inner">
              <ShieldAlert className="w-8 h-8 text-red-600" />
            </div>

            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-red-100 text-red-700 text-[10px] font-black uppercase tracking-wider">
                Transfer Declined
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#2E1A11]">
                Account Suspended
              </h2>
              <p className="text-xs text-[#6D4C41] leading-relaxed">
                Your account is currently suspended due to a security and compliance review. Outgoing transfers and wire transactions have been disabled until verification is completed.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-red-50/70 border border-red-200/80 text-left space-y-2 text-xs">
              <div className="flex items-center gap-2 font-bold text-red-900">
                <Lock className="w-4 h-4 text-red-700" />
                <span>Account Restriction Details:</span>
              </div>
              <ul className="list-disc pl-5 space-y-1 text-red-900/80">
                <li>Status: <strong className="text-red-800">Suspended (Outgoing Transfers Blocked)</strong></li>
                <li>Account Number: <strong className="font-mono text-[#2E1A11]">{user.accountNumber}</strong></li>
                <li>Please contact Support Concierge or visit your nearest PennyWiseTrust branch with valid government ID to restore full access.</li>
              </ul>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Link
                href="/dashboard/tickets"
                className="flex-1 py-3 px-4 rounded-xl bg-[#4E342E] hover:bg-[#3E2723] text-white text-xs font-bold transition-all text-center"
              >
                Contact Support
              </Link>
              <button
                type="button"
                onClick={() => setShowSuspendedModal(false)}
                className="py-3 px-6 rounded-xl bg-gray-200 hover:bg-gray-300 text-gray-800 text-xs font-bold transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
