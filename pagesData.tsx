import React from 'react';
import { 
  BotanicalDivider, 
  VisualHookBanner, 
  OriginBadge, 
  PullQuote, 
  RecipeCard, 
  WarningCard, 
  BenefitGrid, 
  MethodSteps 
} from './components/Decorations';

export interface PageData {
  id: number;
  chapterTitle: string;
  render: (onNavigate: (id: number) => void) => React.ReactNode;
}

export const pages: PageData[] = [
  // PAGE 1: COVER
  {
    id: 1,
    chapterTitle: "Visual Cover — Ancient Gut Cleanse Protocol",
    render: (onNavigate) => (
      <div className="min-h-[75vh] flex flex-col justify-between items-center text-center px-4 py-12 bg-[#1a3a2a] rounded-2xl border-4 border-[#c9862a] shadow-2xl relative overflow-hidden my-4">
        <div className="absolute inset-0 bg-[radial-gradient(#c9862a_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none"></div>
        <div className="absolute top-0 left-0 w-32 h-32 border-t-4 border-l-4 border-[#c9862a] rounded-tl-xl opacity-60 m-4 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-32 h-32 border-t-4 border-r-4 border-[#c9862a] rounded-tr-xl opacity-60 m-4 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 border-b-4 border-l-4 border-[#c9862a] rounded-bl-xl opacity-60 m-4 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 border-b-4 border-r-4 border-[#c9862a] rounded-br-xl opacity-60 m-4 pointer-events-none"></div>

        <div className="z-10 w-full pt-8">
          <div className="text-7xl md:text-8xl mb-6 select-none animate-pulse">🌿🏺</div>
          <h3 className="font-cinzel text-xs md:text-sm tracking-[0.4em] text-[#c9862a] uppercase font-bold mb-4">
            Sacred Ancient Manuscript
          </h3>
          <h1 className="font-cinzel text-3xl md:text-5xl lg:text-6xl font-black text-[#f5e6c8] my-6 leading-tight max-w-3xl mx-auto gold-shimmer">
            ANCIENT GUT CLEANSE PROTOCOL
          </h1>
          <BotanicalDivider className="my-6" />
          <p className="font-lora italic text-[#fdf6e3] text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed px-4">
            "Forgotten Remedies of the Ancient World — Restored for Modern Healing."
          </p>
        </div>

        <div className="z-10 my-10">
          <button 
            onClick={() => onNavigate(2)}
            className="px-8 py-4 bg-[#c9862a] hover:bg-[#b07320] text-[#1a3a2a] font-cinzel font-bold text-lg tracking-widest rounded-lg transition-all transform hover:scale-105 shadow-xl border border-[#f5e6c8]/40 cursor-pointer"
          >
            Open Sacred Scroll ➔
          </button>
        </div>

        <div className="z-10 w-full pb-4">
          <div className="h-[1px] w-48 mx-auto bg-[#c9862a] opacity-50 mb-4"></div>
          <p className="font-cinzel text-xs md:text-sm tracking-[0.2em] text-[#c9862a] uppercase font-semibold">
            24 Sacred Protocols | Time-Tested | Naturally Restored
          </p>
        </div>
      </div>
    )
  },

  // PAGE 2: TABLE OF CONTENTS
  {
    id: 2,
    chapterTitle: "Sacred Contents (Index)",
    render: (onNavigate) => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="📜✨" subtext="Table of Sacred Chapters" bgDark={false} />
        
        <div className="text-center mb-8">
          <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-[#1a3a2a]">SACRED CONTENTS</h2>
          <BotanicalDivider />
          <p className="font-lora italic text-base md:text-lg text-[#2c2c2c]">
            Select any ancient restoration below to turn the sacred scroll instantly.
          </p>
        </div>

        <div className="bg-[#fdf6e3] border-2 border-[#c9862a]/40 p-6 md:p-8 rounded-xl shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 font-lora">
            {[
              "Visual Cover",
              "Sacred Contents (Index)",
              "The Ancient Wisdom Introduction",
              "The Gut-Brain Sacred Link",
              "The Salt Water Colon Flush (Protocol I)",
              "Extra Virgin Olive Oil Protocol (Protocol II)",
              "Kidney-Liver-Gut Flush (Protocol III)",
              "Ginger-Lemon-Himalayan Elixir (Protocol IV)",
              "Fennel Seed & Ghee Herbal Tea (Protocol V)",
              "Shankha Prakshalana (Protocol VI)",
              "Triphala — The Three Fruit Miracle",
              "Castor Oil — The Egyptian Purge",
              "Aloe Vera — The Intestinal Healer",
              "Neem — The Parasite Killer",
              "The Ayurvedic Mono-Diet (Kitchari Fast)",
              "Oil Pulling — Oral-Gut Axis Cleanse",
              "Snehapanam — Medicated Ghee Protocol",
              "Fermented Foods across 6 Civilizations",
              "Earthing & Digestion — Walk Barefoot",
              "Fasting — The Universal Ancient Gut Reset",
              "The Complete Morning Protocol Stack",
              "What Ancient Cultures All Agreed On",
              "Modern Science Validates Ancient Wisdom",
              "Final Page — Your Commitment & Pledge"
            ].map((title, idx) => (
              <div 
                key={idx} 
                onClick={() => onNavigate(idx + 1)}
                className="flex items-baseline justify-between p-2 rounded hover:bg-[#c9862a]/15 cursor-pointer transition-colors group"
              >
                <span className="font-cinzel font-bold text-[#c9862a] w-10 text-right pr-2">
                  {idx + 1 === 1 ? "I" : idx + 1 === 2 ? "II" : idx + 1 === 3 ? "III" : idx + 1 === 4 ? "IV" : idx + 1 === 5 ? "V" : idx + 1 === 6 ? "VI" : idx + 1 === 7 ? "VII" : idx + 1 === 8 ? "VIII" : idx + 1 === 9 ? "IX" : idx + 1 === 10 ? "X" : idx + 1 === 11 ? "XI" : idx + 1 === 12 ? "XII" : idx + 1 === 13 ? "XIII" : idx + 1 === 14 ? "XIV" : idx + 1 === 15 ? "XV" : idx + 1 === 16 ? "XVI" : idx + 1 === 17 ? "XVII" : idx + 1 === 18 ? "XVIII" : idx + 1 === 19 ? "XIX" : idx + 1 === 20 ? "XX" : idx + 1 === 21 ? "XXI" : idx + 1 === 22 ? "XXII" : idx + 1 === 23 ? "XXIII" : "XXIV"}.
                </span>
                <span className="text-[#1a3a2a] group-hover:text-[#c9862a] group-hover:font-semibold flex-1 pr-2 truncate">
                  {title}
                </span>
                <span className="text-xs font-cinzel text-[#c9862a] border-b border-dotted border-[#c9862a] flex-1 mx-2 hidden sm:inline"></span>
                <span className="font-cinzel font-bold text-[#1a3a2a]">
                  pg. {idx + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  },

  // PAGE 3: INTRODUCTION
  {
    id: 3,
    chapterTitle: "The Ancient Wisdom Introduction",
    render: () => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="🌍🏛️" subtext="Ancient Civilizations & Great Healers" bgDark={false} />
        
        <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-[#1a3a2a] text-center mb-4">
          Why Ancient Civilizations Never Had Gut Disease
        </h2>
        <OriginBadge origin="Ayurveda | Egypt | Greece | China" />

        <div className="font-lora text-lg leading-relaxed text-[#2c2c2c] space-y-6">
          <p>
            Across millennia, long before the rise of modern pharmaceuticals, the world's most brilliant medical traditions—from the sages of Ayurveda and the master physicians of Ancient Egypt to Traditional Chinese Medicine and the Hippocratic school of Greece—all arrived at one undeniable revelation: <strong>the gut is the sacred root of human vitality</strong>.
          </p>

          <PullQuote quote="All disease begins in the gut." author="Hippocrates, 400 BC" />

          <p>
            Ancient healers understood that when the digestive fire (known in Ayurveda as <em>Agni</em>) burns brightly, the body transforms food into pure energy. However, when digestion is weak, undigested matter ferments, creating a toxic sludge known as <em>Ama</em>. This toxic buildup accumulates along the intestinal lining, suffocating beneficial microbes and seeping into the bloodstream.
          </p>

          <div className="bg-[#fdf6e3] p-6 rounded-lg border-l-4 border-[#1a3a2a] my-6 shadow-sm">
            <h4 className="font-cinzel font-bold text-xl text-[#1a3a2a] mb-2">The Fall of the Modern Microbiome</h4>
            <p className="text-base text-[#2c2c2c]">
              Today's ultra-processed diet, chemical additives, chronic stress, and overuse of antibiotics have effectively carpet-bombed our natural inner ecosystem. We have disconnected from the dirt, the herbs, and the seasonal rhythms that sustained our ancestors for 5,000+ years.
            </p>
          </div>

          <div className="bg-[#1a3a2a] text-[#f5e6c8] p-8 rounded-xl text-center shadow-lg my-8 border-2 border-[#c9862a]">
            <span className="text-4xl mb-2 block">✨</span>
            <p className="font-cinzel text-xl md:text-2xl font-bold uppercase tracking-wider text-[#c9862a] mb-2">
              "A clean gut = a clean mind."
            </p>
            <p className="font-lora italic text-base md:text-lg">
              This was universal ancient law. To purify the thoughts, one had to first purify the colon.
            </p>
          </div>
        </div>
      </div>
    )
  },

  // PAGE 4: GUT BRAIN CONNECTION
  {
    id: 4,
    chapterTitle: "The Gut-Brain Sacred Link",
    render: () => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="🧠🌿" subtext="The Second Brain & The Vagus Nerve" bgDark={false} />
        
        <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-[#1a3a2a] text-center mb-4">
          Your Second Brain — The Gut-Mind Sacred Link
        </h2>
        <OriginBadge origin="Ancient Yogic Science & Modern Neurology" />

        <div className="font-lora text-lg leading-relaxed text-[#2c2c2c] space-y-6">
          <p>
            Modern neuroscience recently discovered the Enteric Nervous System—over 100 million neurons lining your gastrointestinal tract, communicating directly with your brain via the wandering <strong>Vagus Nerve</strong>. But ancient yogic masters knew this connection over 3,000 years ago.
          </p>

          <PullQuote 
            quote="In Indian Ayurvedic and yogic systems — whatever psychological problem you have, the first step is always: PURGE. Clean the colon. Everything should be cleaned from stomach until water comes out as it went in." 
            author="Ancient Medical Script"
          />

          <p>
            When you are constipated or bloated, toxic gases and stagnant waste trigger systemic inflammation. This distress signal travels directly up the vagus nerve to the brain, manifesting as brain fog, anxiety, sleepless nights, and emotional instability.
          </p>

          <div className="bg-[#fdf6e3] border-2 border-[#c9862a] rounded-xl p-6 my-8 shadow-md">
            <h4 className="font-cinzel font-bold text-xl md:text-2xl text-[#1a3a2a] mb-6 text-center border-b pb-3 border-[#c9862a]/30">
              What Ayurveda Says vs What Modern Science Confirms
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-5 rounded-lg border border-[#c9862a]/30 shadow-sm">
                <div className="flex items-center space-x-2 text-[#c9862a] font-cinzel font-bold text-lg mb-2">
                  <span>📜</span>
                  <span>Ancient Ayurvedic Law</span>
                </div>
                <p className="text-sm md:text-base font-lora text-[#2c2c2c]">
                  "When Ama (toxins) blocks the colon channels, Prana (life force) cannot flow to the crown. Mental disturbances arise from an unclean lower bowel."
                </p>
              </div>

              <div className="bg-white p-5 rounded-lg border border-[#c9862a]/30 shadow-sm">
                <div className="flex items-center space-x-2 text-[#1a3a2a] font-cinzel font-bold text-lg mb-2">
                  <span>🔬</span>
                  <span>Modern Neurology</span>
                </div>
                <p className="text-sm md:text-base font-lora text-[#2c2c2c]">
                  "Over 90% of serotonin (the mood hormone) and 50% of dopamine are synthesized in the gut. Gut dysbiosis directly alters neurotransmitter production."
                </p>
              </div>
            </div>
          </div>

          <div className="text-center p-6 bg-[#1a3a2a]/5 rounded-xl border border-[#c9862a]/30">
            <p className="font-cinzel font-bold text-xl text-[#1a3a2a]">
              "You cannot have a balanced mind in a toxic colon."
            </p>
          </div>
        </div>
      </div>
    )
  },

  // PAGE 5: SALT FLUSH
  {
    id: 5,
    chapterTitle: "The Salt Water Colon Flush (Protocol I)",
    render: () => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="🧂💧" subtext="Morning Flush Protocol #1" bgDark={false} />
        
        <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-[#1a3a2a] text-center mb-2">
          The Sacred Salt Flush — Protocol I
        </h2>
        <p className="font-lora italic text-center text-[#2c2c2c]/80 mb-4">
          Used since Ancient Egypt and Ayurveda's Shankha Prakshalana
        </p>
        <OriginBadge origin="🏺 Egypt | India | 3000+ Years" />

        <div className="font-lora text-lg leading-relaxed text-[#2c2c2c] space-y-6">
          <p>
            This ancient morning ritual utilizes the natural osmotic pressure of unrefined salt to draw water into the colon, loosening impacted fecal matter and washing the digestive tract from stomach to exit without stripping beneficial microflora.
          </p>

          <RecipeCard 
            title="Sacred Ingredients" 
            ingredients={[
              "2 teaspoons Himalayan Pink Salt OR pure unrefined Sea Salt",
              "1 glass warm water (approx. 8 oz)"
            ]} 
          />

          <MethodSteps 
            steps={[
              { icon: "🌅", text: "Take on a completely empty stomach, first thing in the morning." },
              { icon: "💧", text: "Drink quickly — do not sip slowly. Rapid ingestion triggers the flush." },
              { icon: "⏱️", text: "Wait 5 to 10 minutes while resting or performing light stretching." },
              { icon: "✨", text: "\"In a few minutes, you're going to feel like a million bucks!\"" }
            ]} 
          />

          <div className="bg-[#1a3a2a] text-[#f5e6c8] p-6 rounded-xl my-6 border-l-4 border-[#c9862a] shadow-md">
            <h4 className="font-cinzel font-bold text-xl text-[#c9862a] mb-2 flex items-center">
              <span className="mr-2">💡</span> Why It Works
            </h4>
            <p className="text-base font-lora">
              The salinity matches your body's natural specific gravity, preventing the kidneys from absorbing the liquid. Instead, it rushes through the intestinal tract, stimulating peristalsis, dissolving old mucosal plaque, and resetting gut motility.
            </p>
          </div>

          <WarningCard text="Not recommended for individuals with high blood pressure, severe kidney conditions, or edema. Always consult your qualified healthcare practitioner before performing salt flushes." />
        </div>
      </div>
    )
  },

  // PAGE 6: OLIVE OIL PROTOCOL
  {
    id: 6,
    chapterTitle: "Extra Virgin Olive Oil Protocol (Protocol II)",
    render: () => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="🫒🌿" subtext="Morning Flush Protocol #2" bgDark={false} />
        
        <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-[#1a3a2a] text-center mb-2">
          Liquid Gold for Your Colon — Protocol II
        </h2>
        <p className="font-lora italic text-center text-[#2c2c2c]/80 mb-4">
          Mediterranean & Egyptian Ancient Remedy
        </p>
        <OriginBadge origin="🏺 Ancient Greece | Egypt | Rome" />

        <div className="font-lora text-lg leading-relaxed text-[#2c2c2c] space-y-6">
          <p>
            Are you bloated, cramping, and constipated? Ancient Mediterranean healers prescribed pure cold-pressed olive oil taken neat upon waking to soothe dry, inflamed intestinal tracts.
          </p>

          <RecipeCard 
            title="Sacred Ingredients" 
            ingredients={[
              "1 tablespoon Cold-Pressed Extra Virgin Olive Oil (high polyphenol)",
              "Optional: Fresh squeeze of lemon juice to assist liver assimilation"
            ]} 
          />

          <MethodSteps 
            steps={[
              { icon: "🌅", text: "Take on an empty stomach, first thing in the morning." },
              { icon: "🥄", text: "Swallow 1 tablespoon straight (or mixed with lemon juice)." },
              { icon: "⏱️", text: "Wait 20 minutes before consuming food or warm beverages." },
              { icon: "💛", text: "\"This will lubricate your colon, and your body's going to love it!\"" }
            ]} 
          />

          <div className="bg-[#fdf6e3] border-2 border-[#c9862a] p-6 rounded-xl my-6 shadow-sm">
            <h4 className="font-cinzel font-bold text-xl text-[#1a3a2a] mb-2 flex items-center">
              <span className="mr-2">🌿</span> Why It Works
            </h4>
            <p className="text-base font-lora text-[#2c2c2c]">
              High-quality olive oil acts as a gentle, non-irritating lubricant. It triggers the release of bile from the gallbladder, which helps emulsify fats, softens hardened stool, and provides potent anti-inflammatory polyphenols directly to damaged gut mucosa.
            </p>
          </div>

          <div className="bg-[#1a3a2a]/5 border border-[#c9862a]/40 p-6 rounded-xl text-center italic">
            <span className="text-2xl mb-1 block text-[#c9862a]">📜</span>
            <p className="font-lora text-[#1a3a2a] text-base md:text-lg font-medium">
              "Ancient Greeks called olive oil 'liquid gold' and used it medicinally for constipation, liver decongestion, and total gut purification."
            </p>
          </div>
        </div>
      </div>
    )
  },

  // PAGE 7: 4-INGREDIENT FLUSH
  {
    id: 7,
    chapterTitle: "Kidney-Liver-Gut Flush (Protocol III)",
    render: () => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="🍋🫐💧" subtext="Dr. Rob's Ancient-Inspired Modern Elixir" bgDark={false} />
        
        <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-[#1a3a2a] text-center mb-2">
          The Ultimate Organ Flush Drink — Protocol III
        </h2>
        <p className="font-lora italic text-center text-[#2c2c2c]/80 mb-4">
          A 4-Ingredient Elixir That Flushes Kidneys, Liver & Gut
        </p>
        <OriginBadge origin="Ancient Wisdom Meets Clinical Validation" />

        <div className="font-lora text-lg leading-relaxed text-[#2c2c2c] space-y-6">
          <p>
            This master elixir combines four powerful natural acids and enzymes to simultaneously detoxify the renal system, stimulate liver bile flow, and re-acidify the colon for optimal microbiome balance.
          </p>

          <RecipeCard 
            title="Elixir Formulation" 
            ingredients={[
              "2 oz Organic Unsweetened Cranberry Juice (100% pure, no sugar added)",
              "1 tablespoon raw Apple Cider Vinegar (with the mother)",
              "½ Fresh Lemon — juice AND the complete rind/peel",
              "4 oz filtered warm or room-temperature water"
            ]} 
          />

          <MethodSteps 
            steps={[
              { icon: "🫐", text: "Pour about 2 ounces of unsweetened cranberry juice into your favorite glass." },
              { icon: "🍎", text: "Add 1 tablespoon of raw apple cider vinegar." },
              { icon: "🍋", text: "Take the lemon rind and peel and add them directly to the drink (contains 10x more nutrients)." },
              { icon: "🍋", text: "Quarter the lemon and squeeze all the fresh juice right into the glass." },
              { icon: "💧", text: "Add about 4 ounces of water and stir thoroughly." },
              { icon: "💚", text: "\"Give it to the person you love the most — let's keep our body healthy!\"" }
            ]} 
          />

          <h4 className="font-cinzel font-bold text-xl text-[#1a3a2a] mt-8 mb-4 text-center">
            The 4 Pillars of Purification
          </h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
            <div className="bg-[#fdf6e3] p-4 rounded-lg border border-[#c9862a]/40 shadow-sm flex flex-col items-center text-center">
              <span className="text-3xl mb-2">🫐</span>
              <h5 className="font-cinzel font-bold text-sm text-[#1a3a2a] mb-1">Cranberry Juice</h5>
              <p className="text-xs text-[#2c2c2c]/80">Potent antimicrobial and natural detoxifier that flushes kidney tubules.</p>
            </div>

            <div className="bg-[#fdf6e3] p-4 rounded-lg border border-[#c9862a]/40 shadow-sm flex flex-col items-center text-center">
              <span className="text-3xl mb-2">🍎</span>
              <h5 className="font-cinzel font-bold text-sm text-[#1a3a2a] mb-1">Apple Cider Vinegar</h5>
              <p className="text-xs text-[#2c2c2c]/80">Excellent acidifier for the gut lining, combating harmful alkaline pathogens.</p>
            </div>

            <div className="bg-[#fdf6e3] p-4 rounded-lg border border-[#c9862a]/40 shadow-sm flex flex-col items-center text-center">
              <span className="text-3xl mb-2">🍋</span>
              <h5 className="font-cinzel font-bold text-sm text-[#1a3a2a] mb-1">Lemon Rind & Peel</h5>
              <p className="text-xs text-[#2c2c2c]/80">Provides 10x more bioflavonoids and essential oils than juice alone.</p>
            </div>

            <div className="bg-[#fdf6e3] p-4 rounded-lg border border-[#c9862a]/40 shadow-sm flex flex-col items-center text-center">
              <span className="text-3xl mb-2">💧</span>
              <h5 className="font-cinzel font-bold text-sm text-[#1a3a2a] mb-1">Filtered Water</h5>
              <p className="text-xs text-[#2c2c2c]/80">Carries dissolved metabolic waste smoothly out of the excretory channels.</p>
            </div>
          </div>

          <div className="bg-[#1a3a2a] text-[#f5e6c8] p-6 rounded-xl my-6 border border-[#c9862a] shadow-md">
            <h4 className="font-cinzel font-bold text-lg text-[#c9862a] mb-2">🔬 Critical Science Note</h4>
            <p className="text-sm md:text-base font-lora">
              "Remember, clinical studies show that the more alkaline your colon is, the higher your incidence of colon cancer. Apple Cider Vinegar provides the essential organic acids required to restore the protective acidic shield of your large intestine."
            </p>
          </div>
        </div>
      </div>
    )
  },

  // PAGE 8: GINGER LEMON HIMALAYAN ELIXIR
  {
    id: 8,
    chapterTitle: "Ginger-Lemon-Himalayan Elixir (Protocol IV)",
    render: () => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="🫚🍋🧂" subtext="Ayurvedic Digestive Igniter — Activates Agni" bgDark={false} />
        
        <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-[#1a3a2a] text-center mb-2">
          The Ancient Morning Fire Drink — Protocol IV
        </h2>
        <p className="font-lora italic text-center text-[#2c2c2c]/80 mb-4">
          Ignite Your Metabolic Thermogenesis First Thing in the Morning
        </p>
        <OriginBadge origin="🏺 Ayurveda | Himalayan Traditional Medicine" />

        <div className="font-lora text-lg leading-relaxed text-[#2c2c2c] space-y-6">
          <p>
            To clear out stagnant bad bacteria and burn cellular fat, you must activate <em>Agni</em> (your internal digestive fire). This blended raw elixir combines the antioxidant power of lemon pith with the warming thermogenesis of fresh ginger root.
          </p>

          <RecipeCard 
            title="Elixir Formulation" 
            ingredients={[
              "1 cup pure filtered water",
              "½ fresh lemon (Keep the white pith attached — rich in powerful antioxidants)",
              "Fresh ginger root (thumb-sized slice or larger, according to taste)",
              "2 to 3 dashes of Himalayan Pink Salt"
            ]} 
          />

          <MethodSteps 
            steps={[
              { icon: "🧊", text: "Add 1 cup of filtered water into your high-speed blender." },
              { icon: "🍋", text: "Take half a lemon with the white pith intact and place inside." },
              { icon: "🫚", text: "Slice your thumb-sized piece of fresh ginger and drop it in." },
              { icon: "🧂", text: "Add a couple dashes of mineral-rich Himalayan pink salt." },
              { icon: "🌀", text: "Blend thoroughly until completely liquefied and smooth." },
              { icon: "🌅", text: "Drink first thing in the morning on an empty stomach — your body will love you!" }
            ]} 
          />

          <h4 className="font-cinzel font-bold text-xl text-[#1a3a2a] mt-8 mb-4 text-center">
            What Will This Elixir Do For You?
          </h4>

          <BenefitGrid 
            items={[
              { icon: "🔥", text: "Thermogenesis Activation", desc: "Works as a potent metabolic booster to help you burn stubborn fat." },
              { icon: "🦠", text: "Flushes Liver & Bile", desc: "Signals the liver to produce fresh bile needed to clean out the digestive tract." },
              { icon: "💪", text: "Boosts Immune Function", desc: "High bioflavonoids and vitamin C from the pith strengthen cellular defenses." },
              { icon: "💧", text: "Deep Cellular Hydration", desc: "Himalayan trace minerals pull water directly into dehydrated cells." },
              { icon: "🧠", text: "Reduces Stress Hormones", desc: "Alkalizing minerals balance cortisol and soothe irritated nervous pathways." },
              { icon: "⚡", text: "Lowers Uric Acid", desc: "Fights systemic joint inflammation and purges acidic crystal buildup." },
              { icon: "🛡️", text: "Kills Bad Bacteria", desc: "Gingerols provide excellent antimicrobial action against gut pathogens." },
              { icon: "🌿", text: "Starts Digestive Systems", desc: "Wakes up sluggish morning peristalsis instantly." }
            ]} 
          />
        </div>
      </div>
    )
  },

  // PAGE 9: FENNEL SEED & GHEE TEA
  {
    id: 9,
    chapterTitle: "Fennel Seed & GHEE Herbal Tea (Protocol V)",
    render: () => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="🌱🫖" subtext="Daily Ayurvedic Digestive Tea" bgDark={false} />
        
        <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-[#1a3a2a] text-center mb-2">
          The Yogic Bowel Tea — Protocol V
        </h2>
        <p className="font-lora italic text-center text-[#2c2c2c]/80 mb-4">
          Safe, Gentle & Highly Effective for Daily Morning Elimination
        </p>
        <OriginBadge origin="🏺 Ancient India | Rome | Egypt (3000+ Years)" />

        <div className="font-lora text-lg leading-relaxed text-[#2c2c2c] space-y-6">
          <p>
            Harsh laxatives like senna or isabgol should only be taken occasionally. However, for daily proper bowel movement in the morning without creating dependency, ancient yogic traditions prescribe this warm tea infused with healthy fats.
          </p>

          <RecipeCard 
            title="Herbal Decoction" 
            ingredients={[
              "1 glass of pure water",
              "1 teaspoon raw fennel seeds (saunf)",
              "½ to 1 teaspoon of pure Desi Ghee (or virgin coconut oil if unavailable)"
            ]} 
          />

          <MethodSteps 
            steps={[
              { icon: "💧", text: "In a pan, take one glass of water and place over medium heat." },
              { icon: "🌱", text: "Add 1 teaspoon of fennel seeds and let it come to a rolling boil." },
              { icon: "🔥", text: "Once boiling, turn off the gas immediately." },
              { icon: "🧈", text: "Add ½ to 1 teaspoon of desi ghee (or virgin coconut oil) as per your capacity." },
              { icon: "☕", text: "Strain before drinking, or enjoy as it is with the seeds intact." },
              { icon: "🕐", text: "Take daily upon waking, or enjoy in the late afternoon (4-5 PM)." }
            ]} 
          />

          <div className="bg-[#fdf6e3] border-2 border-[#c9862a] p-6 rounded-xl my-6 shadow-sm">
            <h4 className="font-cinzel font-bold text-xl text-[#1a3a2a] mb-2 flex items-center">
              <span className="mr-2">✨</span> Why It Works
            </h4>
            <p className="text-base font-lora text-[#2c2c2c]">
              Fennel seeds contain anethole, an essential oil that relaxes smooth muscle spasms in the gut, relieving gas and bloating instantly. Desi ghee provides pure butyric acid—the primary fuel source for the cells lining your colon. Together, they lubricate dry intestinal walls and ensure effortless daily transit.
            </p>
          </div>

          <div className="bg-[#1a3a2a]/5 p-6 rounded-xl border-l-4 border-[#c9862a]">
            <p className="font-lora text-sm md:text-base italic text-[#1a3a2a]">
              "Unlike harsh purgatives that strip the intestinal lining of its natural mucus, this daily tea nourishes the microbiome. Fennel has been revered across ancient civilizations for over three millennia as the ultimate digestive harmonizer."
            </p>
          </div>
        </div>
      </div>
    )
  },

  // PAGE 10: SHANKHA PRAKSHALANA
  {
    id: 10,
    chapterTitle: "Shankha Prakshalana (Protocol VI)",
    render: () => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="🌊🧘" subtext="Ayurveda's Most Powerful Full Digestive Tract Flush" bgDark={false} />
        
        <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-[#1a3a2a] text-center mb-2">
          The Sacred River Cleanse — Protocol VI
        </h2>
        <p className="font-lora italic text-center text-[#2c2c2c]/80 mb-4">
          Washing the Conch Shell: The Master 5-Posture Yoga Flush
        </p>
        <OriginBadge origin="🏺 Ancient India | 5000+ Years Old" />

        <div className="font-lora text-lg leading-relaxed text-[#2c2c2c] space-y-6">
          <p>
            <em>Shankha Prakshalana</em> (literally "Conch Shell Washing") is the legendary yogic master cleanse designed to flush the entire 30-foot human digestive tract from mouth to anus until the exiting water is as crystal clear as when it was ingested.
          </p>

          <div className="bg-[#fdf6e3] p-6 rounded-xl border border-[#c9862a]/40 shadow-sm my-6">
            <h4 className="font-cinzel font-bold text-xl text-[#1a3a2a] mb-4 text-center">
              The 5 Sacred Movement Asanas
            </h4>
            <p className="text-base mb-4 text-center text-[#2c2c2c]/80">
              Each posture is performed 8 times immediately after drinking 2 glasses of warm saline water to open the intestinal sphincters sequentially:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded border border-[#c9862a]/30">
                <h5 className="font-cinzel font-bold text-[#c9862a]">1. Tadasana (Palm Tree Pose)</h5>
                <p className="text-xs mt-1 text-[#2c2c2c]">Stretches the stomach and opens the pyloric sphincter.</p>
              </div>

              <div className="bg-white p-4 rounded border border-[#c9862a]/30">
                <h5 className="font-cinzel font-bold text-[#c9862a]">2. Tiryaka Tadasana (Swaying Palm)</h5>
                <p className="text-xs mt-1 text-[#2c2c2c]">Forces water through the small intestine curves.</p>
              </div>

              <div className="bg-white p-4 rounded border border-[#c9862a]/30">
                <h5 className="font-cinzel font-bold text-[#c9862a]">3. Kati Chakrasana (Waist Rotating)</h5>
                <p className="text-xs mt-1 text-[#2c2c2c]">Massages small intestinal villi and moves fluid forward.</p>
              </div>

              <div className="bg-white p-4 rounded border border-[#c9862a]/30">
                <h5 className="font-cinzel font-bold text-[#c9862a]">4. Tiryaka Bhujangasana (Twisting Cobra)</h5>
                <p className="text-xs mt-1 text-[#2c2c2c]">Opens the ileocecal valve into the large intestine.</p>
              </div>

              <div className="bg-white p-4 rounded border border-[#c9862a]/30 sm:col-span-2">
                <h5 className="font-cinzel font-bold text-[#c9862a]">5. Udarakarshanasana (Abdominal Stretch)</h5>
                <p className="text-xs mt-1 text-[#2c2c2c]">Compresses the colon to trigger the final evacuation reflex.</p>
              </div>
            </div>
          </div>

          <WarningCard title="Master Cleanse Precaution" text="This is an advanced, profound purification ritual. It must be performed only 1 to 2 times per year, ideally during seasonal transitions, under the direct guidance of an experienced yogic therapist. A strict recovery diet of Kitchari (rice and lentils with ghee) is mandatory for 48 hours post-cleanse." />
        </div>
      </div>
    )
  },

  // PAGE 11: TRIPHALA
  {
    id: 11,
    chapterTitle: "Triphala — The Three Fruit Miracle",
    render: () => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="🫐🍈🍋" subtext="Ayurveda's Most Revered Digestive Formula" bgDark={false} />
        
        <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-[#1a3a2a] text-center mb-2">
          Triphala — The 5,000-Year Gut Tonic
        </h2>
        <p className="font-lora italic text-center text-[#2c2c2c]/80 mb-4">
          The Legendary Three-Fruit Formulation That Rebuilds the Microbiome
        </p>
        <OriginBadge origin="🏺 Ancient Vedic Treatises | Charaka Samhita" />

        <div className="font-lora text-lg leading-relaxed text-[#2c2c2c] space-y-6">
          <p>
            An ancient Ayurvedic proverb states: <em>"No mother? Do not worry so long as you have Triphala."</em> This miraculous herbal blend does not merely promote elimination; it deeply nourishes, tonifies, and rejuvenates the entire gastrointestinal tract.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
            <div className="bg-[#fdf6e3] p-6 rounded-xl border-t-4 border-[#c9862a] shadow-md flex flex-col items-center text-center">
              <span className="text-4xl mb-3">🍈</span>
              <h4 className="font-cinzel font-bold text-lg text-[#1a3a2a] mb-2">Amalaki (Amla)</h4>
              <p className="text-xs md:text-sm text-[#2c2c2c]/80">
                Rich in stable Vitamin C. Cools pitta (inflammation), repairs mucosal lining, and feeds beneficial gut flora.
              </p>
            </div>

            <div className="bg-[#fdf6e3] p-6 rounded-xl border-t-4 border-[#c9862a] shadow-md flex flex-col items-center text-center">
              <span className="text-4xl mb-3">🍋</span>
              <h4 className="font-cinzel font-bold text-lg text-[#1a3a2a] mb-2">Bibhitaki</h4>
              <p className="text-xs md:text-sm text-[#2c2c2c]/80">
                Purifies kapha (mucus). Pulls heavy sticky toxins from the intestinal wall and clears stagnant channels.
              </p>
            </div>

            <div className="bg-[#fdf6e3] p-6 rounded-xl border-t-4 border-[#c9862a] shadow-md flex flex-col items-center text-center">
              <span className="text-4xl mb-3">🫐</span>
              <h4 className="font-cinzel font-bold text-lg text-[#1a3a2a] mb-2">Haritaki</h4>
              <p className="text-xs md:text-sm text-[#2c2c2c]/80">
                Balances vata (air/gas). Stimulates healthy peristalsis and enhances cellular intelligence.
              </p>
            </div>
          </div>

          <div className="bg-[#1a3a2a] text-[#f5e6c8] p-6 rounded-xl my-6 border-2 border-[#c9862a] shadow-lg">
            <h4 className="font-cinzel font-bold text-xl text-[#c9862a] mb-4 text-center">
              Morning vs. Evening Protocols
            </h4>
            <div className="space-y-4 text-sm md:text-base font-lora">
              <p>
                🌙 <strong>Evening Purifying Protocol:</strong> Take ½ teaspoon of Triphala powder with warm water 30 minutes before sleep. Acts as a gentle overnight scrubber and mild laxative.
              </p>
              <p>
                🌅 <strong>Morning Tonifying Protocol:</strong> Steep ½ teaspoon overnight in room-temperature water. Drink upon waking. Acts as a restorative tonic, astringent, and metabolic booster.
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-[#c9862a]/30 shadow-sm">
            <h5 className="font-cinzel font-bold text-[#1a3a2a] mb-2">🔬 Modern Scientific Validation</h5>
            <p className="text-sm text-[#2c2c2c]/80 leading-relaxed">
              Recent microbiome sequencing proves Triphala acts as a potent prebiotic, selectively promoting the growth of beneficial <em>Bifidobacteria</em> and <em>Lactobacillus</em> while inhibiting the growth of harmful enterobacteria.
            </p>
          </div>
        </div>
      </div>
    )
  },

  // PAGE 12: CASTOR OIL
  {
    id: 12,
    chapterTitle: "Castor Oil — The Egyptian Purge",
    render: () => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="🏺🌿" subtext="Used by Cleopatra, Ancient Physicians & Ayurvedic Masters" bgDark={false} />
        
        <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-[#1a3a2a] text-center mb-2">
          The Egyptian Oil Purge — Protocol VIII
        </h2>
        <p className="font-lora italic text-center text-[#2c2c2c]/80 mb-4">
          The Ebers Papyrus Master Remedy for Stagnant Bile & Deep Impaction
        </p>
        <OriginBadge origin="🏺 Ancient Egypt | Ebers Papyrus (1550 BC)" />

        <div className="font-lora text-lg leading-relaxed text-[#2c2c2c] space-y-6">
          <p>
            Documented extensively in the Egyptian medical papyri over 3,500 years ago, Castor Oil (known as <em>Palma Christi</em> or Palm of Christ) was prized by pharaohs and physicians alike for its profound ability to purge deeply congested organs.
          </p>

          <div className="bg-[#fdf6e3] border-2 border-[#c9862a] rounded-xl p-6 my-6 shadow-sm">
            <h4 className="font-cinzel font-bold text-xl text-[#1a3a2a] mb-4 flex items-center">
              <span className="mr-2">📜</span> The Ancient Purge Method
            </h4>
            <ol className="list-decimal list-inside space-y-3 font-lora text-base md:text-lg">
              <li>Take 1 to 2 tablespoons of food-grade organic cold-pressed castor oil.</li>
              <li>Mix with warm ginger tea or fresh orange juice to mask the heavy taste.</li>
              <li>Consume on an empty stomach early in the morning on a designated rest day.</li>
              <li>Expect thorough, dramatic elimination within 2 to 6 hours as ricinoleic acid activates intestinal smooth muscle.</li>
            </ol>
          </div>

          <div className="bg-[#1a3a2a]/5 p-6 rounded-xl border border-[#c9862a]/30 my-6">
            <h4 className="font-cinzel font-bold text-lg text-[#1a3a2a] mb-2">External Castor Oil Packs</h4>
            <p className="text-base text-[#2c2c2c]">
              If internal ingestion is too profound, ancient healers applied warm castor oil soaked in unbleached wool flannel directly over the liver and abdomen, covering it with a heat source for 45 minutes to stimulate lymphatic drainage and reduce gut inflammation.
            </p>
          </div>

          <WarningCard title="Sacred Contraindications" text="Never consume castor oil during pregnancy (it causes uterine contractions), during menstruation, or if you have acute appendicitis or bowel obstruction. It is a powerful cathartic meant for occasional, intentional purification." />
        </div>
      </div>
    )
  },

  // PAGE 13: ALOE VERA
  {
    id: 13,
    chapterTitle: "Aloe Vera — The Intestinal Healer",
    render: () => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="🌵💚" subtext="Egyptian, Greek & Ayurvedic Remedy" bgDark={false} />
        
        <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-[#1a3a2a] text-center mb-2">
          The Desert Plant That Heals the Gut Lining
        </h2>
        <p className="font-lora italic text-center text-[#2c2c2c]/80 mb-4">
          Soothing the Internal Burn: Restoring Mucosal Integrity
        </p>
        <OriginBadge origin="🏺 Ancient Egypt | Greece | Ayurveda" />

        <div className="font-lora text-lg leading-relaxed text-[#2c2c2c] space-y-6">
          <p>
            Known to the Ancient Egyptians as the <em>"Plant of Immortality"</em> and carried by Alexander the Great to heal wounded soldiers, Aloe Vera possesses unparalleled mucilaginous properties that coat, cool, and repair ulcerated gut tissue.
          </p>

          <RecipeCard 
            title="Extraction & Dosage Protocol" 
            ingredients={[
              "1 fresh organic Aloe Vera leaf (harvested from mature plants)",
              "Remove outer green skin completely (contains aloin, a harsh irritating laxative)",
              "Rinse the translucent inner gel thoroughly in water",
              "Blend 2 tablespoons of pure inner gel with 4 oz of water or apple juice"
            ]} 
          />

          <div className="bg-[#fdf6e3] border-l-4 border-[#c9862a] p-6 my-6 shadow-sm">
            <h4 className="font-cinzel font-bold text-xl text-[#1a3a2a] mb-2">
              Best for Leaky Gut & IBS
            </h4>
            <p className="text-base font-lora">
              Drink 20 minutes before meals. Aloe vera contains acemannan, a complex polysaccharide that stimulates macrophage immune cells, accelerates cellular tissue regeneration along the intestinal border, and seals tight junctions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
            <div className="bg-white p-5 rounded-lg border border-[#c9862a]/30 shadow-sm">
              <h5 className="font-cinzel font-bold text-[#c9862a] mb-1">Cools Pitta Fire</h5>
              <p className="text-xs md:text-sm text-[#2c2c2c]">Extinguishes acid reflux, gastritis, and chronic burning sensations in the stomach instantly.</p>
            </div>

            <div className="bg-white p-5 rounded-lg border border-[#c9862a]/30 shadow-sm">
              <h5 className="font-cinzel font-bold text-[#c9862a] mb-1">Prebiotic Mucilage</h5>
              <p className="text-xs md:text-sm text-[#2c2c2c]">Provides a soothing gel matrix where beneficial probiotic colonies can safely anchor and multiply.</p>
            </div>
          </div>
        </div>
      </div>
    )
  },

  // PAGE 14: NEEM
  {
    id: 14,
    chapterTitle: "Neem — The Parasite Killer",
    render: () => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="🌿🦠" subtext="India's Sacred Purification Plant" bgDark={false} />
        
        <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-[#1a3a2a] text-center mb-2">
          Neem — The Ancient Antibiotic Tree
        </h2>
        <p className="font-lora italic text-center text-[#2c2c2c]/80 mb-4">
          Purging Parasites, Candida, and Pathogenic Overgrowth
        </p>
        <OriginBadge origin="🏺 Ancient India | Sacred Village Pharmacy" />

        <div className="font-lora text-lg leading-relaxed text-[#2c2c2c] space-y-6">
          <p>
            For thousands of years in India, the Neem tree (<em>Azadirachta indica</em>) has been worshipped as the ultimate purifier. Its bitter leaves contain over 130 active compounds that dismantle bacterial biofilms, eradicate candida yeast, and expel intestinal worms.
          </p>

          <div className="bg-[#fdf6e3] border-2 border-[#c9862a] p-6 rounded-xl my-6 shadow-md">
            <h4 className="font-cinzel font-bold text-xl text-[#1a3a2a] mb-4 flex items-center">
              <span className="mr-2">🦠</span> The Parasite Protocol
            </h4>
            <ul className="space-y-3 text-base md:text-lg">
              <li className="flex items-start">
                <span className="text-[#c9862a] mr-2 font-bold">1.</span>
                <span>Roll ¼ teaspoon of organic Neem leaf powder into a tiny ball using a drop of water or raw honey.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#c9862a] mr-2 font-bold">2.</span>
                <span>Swallow with warm water first thing in the morning on an empty stomach.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#c9862a] mr-2 font-bold">3.</span>
                <span>Perform strictly for 14 to 21 days during a full moon cycle (when parasites are most active).</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#1a3a2a] text-[#f5e6c8] p-6 rounded-xl my-6 border border-[#c9862a] shadow-lg">
            <h4 className="font-cinzel font-bold text-lg text-[#c9862a] mb-2">🔬 Modern Biofilm Disruption</h4>
            <p className="text-sm md:text-base font-lora">
              Pathogenic bacteria like E. coli and Candida albicans hide behind impenetrable mucus shields called biofilms. Research proves Neem extracts inhibit biofilm formation, leaving bad bacteria fully exposed to your immune system.
            </p>
          </div>

          <WarningCard title="Bitterness Precaution" text="Neem is extremely bitter and cooling. Do not take continuously for more than 30 days without a break, as it can temporarily reduce sperm motility and increase vata (dryness). Not for pregnant women." />
        </div>
      </div>
    )
  },

  // PAGE 15: KITCHARI FAST
  {
    id: 15,
    chapterTitle: "The Ayurvedic Mono-Diet (Kitchari Fast)",
    render: () => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="🍚🌿" subtext="Ancient Indian Mono-Diet for Complete Digestive Rest" bgDark={false} />
        
        <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-[#1a3a2a] text-center mb-2">
          The Kitchari Cleanse — Reset Your Gut in 3-7 Days
        </h2>
        <p className="font-lora italic text-center text-[#2c2c2c]/80 mb-4">
          The Supreme Food of Panchakarma Clinical Purification
        </p>
        <OriginBadge origin="🏺 Ancient Ayurvedic Hospitals | Panchakarma" />

        <div className="font-lora text-lg leading-relaxed text-[#2c2c2c] space-y-6">
          <p>
            When the gut is deeply inflamed or exhausted from modern living, digestion requires total rest. However, water fasting can overstimulate stress hormones. The ancient solution is <em>Kitchari</em>—a warm, easily assimilated porridge of split mung beans and basmati rice infused with healing spices.
          </p>

          <RecipeCard 
            title="Sacred Kitchari Recipe" 
            ingredients={[
              "½ cup organic white Basmati rice (easier to digest than brown rice)",
              "½ cup yellow split mung dal (soaked for 2 hours)",
              "1 tablespoon Desi Ghee",
              "Healing Spices: 1 tsp cumin seeds, 1 tsp coriander powder, ½ tsp turmeric, ½ tsp ginger, pinch of asafoetida (hing)",
              "4 cups water and 1 tsp mineral salt"
            ]} 
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
            <div className="bg-[#fdf6e3] p-5 rounded-lg border border-[#c9862a]/40 shadow-sm">
              <h4 className="font-cinzel font-bold text-lg text-[#1a3a2a] mb-2">3-Day Quick Reset</h4>
              <p className="text-sm font-lora text-[#2c2c2c]">
                Eat only warm Kitchari for breakfast, lunch, and dinner. Sip warm fennel or ginger tea between meals. Resets digestive fire and eliminates surface bloating.
              </p>
            </div>

            <div className="bg-[#fdf6e3] p-5 rounded-lg border border-[#c9862a]/40 shadow-sm">
              <h4 className="font-cinzel font-bold text-lg text-[#1a3a2a] mb-2">7-Day Deep Cleanse</h4>
              <p className="text-sm font-lora text-[#2c2c2c]">
                The standard clinical Panchakarma protocol. Strips deep-seated Ama from cellular tissues, repairs leaky gut junctions, and resets taste bud receptors completely.
              </p>
            </div>
          </div>

          <div className="bg-[#1a3a2a]/5 p-6 rounded-xl border-l-4 border-[#c9862a]">
            <h5 className="font-cinzel font-bold text-[#1a3a2a] mb-1">Why Mung Dal & Rice?</h5>
            <p className="text-sm md:text-base font-lora text-[#2c2c2c]">
              Together, they form a complete protein that requires near-zero digestive energy to break down. This allows your body's energy to redirect 100% of its resources toward internal tissue repair.
            </p>
          </div>
        </div>
      </div>
    )
  },

  // PAGE 16: OIL PULLING
  {
    id: 16,
    chapterTitle: "Oil Pulling — Oral-Gut Axis Cleanse",
    render: () => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="🥥🌀" subtext="Ayurvedic Kavala Graha — 3,000-Year Practice" bgDark={false} />
        
        <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-[#1a3a2a] text-center mb-2">
          Oil Pulling — Ancient Oral Detox That Heals the Gut
        </h2>
        <p className="font-lora italic text-center text-[#2c2c2c]/80 mb-4">
          Purifying the Gateway: The Oral-Microbiome Axis
        </p>
        <OriginBadge origin="🏺 Ancient India | Kavala Graha & Gandusha" />

        <div className="font-lora text-lg leading-relaxed text-[#2c2c2c] space-y-6">
          <p>
            Every time you swallow, you ingest thousands of bacteria from your oral cavity into your gut. If your mouth harbors gingivitis, plaque, or bad bacteria, you are continuously seeding your intestinal tract with pathogens.
          </p>

          <div className="bg-[#fdf6e3] border-2 border-[#c9862a] p-6 rounded-xl my-6 shadow-sm">
            <h4 className="font-cinzel font-bold text-xl text-[#1a3a2a] mb-4 flex items-center">
              <span className="mr-2">🥥</span> The 20-Minute Morning Ritual
            </h4>
            <ol className="list-decimal list-inside space-y-3 font-lora text-base md:text-lg">
              <li>Take 1 tablespoon of unrefined cold-pressed Sesame Oil or raw Virgin Coconut Oil.</li>
              <li>Swish gently between your teeth and around your gums first thing upon waking.</li>
              <li>Do not swallow! The oil acts as a magnet, trapping fat-soluble toxins, heavy metals, and bacterial membranes.</li>
              <li>After 15 to 20 minutes, spit the milky white oil into a trash can (not the sink).</li>
              <li>Rinse thoroughly with warm saline water and scrape your tongue.</li>
            </ol>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
            <div className="bg-white p-5 rounded-lg border border-[#c9862a]/30 shadow-sm">
              <h5 className="font-cinzel font-bold text-[#c9862a] mb-1">Sesame Oil (Traditional)</h5>
              <p className="text-xs md:text-sm text-[#2c2c2c]">Highly warming and astringent. Best for strengthening loose teeth, bleeding gums, and pulling deep cellular toxins.</p>
            </div>

            <div className="bg-white p-5 rounded-lg border border-[#c9862a]/30 shadow-sm">
              <h5 className="font-cinzel font-bold text-[#c9862a] mb-1">Coconut Oil (Modern Favorite)</h5>
              <p className="text-xs md:text-sm text-[#2c2c2c]">Rich in lauric acid. Excellent antimicrobial action against Streptococcus mutans and Candida fungal strains.</p>
            </div>
          </div>
        </div>
      </div>
    )
  },

  // PAGE 17: SNEHAPANAM
  {
    id: 17,
    chapterTitle: "Snehapanam — Medicated Ghee Protocol",
    render: () => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="🫚✨" subtext="Panchakarma's Most Powerful Internal Oleation" bgDark={false} />
        
        <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-[#1a3a2a] text-center mb-2">
          Snehapanam — Drinking Medicated Ghee to Loosen Deep Toxins
        </h2>
        <p className="font-lora italic text-center text-[#2c2c2c]/80 mb-4">
          Dissolving Cellular Sludge with Pure Butyric Fat
        </p>
        <OriginBadge origin="🏺 Ancient Ayurvedic Treatises | Ashtanga Hridayam" />

        <div className="font-lora text-lg leading-relaxed text-[#2c2c2c] space-y-6">
          <p>
            Many modern toxins—heavy metals, environmental pesticides, and hardened cellular Ama—are lipophilic (fat-soluble). They cannot be flushed out by water alone. Ancient physicians devised <em>Snehapanam</em>: consuming increasing doses of herbalized ghee to dissolve deep-seated poisons.
          </p>

          <div className="bg-[#fdf6e3] border-2 border-[#c9862a] p-6 rounded-xl my-6 shadow-md">
            <h4 className="font-cinzel font-bold text-xl text-[#1a3a2a] mb-4 text-center">
              The Increasing Oleation Protocol
            </h4>
            <div className="space-y-3 font-lora text-sm md:text-base">
              <div className="flex justify-between border-b pb-2">
                <span className="font-bold text-[#c9862a]">Day 1:</span>
                <span>1 tablespoon warm ghee at 6:00 AM</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-bold text-[#c9862a]">Day 3:</span>
                <span>3 tablespoons warm ghee at 6:00 AM</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-bold text-[#c9862a]">Day 5:</span>
                <span>5 tablespoons warm ghee at 6:00 AM</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="font-bold text-[#c9862a]">Day 7:</span>
                <span>Purgation day (followed by herbal castor oil flush)</span>
              </div>
            </div>
          </div>

          <div className="bg-[#1a3a2a] text-[#f5e6c8] p-6 rounded-xl my-6 border-l-4 border-[#c9862a] shadow-md">
            <h4 className="font-cinzel font-bold text-lg text-[#c9862a] mb-2">What Happens Internally?</h4>
            <p className="text-sm md:text-base font-lora">
              The medicated ghee saturates your bodily tissues, softening stiff membranes and binding to fat-soluble chemical toxins. Once saturated, the body naturally expels the lipid-toxin complex back into the gastrointestinal tract, ready to be flushed out.
            </p>
          </div>

          <WarningCard title="Strict Medical Supervision Required" text="Snehapanam requires a very specific diet of warm water and rice broth. Doing this without proper clinical oversight can overwhelm the gallbladder and liver. For home use, stick to 1 teaspoon of ghee in warm milk or tea." />
        </div>
      </div>
    )
  },

  // PAGE 18: FERMENTED FOODS MAP
  {
    id: 18,
    chapterTitle: "Fermented Foods across 6 Civilizations",
    render: () => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="🥛🫙🌾" subtext="Fermented Foods Across 6 Ancient Civilizations" bgDark={false} />
        
        <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-[#1a3a2a] text-center mb-2">
          How Ancient Cultures Rebuilt the Gut Army
        </h2>
        <p className="font-lora italic text-center text-[#2c2c2c]/80 mb-4">
          The Living Foods That Sustained Human Empires
        </p>
        <OriginBadge origin="🌍 Global Heritage of Lacto-Fermentation" />

        <div className="font-lora text-lg leading-relaxed text-[#2c2c2c] space-y-6">
          <p>
            Long before probiotic capsules existed, every great ancient civilization preserved food through wild lacto-fermentation. This created trillions of live enzyme-rich beneficial bacteria that fortified their immunity and digestion.
          </p>

          <div className="bg-[#fdf6e3] border-2 border-[#c9862a] p-6 rounded-xl my-8 shadow-md">
            <h4 className="font-cinzel font-bold text-xl md:text-2xl text-[#1a3a2a] mb-6 text-center border-b pb-3 border-[#c9862a]/30">
              🌍 Ancient Probiotic World Map
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white p-4 rounded-lg border border-[#c9862a]/40 shadow-sm">
                <div className="text-3xl mb-2">🇮🇳</div>
                <h5 className="font-cinzel font-bold text-[#c9862a] text-base">Ancient India</h5>
                <p className="text-xs font-lora text-[#2c2c2c] mt-1">
                  <strong>Kanji, Lassi & Pakhala:</strong> Fermented rice water and spiced buttermilk populated the gut with cooling lactobacilli.
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg border border-[#c9862a]/40 shadow-sm">
                <div className="text-3xl mb-2">🇰🇷</div>
                <h5 className="font-cinzel font-bold text-[#c9862a] text-base">Ancient Korea</h5>
                <p className="text-xs font-lora text-[#2c2c2c] mt-1">
                  <strong>Kimchi:</strong> Fermented cabbage and radish buried in clay pots provided winter vitamin C and potent immunity.
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg border border-[#c9862a]/40 shadow-sm">
                <div className="text-3xl mb-2">🇷🇺</div>
                <h5 className="font-cinzel font-bold text-[#c9862a] text-base">Ancient Russia</h5>
                <p className="text-xs font-lora text-[#2c2c2c] mt-1">
                  <strong>Kvass & Kefir:</strong> Fermented rye bread drinks and Caucasian mountain milk grains colonized the intestinal lining.
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg border border-[#c9862a]/40 shadow-sm">
                <div className="text-3xl mb-2">🇨🇳</div>
                <h5 className="font-cinzel font-bold text-[#c9862a] text-base">Ancient China</h5>
                <p className="text-xs font-lora text-[#2c2c2c] mt-1">
                  <strong>Douchi (Fermented Black Beans):</strong> Used medicinally in 300 BC to resolve digestive stagnation and fevers.
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg border border-[#c9862a]/40 shadow-sm">
                <div className="text-3xl mb-2">🇬🇷</div>
                <h5 className="font-cinzel font-bold text-[#c9862a] text-base">Ancient Greece</h5>
                <p className="text-xs font-lora text-[#2c2c2c] mt-1">
                  <strong>Cured Olives & Wine Vinegar:</strong> Hippocrates prescribed raw fermented vinegars to heal acute gastric ulcers.
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg border border-[#c9862a]/40 shadow-sm">
                <div className="text-3xl mb-2">🌍</div>
                <h5 className="font-cinzel font-bold text-[#c9862a] text-base">Middle East</h5>
                <p className="text-xs font-lora text-[#2c2c2c] mt-1">
                  <strong>Leben & Labneh:</strong> Nomadic desert tribes fermented camel and goat milk in skin bags to survive harsh climates.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#1a3a2a]/5 p-6 rounded-xl border border-[#c9862a]/30 text-center">
            <p className="font-lora text-base md:text-lg text-[#1a3a2a] italic">
              "To rebuild your gut army today, consume just 2 tablespoons of raw, unpasteurized fermented food daily. It introduces 100x more diverse live cultures than laboratory-made pills."
            </p>
          </div>
        </div>
      </div>
    )
  },

  // PAGE 19: EARTHING & DIGESTION
  {
    id: 19,
    chapterTitle: "Earthing & Digestion — Walk Barefoot",
    render: () => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="🌍👣🌿" subtext="Ancient Indian Yogic Wisdom on Earth & Gut Health" bgDark={false} />
        
        <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-[#1a3a2a] text-center mb-2">
          Walk Barefoot — The Forgotten Digestive Remedy
        </h2>
        <p className="font-lora italic text-center text-[#2c2c2c]/80 mb-4">
          Connecting to the Earth's Electromagnetic Frequency
        </p>
        <OriginBadge origin="🏺 Ancient Yogic Treatises | Prithvi Chikitsa" />

        <div className="font-lora text-lg leading-relaxed text-[#2c2c2c] space-y-6">
          <PullQuote 
            quote="How strong or weak your digestion is is directly dependent upon this Earth Mitty soil. Today you're so disconnected from it. How often do you walk bare feet? The farther away you are from this, the farther away you are from your natural ecosystem." 
            author="Yogic Master Script" 
          />

          <p>
            When you walk barefoot on wet grass, damp soil (<em>Gili Mitti</em>), or natural earth, your body absorbs billions of free electrons. This natural grounding neutralizes positive free radical charges, lowers systemic cortisol, and stimulates the vagus nerve.
          </p>

          <div className="bg-[#fdf6e3] border-2 border-[#c9862a] p-6 rounded-xl my-6 shadow-sm">
            <h4 className="font-cinzel font-bold text-xl text-[#1a3a2a] mb-4 flex items-center">
              <span className="mr-2">👣</span> The Earthing Protocol Before Meals
            </h4>
            <ul className="space-y-3 text-base md:text-lg">
              <li className="flex items-start">
                <span className="text-[#c9862a] mr-2 font-bold">1.</span>
                <span>Remove your rubber-soled shoes 15 to 20 minutes before consuming your main meal.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#c9862a] mr-2 font-bold">2.</span>
                <span>Walk slowly on natural grass, damp soil, or beach sand, practicing mindful breathing.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#c9862a] mr-2 font-bold">3.</span>
                <span>Notice how your abdominal tension releases and peristaltic gurgling begins naturally.</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#1a3a2a] text-[#f5e6c8] p-6 rounded-xl my-6 shadow-md">
            <h4 className="font-cinzel font-bold text-lg text-[#c9862a] mb-2">🔬 Modern Biophysics of Digestion</h4>
            <p className="text-sm md:text-base font-lora">
              "Studies in biophysics confirm that Earthing shifts the autonomic nervous system from sympathetic (fight-or-flight) to parasympathetic (rest-and-digest) within minutes. Digestion cannot function properly while the body is in a state of ungrounded stress."
            </p>
          </div>
        </div>
      </div>
    )
  },

  // PAGE 20: INTERMITTENT FASTING
  {
    id: 20,
    chapterTitle: "Fasting — The Universal Ancient Gut Reset",
    render: () => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="☀️🌙" subtext="Greek, Roman, Indian & Islamic Fasting Traditions" bgDark={false} />
        
        <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-[#1a3a2a] text-center mb-2">
          Fasting — The Universal Ancient Gut Reset
        </h2>
        <p className="font-lora italic text-center text-[#2c2c2c]/80 mb-4">
          Unlocking Cellular Autophagy & Intestinal Lining Renewal
        </p>
        <OriginBadge origin="🏺 Universal Ancient Heritage | Hippocrates | Ayurveda" />

        <div className="font-lora text-lg leading-relaxed text-[#2c2c2c] space-y-6">
          <p>
            Plutarch famously advised: <em>"Instead of using medicine, rather fast a day."</em> Every ancient tradition utilized regular fasting to give the digestive organs a profound vacation, allowing the body to sweep out cellular debris.
          </p>

          <div className="bg-[#fdf6e3] border-2 border-[#c9862a] p-6 rounded-xl my-6 shadow-md">
            <h4 className="font-cinzel font-bold text-xl text-[#1a3a2a] mb-4 text-center">
              The 16:8 Ancient Circadian Rhythm
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded border border-[#c9862a]/30">
                <div className="text-2xl mb-1">🌙 8:00 PM to 12:00 PM</div>
                <h5 className="font-cinzel font-bold text-[#c9862a] text-sm">The Fasting Window</h5>
                <p className="text-xs mt-1 text-[#2c2c2c]">Consume zero calories. Sip only pure water, herbal teas, or morning electrolyte flushes. Triggers cellular autophagy.</p>
              </div>

              <div className="bg-white p-4 rounded border border-[#c9862a]/30">
                <div className="text-2xl mb-1">☀️ 12:00 PM to 8:00 PM</div>
                <h5 className="font-cinzel font-bold text-[#c9862a] text-sm">The Feasting Window</h5>
                <p className="text-xs mt-1 text-[#2c2c2c]">Consume 2 to 3 nourishing, whole-food meals. Stop eating completely at sunset to align with natural melatonin production.</p>
              </div>
            </div>
          </div>

          <div className="bg-[#1a3a2a] text-[#f5e6c8] p-6 rounded-xl my-6 border-l-4 border-[#c9862a] shadow-lg">
            <h4 className="font-cinzel font-bold text-lg text-[#c9862a] mb-2">⚡ The Migrating Motor Complex (MMC)</h4>
            <p className="text-sm md:text-base font-lora">
              When you fast for at least 12 hours, your gut activates the Migrating Motor Complex—a powerful internal acoustic wave that sweeps undigested food, excess bacteria, and waste down into the colon. Snacking every 2 hours halts this sacred cleaning mechanism entirely.
            </p>
          </div>
        </div>
      </div>
    )
  },

  // PAGE 21: MORNING PROTOCOL STACK
  {
    id: 21,
    chapterTitle: "The Complete Morning Protocol Stack",
    render: () => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="🌅🌿" subtext="Combine All Protocols — The Full Daily Ritual" bgDark={false} />
        
        <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-[#1a3a2a] text-center mb-2">
          The Ultimate Ancient Morning Gut Stack
        </h2>
        <p className="font-lora italic text-center text-[#2c2c2c]/80 mb-4">
          Master Daily Timeline for Profound Lifelong Vitality
        </p>
        <OriginBadge origin="🏺 Ancient Wisdom Synchronized" />

        <div className="font-lora text-lg leading-relaxed text-[#2c2c2c] space-y-6">
          <p>
            You do not need to perform every single protocol every day. However, when you wish to execute the complete master ancient routine, follow this synchronized morning timeline:
          </p>

          <div className="bg-[#fdf6e3] border-2 border-[#c9862a] rounded-xl p-6 md:p-8 my-6 shadow-md relative">
            <div className="absolute top-0 right-6 transform -translate-y-1/2 bg-[#1a3a2a] text-[#c9862a] px-3 py-1 rounded text-xs font-cinzel font-bold uppercase shadow">
              Daily Master Ritual
            </div>

            <div className="space-y-6 relative border-l-2 border-[#c9862a]/50 ml-4 pl-6">
              <div className="relative">
                <span className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-[#c9862a] border-2 border-[#1a3a2a]"></span>
                <span className="font-cinzel font-bold text-[#c9862a] text-base md:text-lg block">5:00 AM</span>
                <h5 className="font-cinzel font-bold text-[#1a3a2a] text-lg">Awakening & Silence</h5>
                <p className="text-sm font-lora text-[#2c2c2c]/80">Wake naturally. Do not look at screens or mobile devices. Breathe deeply.</p>
              </div>

              <div className="relative">
                <span className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-[#c9862a] border-2 border-[#1a3a2a]"></span>
                <span className="font-cinzel font-bold text-[#c9862a] text-base md:text-lg block">5:15 AM</span>
                <h5 className="font-cinzel font-bold text-[#1a3a2a] text-lg">Oil Pulling</h5>
                <p className="text-sm font-lora text-[#2c2c2c]/80">Swish 1 tbsp sesame or coconut oil for 20 minutes while meditating or dressing.</p>
              </div>

              <div className="relative">
                <span className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-[#c9862a] border-2 border-[#1a3a2a]"></span>
                <span className="font-cinzel font-bold text-[#c9862a] text-base md:text-lg block">5:35 AM</span>
                <h5 className="font-cinzel font-bold text-[#1a3a2a] text-lg">Ignite Agni Flush</h5>
                <p className="text-sm font-lora text-[#2c2c2c]/80">Drink the Salt Water Flush OR the Ginger-Lemon Elixir to trigger peristalsis.</p>
              </div>

              <div className="relative">
                <span className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-[#c9862a] border-2 border-[#1a3a2a]"></span>
                <span className="font-cinzel font-bold text-[#c9862a] text-base md:text-lg block">6:00 AM</span>
                <h5 className="font-cinzel font-bold text-[#1a3a2a] text-lg">Barefoot Earthing</h5>
                <p className="text-sm font-lora text-[#2c2c2c]/80">Walk barefoot on wet grass or soil for 15 minutes to ground nervous tension.</p>
              </div>

              <div className="relative">
                <span className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-[#c9862a] border-2 border-[#1a3a2a]"></span>
                <span className="font-cinzel font-bold text-[#c9862a] text-base md:text-lg block">6:30 AM</span>
                <h5 className="font-cinzel font-bold text-[#1a3a2a] text-lg">Organ Lubrication</h5>
                <p className="text-sm font-lora text-[#2c2c2c]/80">Take 1 tbsp Olive Oil OR the Cranberry-ACV Flush to stimulate bile release.</p>
              </div>

              <div className="relative">
                <span className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-[#c9862a] border-2 border-[#1a3a2a]"></span>
                <span className="font-cinzel font-bold text-[#c9862a] text-base md:text-lg block">7:00 AM</span>
                <h5 className="font-cinzel font-bold text-[#1a3a2a] text-lg">Yogic Harmonizing Tea</h5>
                <p className="text-sm font-lora text-[#2c2c2c]/80">Sip warm Fennel & Ghee tea to coat the intestinal lining.</p>
              </div>

              <div className="relative">
                <span className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-[#c9862a] border-2 border-[#1a3a2a]"></span>
                <span className="font-cinzel font-bold text-[#c9862a] text-base md:text-lg block">7:30 AM</span>
                <h5 className="font-cinzel font-bold text-[#1a3a2a] text-lg">First Meal (Breaking Fast)</h5>
                <p className="text-sm font-lora text-[#2c2c2c]/80">Consume nourishing breakfast (Kitchari on dedicated cleanse days).</p>
              </div>
            </div>
          </div>

          <div className="text-center p-4 bg-[#1a3a2a]/5 rounded-xl border border-[#c9862a]/30 italic text-sm md:text-base">
            "Note: You don't need all of these daily. Rotate based on your body's intuitive signals."
          </div>
        </div>
      </div>
    )
  },

  // PAGE 22: WHAT ANCIENT CULTURES AGREED ON
  {
    id: 22,
    chapterTitle: "What Ancient Cultures All Agreed On",
    render: () => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="🌍🏛️" subtext="One Truth Across All Ancient Civilizations" bgDark={false} />
        
        <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-[#1a3a2a] text-center mb-2">
          The Universal Law of Gut Health
        </h2>
        <p className="font-lora italic text-center text-[#2c2c2c]/80 mb-4">
          Comparative Analysis of the World's Greatest Medical Traditions
        </p>
        <OriginBadge origin="🌍 Global Convergence of Wisdom" />

        <div className="font-lora text-lg leading-relaxed text-[#2c2c2c] space-y-6">
          <p>
            When we examine the sacred medical texts across different continents and eras, a striking universal consensus emerges. Regardless of language or culture, they all diagnosed disease through the state of the colon.
          </p>

          <div className="overflow-x-auto my-8 border-2 border-[#c9862a] rounded-xl shadow-md bg-[#fdf6e3]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#1a3a2a] text-[#f5e6c8] font-cinzel text-xs md:text-sm tracking-wider uppercase">
                  <th className="p-4 border-b border-[#c9862a]">Tradition</th>
                  <th className="p-4 border-b border-[#c9862a]">Term for Toxins</th>
                  <th className="p-4 border-b border-[#c9862a]">Core Cleanse Method</th>
                  <th className="p-4 border-b border-[#c9862a]">Gut Philosophy</th>
                </tr>
              </thead>
              <tbody className="text-sm md:text-base font-lora divide-y divide-[#c9862a]/20">
                <tr>
                  <td className="p-4 font-cinzel font-bold text-[#1a3a2a]">Ayurveda</td>
                  <td className="p-4 text-[#c9862a] font-semibold">Ama (Unprocessed Sludge)</td>
                  <td className="p-4">Panchakarma / Ghee Oleation</td>
                  <td className="p-4">"Agni (Digestive Fire) is the gatekeeper of life and intelligence."</td>
                </tr>
                <tr className="bg-white/50">
                  <td className="p-4 font-cinzel font-bold text-[#1a3a2a]">Ancient Egypt</td>
                  <td className="p-4 text-[#c9862a] font-semibold">Whdw (Decaying Waste)</td>
                  <td className="p-4">Castor Oil Purge / Salt Flushes</td>
                  <td className="p-4">"Decaying matter in the colon produces poisons that seep into blood."</td>
                </tr>
                <tr>
                  <td className="p-4 font-cinzel font-bold text-[#1a3a2a]">Ancient Greece</td>
                  <td className="p-4 text-[#c9862a] font-semibold">Black Bile / Stagnation</td>
                  <td className="p-4">Olive Oil / Apple Cider Vinegar</td>
                  <td className="p-4">"All disease begins in the gut. Let food be thy medicine."</td>
                </tr>
                <tr className="bg-white/50">
                  <td className="p-4 font-cinzel font-bold text-[#1a3a2a]">TCM (China)</td>
                  <td className="p-4 text-[#c9862a] font-semibold">Damp-Heat / Stagnant Qi</td>
                  <td className="p-4">Fermented Herbs / Fasting</td>
                  <td className="p-4">"The Spleen and Stomach are the root of post-natal existence."</td>
                </tr>
                <tr>
                  <td className="p-4 font-cinzel font-bold text-[#1a3a2a]">Yogic System</td>
                  <td className="p-4 text-[#c9862a] font-semibold">Mala (Impure Blockages)</td>
                  <td className="p-4">Shankha Prakshalana</td>
                  <td className="p-4">"A clean lower bowel is mandatory for mental peace and higher states."</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-[#1a3a2a] text-[#f5e6c8] p-6 rounded-xl text-center border-2 border-[#c9862a] shadow-lg">
            <h4 className="font-cinzel font-bold text-xl text-[#c9862a] mb-2">The Common Thread</h4>
            <p className="italic text-base md:text-lg">
              "A blocked gut creates a blocked mind, a blocked body, and a blocked life. Restore the flow, and vitality returns naturally."
            </p>
          </div>
        </div>
      </div>
    )
  },

  // PAGE 23: MODERN SCIENCE VALIDATES
  {
    id: 23,
    chapterTitle: "Modern Science Validates Ancient Wisdom",
    render: () => (
      <div className="py-6 px-4 md:px-8">
        <VisualHookBanner emojis="🔬🌿" subtext="What Studies Now Confirm About Ancient Gut Protocols" bgDark={false} />
        
        <h2 className="font-cinzel text-2xl md:text-4xl font-bold text-[#1a3a2a] text-center mb-2">
          Science Finally Caught Up
        </h2>
        <p className="font-lora italic text-center text-[#2c2c2c]/80 mb-4">
          Clinical Trials Validate What Ancient Sages Knew Without Microscopes
        </p>
        <OriginBadge origin="🔬 Peer-Reviewed Clinical Confirmation" />

        <div className="font-lora text-lg leading-relaxed text-[#2c2c2c] space-y-6">
          <p>
            For decades, reductionist modern medicine dismissed ancient cleansing protocols as folklore. Today, high-resolution microbiome sequencing, metabolic markers, and neuro-gastroenterology have proven every single ancient remedy to be biochemically precise.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
            <div className="bg-[#fdf6e3] p-5 rounded-lg border-l-4 border-[#c9862a] shadow-sm">
              <div className="flex items-center space-x-2 text-[#1a3a2a] font-cinzel font-bold mb-1">
                <span>📊</span>
                <span>Ginger & Motility</span>
              </div>
              <p className="text-xs md:text-sm text-[#2c2c2c]/90">
                Clinical trials confirm gingerols stimulate antral contractions and accelerate gastric emptying by over 50%, eliminating gastroparesis and morning nausea.
              </p>
            </div>

            <div className="bg-[#fdf6e3] p-5 rounded-lg border-l-4 border-[#c9862a] shadow-sm">
              <div className="flex items-center space-x-2 text-[#1a3a2a] font-cinzel font-bold mb-1">
                <span>📊</span>
                <span>ACV & pH Acidity</span>
              </div>
              <p className="text-xs md:text-sm text-[#2c2c2c]/90">
                Studies show acetic acid lowers intestinal pH, preventing the overgrowth of pathogenic candida and enterobacteriaceae while protecting against colon dysplasia.
              </p>
            </div>

            <div className="bg-[#fdf6e3] p-5 rounded-lg border-l-4 border-[#c9862a] shadow-sm">
              <div className="flex items-center space-x-2 text-[#1a3a2a] font-cinzel font-bold mb-1">
                <span>📊</span>
                <span>Fasting & Autophagy</span>
              </div>
              <p className="text-xs md:text-sm text-[#2c2c2c]/90">
                The 2016 Nobel Prize in Medicine was awarded for the discovery of autophagy—the cellular self-cleansing mechanism triggered specifically by 16+ hours of fasting.
              </p>
            </div>

            <div className="bg-[#fdf6e3] p-5 rounded-lg border-l-4 border-[#c9862a] shadow-sm">
              <div className="flex items-center space-x-2 text-[#1a3a2a] font-cinzel font-bold mb-1">
                <span>📊</span>
                <span>Fermented Foods</span>
              </div>
              <p className="text-xs md:text-sm text-[#2c2c2c]/90">
                Stanford University clinical trials prove a diet high in fermented foods increases overall microbiome diversity and lowers 19 distinct inflammatory markers.
              </p>
            </div>

            <div className="bg-[#fdf6e3] p-5 rounded-lg border-l-4 border-[#c9862a] shadow-sm">
              <div className="flex items-center space-x-2 text-[#1a3a2a] font-cinzel font-bold mb-1">
                <span>📊</span>
                <span>Olive Oil & Butyrate</span>
              </div>
              <p className="text-xs md:text-sm text-[#2c2c2c]/90">
                Polyphenols in extra virgin olive oil act as direct prebiotics, fueling the specific gut microbes that produce healing short-chain fatty acids (SCFAs).
              </p>
            </div>

            <div className="bg-[#fdf6e3] p-5 rounded-lg border-l-4 border-[#c9862a] shadow-sm">
              <div className="flex items-center space-x-2 text-[#1a3a2a] font-cinzel font-bold mb-1">
                <span>📊</span>
                <span>Barefoot Earthing</span>
              </div>
              <p className="text-xs md:text-sm text-[#2c2c2c]/90">
                Electroencephalogram (EEG) and heart-rate variability studies show barefoot grounding stimulates vagal nerve tone within 15 minutes, enhancing intestinal motility.
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  },

  // PAGE 24: FINAL COMMITMENT
  {
    id: 24,
    chapterTitle: "Final Page — Your Commitment & Pledge",
    render: (onNavigate) => (
      <div className="py-6 px-4 md:px-8 text-center">
        <VisualHookBanner emojis="🌿🔥✨" subtext="The Protocol Is Ancient. The Healing Is Now." bgDark={true} />
        
        <h2 className="font-cinzel text-3xl md:text-5xl font-black text-[#1a3a2a] mb-4 gold-shimmer">
          YOUR BODY HAS BEEN WAITING FOR THIS
        </h2>
        <BotanicalDivider />

        <div className="font-lora text-lg md:text-xl leading-relaxed text-[#2c2c2c] max-w-2xl mx-auto space-y-6 my-6">
          <p>
            Your gut is not broken. It has simply been betrayed by modern ultra-processed food, constant stress, and disconnection from the earth. Every remedy in this sacred guide is older than modern medicine itself.
          </p>

          <div className="bg-[#fdf6e3] border-4 border-[#c9862a] p-8 rounded-2xl shadow-xl my-8 text-left relative">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#1a3a2a] text-[#c9862a] px-6 py-1.5 rounded-full text-xs md:text-sm font-cinzel font-bold uppercase tracking-widest border border-[#c9862a]">
              Your Sacred Pledge
            </div>

            <h4 className="font-cinzel font-bold text-xl text-[#1a3a2a] mb-4 text-center pt-2">
              My Oath of Internal Restoration
            </h4>
            
            <p className="italic font-lora text-base md:text-lg text-[#2c2c2c] leading-relaxed mb-6">
              "I commit to honoring the ancient wisdom of my body. Starting tomorrow morning, I will choose just ONE protocol from this guide to begin my journey. I will listen to my digestion, honor my second brain, and restore my internal ecosystem with patience and reverence."
            </p>

            <div className="border-t border-[#c9862a]/40 pt-4 flex flex-col sm:flex-row items-center justify-between text-xs md:text-sm font-cinzel text-[#1a3a2a] font-bold">
              <span>Signature: ______________________</span>
              <span className="mt-2 sm:mt-0">Date: ____ / ____ / 2026</span>
            </div>
          </div>

          <div className="p-6 bg-[#1a3a2a] text-[#f5e6c8] rounded-xl border border-[#c9862a] my-8 shadow-lg">
            <p className="font-cinzel text-xl md:text-2xl font-bold text-[#c9862a] mb-2">
              Start with ONE protocol tomorrow morning.
            </p>
            <p className="italic text-base md:text-lg">
              "Just one. Your body will remember what it already knows."
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 my-8 no-print">
            <button 
              onClick={() => onNavigate(2)}
              className="w-full sm:w-auto px-8 py-4 bg-[#1a3a2a] hover:bg-[#2c523d] text-[#c9862a] font-cinzel font-bold rounded-lg border border-[#c9862a] shadow transition-all cursor-pointer flex items-center justify-center space-x-2"
            >
              <span>📜 Return to Table of Contents</span>
            </button>

            <button 
              onClick={() => window.print()}
              className="w-full sm:w-auto px-8 py-4 bg-[#c9862a] hover:bg-[#b07320] text-[#1a3a2a] font-cinzel font-bold rounded-lg shadow transition-all cursor-pointer flex items-center justify-center space-x-2"
            >
              <span>🖨️ Print Sacred Scroll</span>
            </button>
          </div>

          <div className="pt-6 border-t border-[#c9862a]/30 text-xs font-cinzel tracking-widest text-[#2c2c2c]/70 uppercase">
            Share this ancient manuscript with those you love most.
          </div>
        </div>
      </div>
    )
  }
];
