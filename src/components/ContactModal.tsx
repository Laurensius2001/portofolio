import type { FormEvent } from 'react';
import { X } from 'lucide-react';
import { DEVELOPER_INFO, SERVICES_INDEX } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitted: (message: string) => void;
  defaultService?: string;
}

export default function ContactModal({
  isOpen,
  onClose,
  onSubmitted,
  defaultService
}: ContactModalProps) {
  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    onClose();
    onSubmitted(`Brief sent to ${DEVELOPER_INFO.name}.`);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#101010]/90 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FF4B0B] text-[#101010] max-w-lg w-full border-2 border-[#101010] poster-shadow"
      >
        <div className="px-6 py-4 border-b-[1.5px] border-[#101010] flex items-center justify-between">
          <span className="font-poster font-bold text-lg uppercase">
            NEW PROJECT BRIEF
          </span>
          <button
            onClick={onClose}
            aria-label="Close Modal"
            className="p-1 border border-[#101010] hover:bg-[#101010] hover:text-[#FF4B0B] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4 font-code text-xs">
          <div>
            <label className="block font-bold uppercase mb-1">YOUR NAME</label>
            <input
              type="text"
              required
              placeholder="Alex Morgan"
              className="w-full bg-[#F1EFE8] border-[1.5px] border-[#101010] px-3.5 py-2.5 text-sm text-[#101010] outline-none"
            />
          </div>
          <div>
            <label className="block font-bold uppercase mb-1">EMAIL ADDRESS</label>
            <input
              type="email"
              required
              placeholder="alex@studio.com"
              className="w-full bg-[#F1EFE8] border-[1.5px] border-[#101010] px-3.5 py-2.5 text-sm text-[#101010] outline-none"
            />
          </div>
          <div>
            <label className="block font-bold uppercase mb-1">SERVICE</label>
            <select
              defaultValue={defaultService || SERVICES_INDEX[0].title}
              className="w-full bg-[#F1EFE8] border-[1.5px] border-[#101010] px-3.5 py-2.5 text-sm text-[#101010] outline-none"
            >
              {SERVICES_INDEX.map((s) => (
                <option key={s.number} value={s.title}>
                  {s.number} — {s.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block font-bold uppercase mb-1">PROJECT DETAILS</label>
            <textarea
              rows={3}
              required
              placeholder="Scope, timeline, and goals..."
              className="w-full bg-[#F1EFE8] border-[1.5px] border-[#101010] px-3.5 py-2.5 text-sm text-[#101010] outline-none resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full py-4 bg-[#101010] text-[#F1EFE8] hover:bg-[#FFFFFF] hover:text-[#101010] font-poster font-bold text-xs tracking-[0.18em] uppercase transition-colors cursor-pointer"
          >
            TRANSMIT BRIEF →
          </button>
        </form>
      </div>
    </div>
  );
}
