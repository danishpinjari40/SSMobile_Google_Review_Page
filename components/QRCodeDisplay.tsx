import React from 'react';
import QRCode from 'react-qr-code';
import { QRCodeProps } from '../types';

export const QRCodeDisplay: React.FC<QRCodeProps> = ({ url }) => {
  return (
    <div className="group perspective-1000 cursor-pointer w-full h-full">
      <div className="p-3 md:p-4 bg-white rounded-2xl shadow-sm border border-white/50 inline-block relative overflow-hidden transition-all duration-500 ease-out group-hover:scale-105 group-hover:shadow-[0_0_30px_-5px_rgba(66,133,244,0.3)] group-hover:-translate-y-1 w-full h-full flex items-center justify-center">
        <div className="relative z-10 w-full h-full">
          <QRCode
            style={{ height: "100%", width: "100%" }}
            value={url}
            viewBox={`0 0 256 256`}
            level="H"
            fgColor="#1e293b"
            bgColor="#ffffff"
          />
        </div>
        {/* Shine Effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none transform -translate-x-full group-hover:translate-x-full" style={{ transition: 'transform 0.7s ease-in-out' }} />
      </div>
    </div>
  );
};
