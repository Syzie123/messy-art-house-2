"use client";

import React from "react";

export function DoodleFrame({ children, className = "", stroke = "#2D2D2D", strokeWidth = 4 }: { children?: React.ReactNode; className?: string; stroke?: string; strokeWidth?: number }) {
  return (
    <div className={`relative ${className}`}>
      <svg className="absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] pointer-events-none" viewBox="0 0 400 300" fill="none" preserveAspectRatio="none">
        <path d="M18,12 C12,8 8,14 10,20 L8,278 C6,286 12,292 20,290 L378,288 C386,290 392,284 390,276 L392,22 C394,14 388,8 380,10 L18,12 Z" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M22,16 C16,14 12,18 14,24 L12,274 C10,280 16,286 24,284 L374,282 C380,284 386,278 384,272 L386,26 C388,20 382,14 376,16 L22,16 Z" stroke={stroke} strokeWidth={strokeWidth * 0.4} strokeLinecap="round" fill="none" opacity="0.25" />
      </svg>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function WobblyFrame({ children, className = "", stroke = "#2D2D2D", strokeWidth = 3.5 }: { children?: React.ReactNode; className?: string; stroke?: string; strokeWidth?: number }) {
  return (
    <div className={`relative ${className}`}>
      <svg className="absolute -inset-1 w-[calc(100%+8px)] h-[calc(100%+8px)] pointer-events-none" viewBox="0 0 400 300" fill="none" preserveAspectRatio="none">
        <path d="M20,8 Q30,4 50,10 Q70,4 90,9 Q110,3 130,8 Q150,4 170,10 Q190,5 210,8 Q230,3 250,9 Q270,5 290,8 Q310,3 330,9 Q350,5 370,8 Q385,10 392,22 Q396,40 392,60 Q396,80 392,100 Q396,120 392,140 Q396,160 392,180 Q396,200 392,220 Q396,240 392,260 Q394,275 382,288 Q370,294 350,290 Q330,296 310,290 Q290,296 270,290 Q250,296 230,290 Q210,296 190,290 Q170,296 150,290 Q130,296 110,290 Q90,296 70,290 Q50,296 30,290 Q14,286 8,272 Q4,255 8,240 Q4,220 8,200 Q4,180 8,160 Q4,140 8,120 Q4,100 8,80 Q4,60 8,40 Q6,22 18,12 Z" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" fill="none" />
      </svg>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function ScallopFrame({ children, className = "", stroke = "#2D2D2D", strokeWidth = 3 }: { children?: React.ReactNode; className?: string; stroke?: string; strokeWidth?: number }) {
  return (
    <div className={`relative ${className}`}>
      <svg className="absolute -inset-3 w-[calc(100%+24px)] h-[calc(100%+24px)] pointer-events-none" viewBox="0 0 300 360" fill="none" preserveAspectRatio="none">
        <path d="M20,8 C30,-2 40,12 50,6 C60,0 70,14 80,6 C90,-2 100,12 110,6 C120,0 130,14 140,6 C150,-2 160,12 170,6 C180,0 190,14 200,6 C210,-2 220,12 230,6 C240,0 250,14 260,6 C270,-2 280,12 288,10 C296,16 298,26 296,36 C300,46 294,56 298,66 C302,76 294,86 298,96 C302,106 294,116 298,126 C302,136 294,146 298,156 C302,166 294,176 298,186 C302,196 294,206 298,216 C302,226 294,236 298,246 C302,256 294,266 298,276 C302,286 294,296 298,306 C302,316 294,326 296,336 C292,346 282,352 272,350 C262,356 252,344 242,350 C232,356 222,344 212,350 C202,356 192,344 182,350 C172,356 162,344 152,350 C142,356 132,344 122,350 C112,356 102,344 92,350 C82,356 72,344 62,350 C52,356 42,344 32,350 C22,356 12,346 6,336 C2,326 6,316 2,306 C-2,296 6,286 2,276 C-2,266 6,256 2,246 C-2,236 6,226 2,216 C-2,206 6,196 2,186 C-2,176 6,166 2,156 C-2,146 6,136 2,126 C-2,116 6,106 2,96 C-2,86 6,76 2,66 C-2,56 6,46 2,36 C-2,26 6,16 12,10 Z" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" fill="none" />
      </svg>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function PolaroidFrame({ children, className = "", stroke = "#2D2D2D" }: { children?: React.ReactNode; className?: string; stroke?: string }) {
  return (
    <div className={`relative ${className}`}>
      <svg className="absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] pointer-events-none" viewBox="0 0 300 360" fill="none" preserveAspectRatio="none">
        <rect x="6" y="6" width="288" height="348" rx="4" stroke={stroke} strokeWidth="4" fill="none" />
        <rect x="12" y="12" width="276" height="336" rx="2" stroke={stroke} strokeWidth="1.5" fill="none" opacity="0.2" />
        <circle cx="18" cy="18" r="4" fill={stroke} opacity="0.4" />
        <circle cx="282" cy="18" r="4" fill={stroke} opacity="0.4" />
        <circle cx="18" cy="342" r="4" fill={stroke} opacity="0.4" />
        <circle cx="282" cy="342" r="4" fill={stroke} opacity="0.4" />
      </svg>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function GalleryFrame({ children, className = "", stroke = "#2D2D2D" }: { children?: React.ReactNode; className?: string; stroke?: string }) {
  return (
    <div className={`relative ${className}`}>
      <svg className="absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] pointer-events-none" viewBox="0 0 400 300" fill="none" preserveAspectRatio="none">
        <rect x="4" y="4" width="392" height="292" rx="3" stroke={stroke} strokeWidth="5" fill="none" />
        <rect x="14" y="14" width="372" height="272" rx="2" stroke={stroke} strokeWidth="2" fill="none" opacity="0.3" />
        <circle cx="14" cy="14" r="5" fill={stroke} opacity="0.5" />
        <circle cx="386" cy="14" r="5" fill={stroke} opacity="0.5" />
        <circle cx="14" cy="286" r="5" fill={stroke} opacity="0.5" />
        <circle cx="386" cy="286" r="5" fill={stroke} opacity="0.5" />
      </svg>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function WavyUnderline({ className = "", color = "#F5B731", width = 200 }: { className?: string; color?: string; width?: number }) {
  return (
    <svg className={className} viewBox={`0 0 ${width} 20`} fill="none" width={width} height="20">
      <path d={`M0,10 Q${width * 0.1},2 ${width * 0.2},10 Q${width * 0.3},18 ${width * 0.4},10 Q${width * 0.5},2 ${width * 0.6},10 Q${width * 0.7},18 ${width * 0.8},10 Q${width * 0.9},2 ${width},10`} stroke={color} strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  );
}
