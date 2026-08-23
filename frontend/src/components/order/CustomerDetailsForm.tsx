import React from 'react';
import { CustomerInfo } from '../../types';
import { User, Phone, Mail, FileText, Sparkles } from 'lucide-react';
import { cn } from '../../utils/cn';

interface CustomerDetailsFormProps {
  formData: CustomerInfo;
  errors: { [key: string]: string };
  onChange: (field: keyof CustomerInfo, value: string) => void;
}

export const CustomerDetailsForm: React.FC<CustomerDetailsFormProps> = ({
  formData,
  errors,
  onChange,
}) => {
  const quickNotes = [
    'Less spicy',
    'No onion',
    'Extra coffee froth',
    'Hot packing',
    'Extra chutney',
    'Well done & crispy',
  ];

  const handleAddQuickNote = (note: string) => {
    const current = formData.specialInstructions || '';
    if (!current.includes(note)) {
      const updated = current ? `${current}, ${note}` : note;
      onChange('specialInstructions', updated);
    }
  };

  return (
    <div className="space-y-4 text-cafe-100">
      {/* Customer Name */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-cafe-300 mb-1.5">
          Customer Name <span className="text-copper-400">*</span>
        </label>
        <div className="relative">
          <User className="w-4 h-4 text-copper-400/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            required
            placeholder="Enter your name"
            value={formData.name}
            onChange={e => onChange('name', e.target.value)}
            className={cn(
              'w-full pl-10 pr-4 py-2.5 rounded-xl bg-espresso-950/80 border text-white text-sm placeholder:text-cafe-500 focus:outline-none focus:ring-2 focus:ring-copper-400 transition-colors',
              errors.name ? 'border-red-500 ring-1 ring-red-500/50' : 'border-white/10 focus:border-copper-400'
            )}
          />
        </div>
        {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
      </div>

      {/* Mobile Number */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-cafe-300 mb-1.5">
          Mobile Number (WhatsApp) <span className="text-copper-400">*</span>
        </label>
        <div className="relative flex">
          <div className="flex items-center gap-1 px-3 rounded-l-xl bg-white/5 border border-r-0 border-white/10 text-xs font-mono text-copper-300 shrink-0 select-none">
            <Phone className="w-3.5 h-3.5 text-copper-400" />
            <span>+91</span>
          </div>
          <input
            type="tel"
            required
            maxLength={10}
            placeholder="98765 43210"
            value={formData.phone}
            onChange={e => {
              const val = e.target.value.replace(/[^0-9]/g, '');
              onChange('phone', val);
            }}
            className={cn(
              'w-full px-3.5 py-2.5 rounded-r-xl bg-espresso-950/80 border text-white text-sm font-mono placeholder:text-cafe-500 focus:outline-none focus:ring-2 focus:ring-copper-400 transition-colors',
              errors.phone ? 'border-red-500 ring-1 ring-red-500/50' : 'border-white/10 focus:border-copper-400'
            )}
          />
        </div>
        {errors.phone ? (
          <p className="text-xs text-red-400 mt-1">{errors.phone}</p>
        ) : (
          <p className="text-[11px] text-cafe-400 mt-1 font-light">
            Used to send WhatsApp order verification and kitchen updates.
          </p>
        )}
      </div>

      {/* Optional Email */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-cafe-300 mb-1.5">
          Email Address <span className="text-cafe-500 font-normal lowercase">(optional)</span>
        </label>
        <div className="relative">
          <Mail className="w-4 h-4 text-cafe-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="email"
            placeholder="you@example.com"
            value={formData.email || ''}
            onChange={e => onChange('email', e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-espresso-950/80 border border-white/10 text-white text-sm placeholder:text-cafe-500 focus:outline-none focus:ring-2 focus:ring-copper-400 focus:border-copper-400 transition-colors"
          />
        </div>
      </div>

      {/* Special Instructions */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-cafe-300 flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-copper-400" />
            Special Instructions <span className="text-cafe-500 font-normal lowercase">(optional)</span>
          </label>
          <span className="text-[10px] text-cafe-400">
            {formData.specialInstructions?.length || 0}/150
          </span>
        </div>

        <textarea
          rows={2}
          maxLength={150}
          placeholder="Less spicy / No onion / Extra coffee froth / Separate chutney..."
          value={formData.specialInstructions || ''}
          onChange={e => onChange('specialInstructions', e.target.value)}
          className="w-full px-3.5 py-2 rounded-xl bg-espresso-950/80 border border-white/10 text-white text-sm placeholder:text-cafe-500 focus:outline-none focus:ring-2 focus:ring-copper-400 focus:border-copper-400 transition-colors resize-none"
        />

        {/* Quick Suggestion Chips */}
        <div className="flex flex-wrap items-center gap-1.5 mt-2">
          <span className="text-[10px] text-cafe-400 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-copper-400" /> Quick Add:
          </span>
          {quickNotes.map(note => (
            <button
              key={note}
              type="button"
              onClick={() => handleAddQuickNote(note)}
              className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 hover:bg-copper-500/20 text-cafe-300 hover:text-copper-300 border border-white/10 hover:border-copper-400/40 transition-colors"
            >
              + {note}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
