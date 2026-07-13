import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function CopyButton({ text, className = '', label = '프롬프트 복사' }) {
  const [copied, setCopied] = useState(false);
  const buttonClass = className.includes('btn-') ? className : `btn-primary ${className}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, textarea.value.length);
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <button type="button" onClick={handleCopy} className={buttonClass}>
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      {copied ? '복사 완료!' : label}
    </button>
  );
}
