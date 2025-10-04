import React, { useState, useEffect } from 'react';

export const Footer: React.FC = () => {
  const [qrCodeUrl, setQrCodeUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const currentUrl = window.location.href;
      // Use a QR code generation API, customizing colors to match the dark theme
      // bgcolor=111827 (gray-900), color=e5e7eb (gray-200)
      setQrCodeUrl(`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(currentUrl)}&bgcolor=111827&color=e5e7eb&qzone=1`);
    }
  }, []);

  return (
    <footer className="bg-transparent mt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-gray-500 flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="text-center sm:text-left">
          <p>&copy; {new Date().getFullYear()} Lama Connect. Data services are provided in partnership with Uganda Telecom.</p>
          <p className="text-sm mt-1">
            This is a conceptual application. Not for commercial use.
          </p>
        </div>
        {qrCodeUrl && (
          <div className="flex-shrink-0 flex flex-col items-center">
            <img src={qrCodeUrl} alt="QR code to test on mobile" width="120" height="120" className="rounded-lg border border-gray-700" />
            <p className="text-xs mt-2 text-gray-400">Scan to test on your phone</p>
          </div>
        )}
      </div>
    </footer>
  );
};