import { useState, useEffect } from 'react';
import { X, Send } from 'lucide-react';
import BudgetForm from '@/components/BudgetForm';

export default function BudgetModal({
  open,
  onClose,
  initialService,
}: {
  open: boolean;
  onClose: () => void;
  initialService?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    if (open) setFormKey((k) => k + 1);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 animate-fade-in"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-md" />

      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto no-scrollbar rounded-2xl animate-scale-in glass-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 glass-modal-header border-b border-white/30 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center flex-shrink-0 shadow-md">
              <Send size={18} className="text-white" />
            </div>
            <div>
              <h3 className="text-slate-900 font-bold text-base">Solicitar presupuesto</h3>
              <p className="text-slate-500 text-xs">Rellena el formulario y te contactaremos</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100/50 flex items-center justify-center transition-colors flex-shrink-0"
            aria-label="Cerrar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5">
          <BudgetForm
            key={formKey}
            initialService={initialService}
            onSubmitted={onClose}
            variant="modal"
            formOrigen="Formulario popup (presupuesto)"
          />
        </div>
      </div>
    </div>
  );
}
