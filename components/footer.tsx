"use client";
import React from "react";
import { FlutedGlass } from "@paper-design/shaders-react";
import Link from "next/link";

const companyName = "MakeSell";


const footerLinks = [
{ title: "Produit", links: [{ name: "Chercher", href: "#recherche" }, { name: "Comment ça marche", href: "#comment" }, { name: "Tarifs", href: "#tarifs" }] },
{ title: "Compte", links: [{ name: "Mes contacts", href: "/dashboard" }, { name: "Blog", href: "/blog" }] },
{ title: "Données", links: [{ name: "© OpenStreetMap", href: "https://www.openstreetmap.org/copyright" }] }
];

export default function FooterSection5() {
  return (
    <footer className="w-full bg-white relative overflow-hidden antialiased [font-synthesis:none]">
      {/* Large Stroke Text Section */}
      <div className="relative w-full flex justify-center items-end pt-24 md:pt-32 pb-0 z-0">
        <p aria-hidden="true" className="text-[19vw] md:text-[210px] font-semibold text-transparent [-webkit-text-stroke:1px_rgba(0,0,0,0.4)] leading-[0.75] select-none -mb-4 md:-mb-6 opacity-50">
          {companyName}
        </p>
      </div>

      {/* Blue Panel Section */}
      <div className="relative w-full [--color-primary:#1C76F8] bg-(--color-primary) z-10 min-h-[400px]">
        {/* Background Shader */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <FlutedGlass
            size={0.89}
            shape="lines"
            angle={0}
            distortionShape="prism"
            distortion={0.5}
            shift={0}
            blur={0}
            edges={0.25}
            stretch={0}
            scale={1.11}
            fit="cover"
            highlights={0.1}
            shadows={0.2}
            grainMixer={0.1}
            grainOverlay={0.1}
            colorBack="#00000000"
            colorHighlight="#FFFFFF"
            colorShadow="#000000"
            className="w-full h-full bg-transparent"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 pt-16 md:pt-24 pb-36 flex flex-col lg:flex-row justify-between gap-16 lg:gap-8">

          {/* Left Side */}
          <div className="flex flex-col justify-between max-w-sm w-full">
            <div className="flex flex-col">
              {/* Logo SVG */}
              <img src="/icon.png" alt="" className="mb-3 h-10 w-10 rounded-lg" />
              <h2 className="text-white text-xl md:text-[22px] font-medium leading-tight">
                Trouve le commerce sans site.<br />Montre-lui le sien.
              </h2>
            </div>

            <div className="flex flex-col gap-3 mt-12 lg:mt-auto pt-8">
              
              <p className="font-light text-white/80 text-xs md:text-[13px] mt-1">
                © 2026 {companyName}. Tous droits réservés.
              </p>
            </div>
          </div>

          {/* Right Side - Links */}
          <div className="flex gap-12 md:gap-24 flex-wrap lg:flex-nowrap">
            {footerLinks.map((section) => (
              <div key={section.title} className="flex flex-col gap-5">
                <h3 className="text-white font-semibold text-lg md:text-xl">
                  {section.title}
                </h3>
                <ul className="flex flex-col gap-3 md:gap-4">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-white/70 hover:text-white transition-colors text-sm md:text-[15px] font-medium"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </div>
    </footer>
  );
}
