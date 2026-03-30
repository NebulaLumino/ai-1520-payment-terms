"use client";
import { useState } from "react";

const PAYMENT_TERMS = ["Net 15", "Net 30", "Net 45", "Net 60", "Net 90", "2/10 Net 30", "1/15 Net 45", "COD", "CIA", "Due on Receipt"];
const CASH_POSITIONS = ["Very Strong (30+ months runway)", "Strong (12-30 months)", "Stable (6-12 months)", "Weak (3-6 months)", "Critical (< 3 months)"];
const STRATEGIES = ["Maximize cash retention (pay late)", "Balance vendor relationships and cash", "Pay early for discount optimization", "Strategic supplier partnerships"];

export default function PaymentTermsPage() {
  const [invoiceAmount, setInvoiceAmount] = useState("");
  const [paymentTerms, setPaymentTerms] = useState("Net 30");
  const [invoiceDate, setInvoiceDate] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [earlyPaymentDiscount, setEarlyPaymentDiscount] = useState("");
  const [vendorName, setVendorName] = useState("");
  const [vendorRating, setVendorRating] = useState("Standard - Reliable");
  const [industryAverage, setIndustryAverage] = useState("Net 30");
  const [cashFlowPosition, setCashFlowPosition] = useState("Stable (6-12 months)");
  const [workingCapitalNeeds, setWorkingCapitalNeeds] = useState("Moderate");
  const [strategy, setStrategy] = useState("Balance vendor relationships and cash");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invoiceAmount, paymentTerms, invoiceDate, dueDate, earlyPaymentDiscount, vendorName, vendorRating, industryAverage, cashFlowPosition, workingCapitalNeeds, strategy }),
      });
      const data = await res.json();
      setOutput(data.output || "No output generated.");
    } catch { setOutput("Error generating analysis."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(270deg, 70%, 60%)" }}>AI Payment Terms Calculator</h1>
          <p className="text-gray-400">Optimize payment timing and Net-30 strategies for maximum cash flow</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-gray-200 mb-3">Invoice Details</h2>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Invoice Amount ($)</label>
                  <input type="number" value={invoiceAmount} onChange={(e) => setInvoiceAmount(e.target.value)} placeholder="15000" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Payment Terms</label>
                  <select value={paymentTerms} onChange={(e) => setPaymentTerms(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    {PAYMENT_TERMS.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Invoice Date</label>
                  <input type="date" value={invoiceDate} onChange={(e) => setInvoiceDate(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Due Date</label>
                  <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-400 uppercase tracking-wide">Early Payment Discount (e.g., 2/10)</label>
                <input value={earlyPaymentDiscount} onChange={(e) => setEarlyPaymentDiscount(e.target.value)} placeholder="2/10 Net 30" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-200 mb-3">Vendor & Strategy</h2>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Vendor Name</label>
                  <input value={vendorName} onChange={(e) => setVendorName(e.target.value)} placeholder="Acme Supplies" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Vendor Rating</label>
                  <select value={vendorRating} onChange={(e) => setVendorRating(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    <option>Strategic Partner</option><option>Preferred Supplier</option><option>Standard - Reliable</option><option>New Vendor</option><option>Disputed / On Probation</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Industry Avg Terms</label>
                  <select value={industryAverage} onChange={(e) => setIndustryAverage(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    {PAYMENT_TERMS.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Cash Flow Position</label>
                  <select value={cashFlowPosition} onChange={(e) => setCashFlowPosition(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    {CASH_POSITIONS.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-400 uppercase tracking-wide">Optimization Strategy</label>
                <select value={strategy} onChange={(e) => setStrategy(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm mb-2">
                  {STRATEGIES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-400 uppercase tracking-wide">Working Capital Needs</label>
                <select value={workingCapitalNeeds} onChange={(e) => setWorkingCapitalNeeds(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                  <option>Minimal</option><option>Moderate</option><option>Significant</option><option>Critical</option>
                </select>
              </div>
            </div>

            <button onClick={handleGenerate} disabled={loading} className="w-full py-3 rounded-xl font-semibold text-white transition disabled:opacity-50" style={{ backgroundColor: "hsl(270deg, 70%, 60%)" }}>
              {loading ? "Calculating..." : "Calculate Optimal Payment"}
            </button>
          </div>

          <div>
            {output ? (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-200">Payment Strategy</h2>
                  <button onClick={() => navigator.clipboard.writeText(output)} className="text-xs px-3 py-1 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition">📋 Copy</button>
                </div>
                <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono leading-relaxed">{output}</pre>
              </div>
            ) : (
              <div className="bg-gray-800/40 border border-dashed border-gray-700 rounded-2xl p-12 flex items-center justify-center">
                <p className="text-gray-500 text-center">Your payment strategy analysis will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
