import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { CLUB_INFO } from '../data/padelxData';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#111315]/55 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[28px] w-full max-w-md p-6 sm:p-8 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#D4FA53]/60 text-[10px] font-semibold uppercase tracking-wider text-[#111315]">
          Somerset West
        </span>
        <h3
          id="book-modal-title"
          className="mt-3 text-2xl font-medium tracking-tight text-[#111315]"
        >
          Book at PadelX
        </h3>
        <p className="mt-1.5 text-xs text-slate-500">
          {CLUB_INFO.shortAddress} • Daily {CLUB_INFO.hoursShort}
        </p>

        <div className="mt-5 space-y-3">
          <a
            href={CLUB_INFO.website}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-between rounded-2xl bg-[#111315] text-[#D4FA53] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#23272b] transition-colors"
          >
            <span>Book Online on padelx.co.za</span>
            <span aria-hidden="true">↗</span>
          </a>
          <a
            href={CLUB_INFO.phoneHref}
            className="w-full flex items-center justify-between rounded-2xl bg-[#F5F6F7] text-[#111315] px-5 py-3.5 text-xs font-semibold hover:bg-slate-200 transition-colors"
          >
            <span>Call Club: {CLUB_INFO.phoneDisplay}</span>
            <span aria-hidden="true">↗</span>
          </a>
          <a
            href={`mailto:${CLUB_INFO.email}`}
            className="w-full flex items-center justify-between rounded-2xl bg-[#F5F6F7] text-[#111315] px-5 py-3.5 text-xs font-semibold hover:bg-slate-200 transition-colors"
          >
            <span>Email: {CLUB_INFO.email}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-center gap-3">
          <a
            href={CLUB_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-slate-600 hover:text-[#0A5FA8] transition-colors"
          >
            Instagram ↗
          </a>
          <span className="text-slate-300" aria-hidden="true">
            •
          </span>
          <a
            href={CLUB_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-slate-600 hover:text-[#0A5FA8] transition-colors"
          >
            Facebook ↗
          </a>
        </div>
      </div>
    </div>
  );
};
