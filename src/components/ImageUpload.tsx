import { useState, useRef } from 'react';
import { X, ImageIcon } from 'lucide-react';

interface ImageUploadProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  className?: string;
}

// Compress image before converting to base64
function compressImage(file: File, maxWidth: number = 800, quality: number = 0.7): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        
        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }
        
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        
        const compressed = canvas.toDataURL('image/jpeg', quality);
        resolve(compressed);
      };
      img.onerror = reject;
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function ImageUpload({ value, onChange, label, className = '' }: ImageUploadProps) {
  const [preview, setPreview] = useState(value);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('يرجى اختيار ملف صورة');
      return;
    }

    // Max 3MB raw
    if (file.size > 3 * 1024 * 1024) {
      alert('حجم الصورة يجب أن يكون أقل من 3 ميجابايت');
      return;
    }

    setLoading(true);
    try {
      const compressed = await compressImage(file, 600, 0.6);
      // Check compressed size (base64 is ~4/3 of binary)
      const base64Size = Math.round((compressed.length * 3) / 4 / 1024);
      if (base64Size > 500) {
        alert('الصورة كبيرة جداً بعد الضغط. جرب صورة أصغر.');
        setLoading(false);
        return;
      }
      setPreview(compressed);
      onChange(compressed);
    } catch {
      alert('فشل ضغط الصورة');
    }
    setLoading(false);
  };

  const handleClear = () => {
    setPreview('');
    onChange('');
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className={className}>
      <label className="block text-text text-xs font-medium mb-1.5">{label}</label>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
      {loading ? (
        <div className="w-full h-32 border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center gap-2 bg-bg">
          <div className="w-6 h-6 border-2 border-brand border-t-transparent rounded-full animate-spin" />
          <span className="text-text-muted text-xs">جاري ضغط الصورة...</span>
        </div>
      ) : preview ? (
        <div className="relative w-full h-32 rounded-lg overflow-hidden border border-border">
          <img src={preview} alt="Preview" className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={handleClear}
            className="absolute top-2 left-2 w-6 h-6 bg-error text-white rounded-full flex items-center justify-center hover:bg-error/80 transition-colors shadow-md"
          >
            <X size={14} />
          </button>
          {preview.length > 100 && (
            <span className="absolute bottom-1 right-1 text-[10px] bg-black/50 text-white px-1.5 py-0.5 rounded">
              {Math.round(preview.length / 1024)}KB
            </span>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-full h-32 border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center gap-2 hover:border-brand hover:bg-brand/5 transition-colors"
        >
          <ImageIcon size={24} className="text-text-muted" />
          <span className="text-text-muted text-xs">اضغط لرفع صورة</span>
          <span className="text-text-muted/50 text-[10px]">JPEG, PNG - max 3MB</span>
        </button>
      )}
    </div>
  );
}
