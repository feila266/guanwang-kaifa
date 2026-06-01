"use client";

import { useState } from "react";
import { X, ZoomIn } from "lucide-react";

const qualifications = [
  { image: "/certificates/高新技术企业.jpg", title: "高新技术企业", desc: "国家认定" },
  { image: "/certificates/江苏省民营科技企业.jpg", title: "江苏省民营科技企业", desc: "专业化发展路径" },
  { image: "/certificates/环境影响评价.png", title: "环境影响评价资质", desc: "专业资质认证" },
];

export default function QualificationsClient() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
        {qualifications.map((item, i) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setActive(i)}
            className="group bg-white rounded-2xl overflow-hidden border border-gray-border text-center cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
          >
            <div className="relative aspect-[4/3] bg-gray-50 flex items-center justify-center p-4">
              <img
                src={item.image}
                alt={item.title + "证书"}
                className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300 flex items-center justify-center">
                <ZoomIn className="h-8 w-8 text-white opacity-0 group-hover:opacity-80 transition-opacity duration-300" />
              </div>
            </div>
            <figcaption className="p-4">
              <h3 className="text-sm font-bold text-dark leading-tight">{item.title}</h3>
              <p className="text-xs text-dark-light mt-1">{item.desc}</p>
            </figcaption>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setActive(null)}
          onKeyDown={(e) => e.key === "Escape" && setActive(null)}
          role="dialog"
          aria-label="查看证书大图"
        >
          <button
            type="button"
            className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
            onClick={() => setActive(null)}
          >
            <X className="h-8 w-8" />
          </button>
          <img
            src={qualifications[active].image}
            alt={qualifications[active].title + "证书"}
            className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-sm font-medium bg-black/50 rounded-full px-4 py-1.5">
            {qualifications[active].title}
          </p>
        </div>
      )}
    </>
  );
}
