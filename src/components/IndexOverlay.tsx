import { ArrowUpRight, X } from 'lucide-react';
import { DEVELOPER_INFO } from '../data/portfolioData';

interface IndexOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateSection: (sectionId: string) => void;
  onCopyEmail: () => void;
}

export default function IndexOverlay({
  isOpen,
  onClose,
  onNavigateSection,
  onCopyEmail
}: IndexOverlayProps) {
  if (!isOpen) return null;

  const navItems = [
    { id: 'work', label: 'Selected Works', num: '01' },
    { id: 'about', label: 'About & Stack', num: '02' },
    { id: 'services', label: 'Services Index', num: '03' },
    { id: 'contact', label: 'Start a Project', num: '04' }
  ];

  return (
    <div className="fixed inset-0 z-50 brutalist-grain-bg bg-[#101010] text-[#F1EFE8] px-6 sm:px-14 lg:px-20 py-8 sm:py-10 flex flex-col justify-between">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <span className="font-code text-[11px] sm:text-xs tracking-[0.35em] uppercase text-[#777777]">
          {DEVELOPER_INFO.name.toUpperCase()} — {DEVELOPER_INFO.role}
        </span>
        <button
          onClick={onClose}
          aria-label="Close Navigation Index"
          className="p-2 border border-white/20 hover:border-[#FF4B0B] hover:bg-[#FF4B0B] text-[#F1EFE8] hover:text-[#101010] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Center Asymmetric Index + Right Availability Info */}
      <div className="max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-end my-auto">
        <nav className="lg:col-span-8 flex flex-col">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigateSection(item.id)}
              className="group flex items-baseline justify-between gap-6 text-left border-b border-white/15 py-4 sm:py-5 cursor-pointer"
            >
              <div className="flex items-baseline gap-5 sm:gap-8">
                <span className="font-code text-xs tracking-[0.25em] text-[#FF4B0B]">
                  {item.num}
                </span>
                <span className="font-poster font-bold text-3xl sm:text-5xl lg:text-6xl uppercase tracking-[-0.03em] text-[#F1EFE8] group-hover:text-[#FF4B0B] group-hover:translate-x-3 transition-all duration-300">
                  {item.label}
                </span>
              </div>
              <ArrowUpRight className="w-6 h-6 sm:w-7 sm:h-7 text-[#777777] group-hover:text-[#FF4B0B] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all shrink-0" />
            </button>
          ))}
        </nav>

        {/* Right Column: Direct Contact & Availability */}
        <div className="lg:col-span-4 space-y-3 text-xs border-l-2 border-[#FF4B0B] pl-6">
          <p className="font-code uppercase tracking-[0.25em] text-[#FF4B0B] font-bold">
            DIRECT AVAILABILITY
          </p>
          <p className="text-[#777777] font-code uppercase tracking-wider">
            {DEVELOPER_INFO.location} — REMOTE WORLDWIDE
          </p>
          <button
            onClick={() => {
              onCopyEmail();
              onClose();
            }}
            className="block text-left font-poster font-semibold text-sm text-[#F1EFE8] hover:text-[#FF4B0B] transition-colors cursor-pointer"
          >
            {DEVELOPER_INFO.email}
          </button>
          <a
            href={DEVELOPER_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-code text-[11px] text-[#777777] hover:text-[#F1EFE8] pt-1"
          >
            <span>WHATSAPP: {DEVELOPER_INFO.whatsapp}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#FF4B0B]" />
          </a>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex justify-between items-center font-code text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#777777]">
        <span>WEB DEVELOPER PORTFOLIO</span>
        <span className="text-[#FF4B0B]">©{new Date().getFullYear()} EDITION</span>
      </div>
    </div>
  );
}
