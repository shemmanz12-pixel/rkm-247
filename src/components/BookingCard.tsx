import { useState } from 'react';
import { Phone, Send, MapPin, ShieldCheck, CheckCircle2 } from 'lucide-react';

const BookingCard = () => {
  const [name, setName] = useState('');
  const [postcode, setPostcode] = useState('');
  const [service, setService] = useState('Blocked Outside Drain / Jetting');
  const [notes, setNotes] = useState('');

  // Update WhatsApp number if using a separate business mobile for No2 Drainage Experts
  const targetWhatsApp = '447848969229';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text =
      `*New Quote / Booking Request (No2 Drainage Experts)*\n\n` +
      `*Name:* ${name.trim()}\n` +
      `*Postcode / Area:* ${postcode.trim()}\n` +
      `*Service:* ${service}\n` +
      `*Details:* ${notes.trim() || 'Please call me back with a quote.'}`;

    const waUrl = `https://api.whatsapp.com/send/?phone=${targetWhatsApp}&text=${encodeURIComponent(text)}&type=phone_number&app_absent=0`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-2xl text-slate-900 border border-gray-100 h-full flex flex-col justify-center">
      <div className="text-center mb-5">
        <span className="inline-block text-[11px] font-black uppercase tracking-wider text-[#A6892C] bg-[#A6892C]/10 px-3 py-1 rounded-full mb-2">
          £0 Call-Out • Fixed Upfront Quotes
        </span>
        <h3 className="text-2xl font-black uppercase tracking-tight text-slate-900">
          Request Fast Callback
        </h3>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          Send your postcode and issue for an instant quote or 60–90 min dispatch.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3 text-left">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Drainage Issue</label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#A6892C] focus:outline-none focus:ring-1 focus:ring-[#A6892C]"
          >
            <option value="Blocked Outside Drain / Jetting">Blocked Outside Drain / Water Jetting</option>
            <option value="Internal Blocked Toilet, Sink or Bath">Internal Blocked Toilet, Sink or Bath</option>
            <option value="HD CCTV Drain Survey / Homebuyer Report">HD CCTV Drain Survey / Report</option>
            <option value="Mechanical Root Cutting">Mechanical Drain Root Cutting</option>
            <option value="No-Dig Drain Relining / Patch Repair">No-Dig Drain Relining / Repair</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Your Name *</label>
          <input
            type="text"
            required
            placeholder="e.g. John Smith"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#A6892C] focus:outline-none focus:ring-1 focus:ring-[#A6892C]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Postcode or Village *</label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-[#A6892C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              required
              placeholder="e.g. CV9 1AA or Atherstone"
              value={postcode}
              onChange={(e) => setPostcode(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#A6892C] focus:outline-none focus:ring-1 focus:ring-[#A6892C]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Brief Description</label>
          <textarea
            rows={2}
            placeholder="Tell us what is blocked or if you need a CCTV survey..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full resize-none rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-[#A6892C] focus:outline-none focus:ring-1 focus:ring-[#A6892C]"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#25D366] hover:bg-[#20ba59] text-white font-black text-base py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.98]"
        >
          <Send className="w-4 h-4 fill-white" />
          <span>SEND VIA WHATSAPP</span>
        </button>
      </form>

      <div className="my-4 flex items-center gap-3">
        <div className="h-px bg-slate-200 flex-1" />
        <span className="text-[11px] font-bold uppercase text-slate-400">Or Call 24/7</span>
        <div className="h-px bg-slate-200 flex-1" />
      </div>

      <a
        href="tel:01827802163"
        className="w-full bg-[#A6892C] hover:bg-[#bfa03a] text-slate-950 font-black text-base py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.98]"
      >
        <Phone className="w-4 h-4 fill-slate-950" />
        <span>CALL 01827 802163</span>
      </a>

      <div className="mt-4 flex items-center justify-center gap-4 text-[11px] font-semibold text-slate-500">
        <span className="flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#A6892C]" /> Pay on Completion
        </span>
        <span className="flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-[#A6892C]" /> 28-Day Guarantee
        </span>
      </div>
    </div>
  );
};

export default BookingCard;