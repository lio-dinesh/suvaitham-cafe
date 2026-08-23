import React, { useRef, useState } from 'react';
import { QRCodeCanvas, QRCodeSVG } from 'qrcode.react';
import { Download, Check, Copy } from 'lucide-react';
import { Button } from '../ui/Button';

interface QRCodeGeneratorProps {
  value: string;
  orderId: string;
  size?: number;
  includeMargin?: boolean;
  className?: string;
  showActions?: boolean;
}

export const QRCodeGenerator: React.FC<QRCodeGeneratorProps> = ({
  value,
  orderId,
  size = 200,
  includeMargin = true,
  className = '',
  showActions = true,
}) => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    try {
      setDownloading(true);
      const canvas = canvasRef.current?.querySelector('canvas');
      if (!canvas) {
        console.warn('QR Canvas element not found for download');
        return;
      }

      // Create high-res export with white border & label
      const exportCanvas = document.createElement('canvas');
      const padding = 32;
      const labelHeight = 48;
      exportCanvas.width = canvas.width + padding * 2;
      exportCanvas.height = canvas.height + padding * 2 + labelHeight;

      const ctx = exportCanvas.getContext('2d');
      if (!ctx) return;

      // Background
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);

      // Draw QR
      ctx.drawImage(canvas, padding, padding);

      // Add Order ID & Brand text
      ctx.fillStyle = '#1D1714';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`SUVAITHAM CAFÉ • ${orderId}`, exportCanvas.width / 2, exportCanvas.height - 30);
      ctx.font = '11px sans-serif';
      ctx.fillStyle = '#786C65';
      ctx.fillText('Show at counter for verification', exportCanvas.width / 2, exportCanvas.height - 12);

      const dataUrl = exportCanvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `Suvaitham-Order-${orderId}-QR.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (err) {
      console.error('Failed to download QR code:', err);
    } finally {
      setTimeout(() => setDownloading(false), 800);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      setCopied(false);
    }
  };

  return (
    <div className={`flex flex-col items-center gap-3.5 ${className}`}>
      {/* Hidden high-res canvas for downloading */}
      <div ref={canvasRef} className="hidden" aria-hidden="true">
        <QRCodeCanvas
          value={value}
          size={512}
          level="H"
          includeMargin={includeMargin}
          bgColor="#FFFFFF"
          fgColor="#0B0908"
        />
      </div>

      {/* Visible Scannable QR Frame */}
      <div className="relative p-3.5 sm:p-4 rounded-2xl bg-white shadow-2xl shadow-copper-500/10 border-2 border-copper-400/50 group transition-all duration-300 hover:scale-[1.02] hover:border-copper-400">
        <div className="rounded-xl overflow-hidden bg-white p-1">
          <QRCodeSVG
            value={value}
            size={size}
            level="H"
            includeMargin={includeMargin}
            bgColor="#FFFFFF"
            fgColor="#0B0908"
            className="w-full h-auto max-w-[240px] select-none"
          />
        </div>

        {/* Small corner decorative accents */}
        <div className="absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 border-copper-500 rounded-tl" />
        <div className="absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 border-copper-500 rounded-tr" />
        <div className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 border-copper-500 rounded-bl" />
        <div className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 border-copper-500 rounded-br" />
      </div>

      {/* Action Buttons */}
      {showActions && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1 w-full">
          <Button
            variant="outline"
            size="sm"
            onClick={handleDownload}
            disabled={downloading}
            leftIcon={<Download className="w-3.5 h-3.5 text-copper-400" />}
            className="text-xs py-1.5 px-3 border-white/15 hover:border-copper-400/50 bg-white/5"
          >
            {downloading ? 'Saving...' : 'Download QR'}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopyLink}
            leftIcon={
              copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-cafe-300" />
              )
            }
            className="text-xs py-1.5 px-3 text-cafe-300 hover:text-white"
          >
            {copied ? 'Link Copied!' : 'Copy Verification Link'}
          </Button>
        </div>
      )}
    </div>
  );
};
