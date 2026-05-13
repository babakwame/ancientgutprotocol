import React from 'react';

export const BotanicalDivider: React.FC<{ className?: string }> = ({ className = "my-8" }) => (
  <div className={`flex items-center justify-center space-x-4 ${className}`}>
    <div className="h-[1px] bg-gradient-to-r from-transparent via-[#c9862a] to-transparent flex-1 opacity-70"></div>
    <div className="text-[#c9862a] flex items-center space-x-2">
      <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
      <span className="text-xs font-cinzel tracking-widest text-[#c9862a] opacity-80">✦ SACRED ✦</span>
      <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
    </div>
    <div className="h-[1px] bg-gradient-to-r from-transparent via-[#c9862a] to-transparent flex-1 opacity-70"></div>
  </div>
);

export const VisualHookBanner: React.FC<{
  emojis: string;
  subtext: string;
  bgDark?: boolean;
}> = ({ emojis, subtext, bgDark = false }) => (
  <div className={`w-full py-10 px-6 rounded-t-xl mb-8 flex flex-col items-center justify-center text-center relative overflow-hidden shadow-inner ${
    bgDark ? 'bg-[#1a3a2a] text-[#f5e6c8]' : 'bg-[#2c2c2c] text-[#f5e6c8]'
  }`}>
    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#c9862a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
    <div className="text-6xl md:text-7xl mb-3 transform hover:scale-110 transition-transform duration-500 select-none">
      {emojis}
    </div>
    <div className="font-cinzel text-xs md:text-sm tracking-[0.3em] uppercase text-[#c9862a] font-semibold z-10">
      {subtext}
    </div>
    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#c9862a] to-transparent"></div>
  </div>
);

export const OriginBadge: React.FC<{ origin: string }> = ({ origin }) => (
  <div className="flex justify-center mb-6">
    <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs md:text-sm font-cinzel font-semibold tracking-wider bg-[#1a3a2a] text-[#c9862a] border border-[#c9862a]/40 shadow-sm">
      <span className="mr-2">🏺</span> {origin}
    </span>
  </div>
);

export const PullQuote: React.FC<{ quote: string; author?: string }> = ({ quote, author }) => (
  <div className="my-8 py-6 px-8 bg-[#1a3a2a]/5 border-l-4 border-[#c9862a] rounded-r-lg shadow-sm relative overflow-hidden">
    <div className="absolute top-2 left-2 text-[#c9862a] opacity-20 text-6xl font-serif pointer-events-none">“</div>
    <p className="text-xl md:text-2xl font-lora italic text-[#1a3a2a] font-medium leading-relaxed relative z-10 text-center">
      "{quote}"
    </p>
    {author && (
      <p className="mt-3 text-right font-cinzel text-sm font-bold tracking-wider text-[#c9862a]">
        — {author}
      </p>
    )}
  </div>
);

export const RecipeCard: React.FC<{
  title: string;
  ingredients: string[];
}> = ({ title, ingredients }) => (
  <div className="bg-[#fdf6e3] border-2 border-[#c9862a] rounded-xl p-6 md:p-8 my-8 shadow-md relative">
    <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-[#c9862a] text-[#1a3a2a] px-4 py-1 rounded text-xs font-cinzel font-bold tracking-widest uppercase shadow">
      Sacred Recipe
    </div>
    <h4 className="font-cinzel text-xl md:text-2xl font-bold text-[#1a3a2a] mb-4 pb-2 border-b border-[#c9862a]/30 flex items-center">
      <span className="mr-3">📜</span> {title}
    </h4>
    <ul className="space-y-3">
      {ingredients.map((ing, idx) => (
        <li key={idx} className="flex items-start text-base md:text-lg font-lora text-[#2c2c2c]">
          <span className="text-[#c9862a] font-bold mr-3 mt-1">•</span>
          <span>{ing}</span>
        </li>
      ))}
    </ul>
  </div>
);

export const WarningCard: React.FC<{ title?: string; text: string }> = ({ title = "Sacred Precaution", text }) => (
  <div className="bg-red-50 border-2 border-red-400 rounded-xl p-6 my-6 shadow-sm flex items-start space-x-4">
    <div className="text-red-500 text-2xl flex-shrink-0 mt-0.5">⚠️</div>
    <div>
      <h5 className="font-cinzel font-bold text-red-800 tracking-wider text-sm md:text-base uppercase mb-1">
        {title}
      </h5>
      <p className="font-lora text-red-900 text-sm md:text-base leading-relaxed">
        {text}
      </p>
    </div>
  </div>
);

export const BenefitGrid: React.FC<{ items: { icon: string; text: string; desc?: string }[] }> = ({ items }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
    {items.map((item, idx) => (
      <div key={idx} className="bg-[#fdf6e3] p-5 rounded-lg border border-[#c9862a]/30 shadow-sm flex items-start space-x-4 hover:border-[#c9862a] transition-colors">
        <span className="text-2xl md:text-3xl flex-shrink-0">{item.icon}</span>
        <div>
          <h6 className="font-cinzel font-bold text-[#1a3a2a] text-base">{item.text}</h6>
          {item.desc && <p className="font-lora text-sm text-[#2c2c2c]/80 mt-1">{item.desc}</p>}
        </div>
      </div>
    ))}
  </div>
);

export const MethodSteps: React.FC<{ steps: { icon?: string; text: string }[] }> = ({ steps }) => (
  <div className="my-6 space-y-4">
    <h4 className="font-cinzel font-bold text-lg md:text-xl text-[#1a3a2a] uppercase tracking-wider mb-4 flex items-center">
      <span className="mr-2">🏺</span> Protocol Method
    </h4>
    {steps.map((step, idx) => (
      <div key={idx} className="flex items-start space-x-4 bg-[#fdf6e3]/60 p-4 rounded-lg border-l-4 border-[#1a3a2a]">
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#1a3a2a] text-[#f5e6c8] flex items-center justify-center font-cinzel font-bold text-sm">
          {idx + 1}
        </div>
        <div className="flex-1 font-lora text-base md:text-lg text-[#2c2c2c] pt-0.5">
          {step.icon && <span className="mr-2">{step.icon}</span>}
          {step.text}
        </div>
      </div>
    ))}
  </div>
);
