import { useState, useCallback, useRef } from 'react';
import {
  Send, User, Mail, Phone, MessageSquare, Building2, Loader2,
  CheckCircle2, AlertCircle, Paperclip, Trash2, FileText,
} from 'lucide-react';

const SERVICES = [
  'Foto DNI', 'Revelado Digital', 'Revelado Analógico', 'Gran Formato',
  'Foto Regalo', 'Enmarcaciones', 'Packs de Fotos', 'Otros Servicios',
  'Cámaras Instantáneas',
];

const MAX_FILES = 5;
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_TYPES = [
  'image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/bmp',
  'application/pdf', 'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/plain', 'image/tiff',
];

interface FormState {
  nombre: string;
  apellidos: string;
  empresa: string;
  email: string;
  telefono: string;
  servicio: string;
  mensaje: string;
}

interface FormErrors {
  nombre?: string;
  apellidos?: string;
  email?: string;
  telefono?: string;
  servicio?: string;
  mensaje?: string;
}

interface FilePreview {
  name: string;
  size: number;
  isImage: boolean;
  previewUrl: string;
  base64: string;
}

const EMPTY_FORM: FormState = {
  nombre: '', apellidos: '', empresa: '', email: '', telefono: '', servicio: '', mensaje: '',
};

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function BudgetForm({
  initialService,
  onSubmitted,
  variant = 'modal',
  formOrigen = 'Formulario de presupuesto',
}: {
  initialService?: string;
  onSubmitted?: () => void;
  variant?: 'modal' | 'inline';
  formOrigen?: string;
}) {
  const [form, setForm] = useState<FormState>({ ...EMPTY_FORM, servicio: initialService || '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [files, setFiles] = useState<FilePreview[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [uploadStage, setUploadStage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validate = useCallback((f: FormState): FormErrors => {
    const e: FormErrors = {};
    if (!f.nombre.trim()) e.nombre = 'Introduce tu nombre';
    if (!f.apellidos.trim()) e.apellidos = 'Introduce tus apellidos';
    if (!f.email.trim()) {
      e.email = 'Introduce tu correo electrónico';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
      e.email = 'Correo electrónico no válido';
    }
    if (!f.telefono.trim()) {
      e.telefono = 'Introduce tu teléfono';
    } else if (!/^[0-9+\s\-()]{6,}$/.test(f.telefono)) {
      e.telefono = 'Teléfono no válido';
    }
    if (!f.servicio) e.servicio = 'Selecciona un servicio';
    if (!f.mensaje.trim()) {
      e.mensaje = 'Escribe tu mensaje';
    } else if (f.mensaje.trim().length < 10) {
      e.mensaje = 'El mensaje debe tener al menos 10 caracteres';
    }
    return e;
  }, []);

  const isValid = Object.keys(validate(form)).length === 0;

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;

    setFileError(null);

    for (const file of selected) {
      if (file.size > MAX_FILE_SIZE) {
        setFileError(`"${file.name}" supera el tamaño máximo de 5 MB`);
        if (fileInputRef.current) fileInputRef.current.value = '';
        return;
      }
      if (!ACCEPTED_TYPES.includes(file.type) && file.type !== '') {
        setFileError(`"${file.name}" no es de un formato compatible`);
        if (fileInputRef.current) fileInputRef.current.value = '';
        return;
      }
    }

    if (files.length + selected.length > MAX_FILES) {
      setFileError(`Máximo ${MAX_FILES} archivos`);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    const newPreviews: FilePreview[] = [];
    for (const file of selected) {
      const base64 = await fileToBase64(file);
      newPreviews.push({
        name: file.name,
        size: file.size,
        isImage: file.type.startsWith('image/'),
        previewUrl: URL.createObjectURL(file),
        base64,
      });
    }

    setFiles((prev) => [...prev, ...newPreviews]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeFile = (index: number) => {
    setFiles((prev) => {
      URL.revokeObjectURL(prev[index]?.previewUrl);
      return prev.filter((_, i) => i !== index);
    });
    setFileError(null);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError(false);
    setUploadStage('Preparando envío...');

    try {
      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-budget-email`;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...form,
          formOrigen,
          archivos: files.map((f) => ({
            filename: f.name,
            content: f.base64,
          })),
        }),
      });

      if (!response.ok) throw new Error('Request failed');

      setUploadStage('');
      setSubmitted(true);
      setForm(EMPTY_FORM);
      setFiles([]);

      if (onSubmitted) {
        setTimeout(() => {
          setSubmitted(false);
          onSubmitted();
        }, 2800);
      } else {
        setTimeout(() => setSubmitted(false), 4000);
      }
    } catch {
      setUploadStage('');
      setSubmitError(true);
      setTimeout(() => setSubmitError(false), 6000);
    } finally {
      setSubmitting(false);
    }
  };

  const glassInput = "w-full rounded-xl px-4 py-3 text-sm text-slate-900 bg-white/60 backdrop-blur-sm border border-white/40 transition-all placeholder-slate-400 focus:outline-none focus:bg-white/80 focus:border-slate-300 focus:ring-2 focus:ring-slate-200/50";
  const glassInputError = "w-full rounded-xl px-4 py-3 text-sm text-slate-900 bg-white/60 backdrop-blur-sm border border-red-300/60 transition-all placeholder-slate-400 focus:outline-none focus:bg-white/80 focus:border-red-400 focus:ring-2 focus:ring-red-200/50";
  const labelClass = "text-slate-700 text-xs font-semibold mb-1.5 flex items-center gap-1.5";

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-12 animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-4">
          <CheckCircle2 size={32} className="text-emerald-600" />
        </div>
        <h4 className="text-slate-900 font-bold text-lg mb-2">¡Solicitud enviada!</h4>
        <p className="text-slate-500 text-sm max-w-xs">Gracias por tu interés. Te contactaremos lo antes posible.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {submitError && (
        <div className="flex items-center gap-2 bg-red-50/80 backdrop-blur-sm border border-red-200/60 text-red-700 text-sm rounded-xl px-4 py-3 animate-fade-in">
          <AlertCircle size={18} className="flex-shrink-0" />
          No se pudo enviar la solicitud. Inténtalo de nuevo o llámanos.
        </div>
      )}

      {/* Nombre + Apellidos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>
            <User size={13} className="text-slate-400" /> Nombre <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={form.nombre}
            onChange={(e) => handleChange('nombre', e.target.value)}
            className={errors.nombre ? glassInputError : glassInput}
            placeholder="Tu nombre"
          />
          {errors.nombre && <p className="text-red-500 text-xs mt-1">{errors.nombre}</p>}
        </div>
        <div>
          <label className={labelClass}>
            <User size={13} className="text-slate-400" /> Apellidos <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={form.apellidos}
            onChange={(e) => handleChange('apellidos', e.target.value)}
            className={errors.apellidos ? glassInputError : glassInput}
            placeholder="Tus apellidos"
          />
          {errors.apellidos && <p className="text-red-500 text-xs mt-1">{errors.apellidos}</p>}
        </div>
      </div>

      {/* Empresa (optional) */}
      <div>
        <label className={labelClass}>
          <Building2 size={13} className="text-slate-400" /> Empresa <span className="text-slate-300 text-[10px] font-normal">(opcional)</span>
        </label>
        <input
          type="text"
          value={form.empresa}
          onChange={(e) => handleChange('empresa', e.target.value)}
          className={glassInput}
          placeholder="Nombre de tu empresa (si aplica)"
        />
      </div>

      {/* Email + Teléfono */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>
            <Mail size={13} className="text-slate-400" /> Correo electrónico <span className="text-red-400">*</span>
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className={errors.email ? glassInputError : glassInput}
            placeholder="tu@email.com"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>
        <div>
          <label className={labelClass}>
            <Phone size={13} className="text-slate-400" /> Teléfono <span className="text-red-400">*</span>
          </label>
          <input
            type="tel"
            value={form.telefono}
            onChange={(e) => handleChange('telefono', e.target.value)}
            className={errors.telefono ? glassInputError : glassInput}
            placeholder="Tu teléfono"
          />
          {errors.telefono && <p className="text-red-500 text-xs mt-1">{errors.telefono}</p>}
        </div>
      </div>

      {/* Servicio */}
      <div>
        <label className={labelClass}>
          Servicio de interés <span className="text-red-400">*</span>
        </label>
        <select
          value={form.servicio}
          onChange={(e) => handleChange('servicio', e.target.value)}
          className={`${errors.servicio ? glassInputError : glassInput} cursor-pointer`}
        >
          <option value="">Selecciona un servicio</option>
          {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        {errors.servicio && <p className="text-red-500 text-xs mt-1">{errors.servicio}</p>}
      </div>

      {/* Mensaje */}
      <div>
        <label className={labelClass}>
          <MessageSquare size={13} className="text-slate-400" /> Mensaje <span className="text-red-400">*</span>
        </label>
        <textarea
          rows={variant === 'inline' ? 5 : 4}
          value={form.mensaje}
          onChange={(e) => handleChange('mensaje', e.target.value)}
          className={`${errors.mensaje ? glassInputError : glassInput} resize-none`}
          placeholder="Cuéntanos qué necesitas..."
        />
        {errors.mensaje && <p className="text-red-500 text-xs mt-1">{errors.mensaje}</p>}
      </div>

      {/* File upload */}
      <div>
        <label className={labelClass}>
          <Paperclip size={13} className="text-slate-400" /> Archivos adjuntos <span className="text-slate-300 text-[10px] font-normal">(opcional, máx. {MAX_FILES} archivos · 5 MB)</span>
        </label>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,.pdf,.doc,.docx,.txt,.tif,.tiff"
          onChange={handleFileSelect}
          className="hidden"
          id="file-upload-input"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="w-full flex items-center justify-center gap-2 bg-white/40 backdrop-blur-sm border border-dashed border-slate-300 hover:border-slate-400 hover:bg-white/60 text-slate-500 hover:text-slate-700 text-sm font-medium py-3.5 rounded-xl transition-all"
        >
          <Paperclip size={16} />
          {files.length > 0 ? `${files.length} archivo(s) seleccionado(s)` : 'Haz clic para adjuntar imágenes o documentos'}
        </button>

        {fileError && <p className="text-red-500 text-xs mt-1.5">{fileError}</p>}

        {files.length > 0 && (
          <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {files.map((file, i) => (
              <div
                key={i}
                className="group relative bg-white/60 backdrop-blur-sm border border-white/40 rounded-xl overflow-hidden animate-fade-in"
              >
                <div className="relative aspect-square bg-slate-100 overflow-hidden">
                  {file.isImage ? (
                    <img
                      src={file.previewUrl}
                      alt={file.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <FileText size={28} className="text-slate-400" />
                    </div>
                  )}
                </div>
                <div className="p-2">
                  <p className="text-slate-700 text-[10px] font-semibold truncate leading-tight">{file.name}</p>
                  <p className="text-slate-400 text-[9px] mt-0.5">{formatFileSize(file.size)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeFile(i)}
                  className="absolute top-1.5 right-1.5 w-7 h-7 rounded-lg bg-slate-900/70 hover:bg-red-500 text-white flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 backdrop-blur-sm shadow-md"
                  aria-label={`Eliminar ${file.name}`}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={submitting || !isValid}
        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 text-sm disabled:opacity-40 disabled:cursor-not-allowed premium-btn"
      >
        {submitting ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            {uploadStage || 'Enviando...'}
          </>
        ) : (
          <><Send size={18} /> Enviar solicitud</>
        )
        }
      </button>
      <p className="text-slate-400 text-xs text-center">Sin compromiso · Respuesta en menos de 24h</p>
    </form>
  );
}
