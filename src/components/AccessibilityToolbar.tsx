import React from 'react';
import { Monitor, Smartphone, Type, UserCheck, Users } from 'lucide-react';
import { AppRole } from '../types/gadisku';

interface AccessibilityToolbarProps {
  role: AppRole;
  onRequestRoleChange: (nextRole: AppRole) => void;
  largeText: boolean;
  onToggleLargeText: () => void;
  isPhonePreview: boolean;
  onTogglePhonePreview: () => void;
}

export const AccessibilityToolbar: React.FC<AccessibilityToolbarProps> = ({
  role,
  onRequestRoleChange,
  largeText,
  onToggleLargeText,
  isPhonePreview,
  onTogglePhonePreview,
}) => {
  return (
    <div className="bg-slate-100 border-b border-slate-200">
      <div
        className={`mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 ${
          isPhonePreview ? 'max-w-[390px]' : 'max-w-6xl'
        }`}
      >
        {/* Role Switcher */}
        <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl">
          <button
            type="button"
            onClick={() => onRequestRoleChange('pembeli')}
            className={`min-h-[44px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
              role === 'pembeli'
                ? 'bg-blue-700 text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Sisi Pembeli</span>
          </button>
          <button
            type="button"
            onClick={() => onRequestRoleChange('pengelola')}
            className={`min-h-[44px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
              role === 'pengelola'
                ? 'bg-blue-700 text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <UserCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Sisi Pengelola</span>
          </button>
        </div>

        {/* Accessibility & Screen Size Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLargeText}
            aria-pressed={largeText}
            className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
              largeText
                ? 'bg-blue-50 border-blue-700 text-blue-900 font-semibold'
                : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
            }`}
          >
            <Type className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{largeText ? 'Teks Besar: Aktif' : 'Teks Besar'}</span>
          </button>

          <button
            type="button"
            onClick={onTogglePhonePreview}
            aria-pressed={isPhonePreview}
            className={`hidden lg:inline-flex min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
              isPhonePreview
                ? 'bg-blue-50 border-blue-700 text-blue-900 font-semibold'
                : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
            }`}
          >
            {isPhonePreview ? (
              <>
                <Monitor className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Tampilan Penuh</span>
              </>
            ) : (
              <>
                <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Layar Ponsel (390px)</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
