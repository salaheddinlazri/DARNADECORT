import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#EAE3DA] py-8 mt-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#6E655E]">
        <span className="font-serif-title font-bold text-[#2C2825]">
          DARNA <span className="text-[#B85D3B]">Décor</span>
        </span>
        <p>© 2026 DARNA Décor — Mini-Projet EST Laâyoune (S3-CDL).</p>
      </div>
    </footer>
  );
}