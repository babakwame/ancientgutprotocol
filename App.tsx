import { useState, useEffect, useRef } from 'react';
import { pages } from './pagesData';
import { 
  Volume2, 
  VolumeX, 
  Bookmark, 
  BookmarkCheck, 
  Search, 
  Printer, 
  ChevronLeft, 
  ChevronRight, 
  X,
  Edit3,
  Share2
} from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [fadeAnim, setFadeAnim] = useState<boolean>(true);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [bookmarkedPages, setBookmarkedPages] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('ancient_gut_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [userNotes, setUserNotes] = useState<string>(() => {
    try {
      return localStorage.getItem('ancient_gut_notes') || '';
    } catch {
      return '';
    }
  });

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showSearchModal, setShowSearchModal] = useState<boolean>(false);
  const [showNotesDrawer, setShowNotesDrawer] = useState<boolean>(false);
  const [showTocDropdown, setShowTocDropdown] = useState<boolean>(false);
  const [showShareToast, setShowShareToast] = useState<boolean>(false);

  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Handle page change with fade
  const navigateToPage = (pageNum: number) => {
    if (pageNum < 1 || pageNum > pages.length) return;
    setFadeAnim(false);
    setTimeout(() => {
      setCurrentPage(pageNum);
      setFadeAnim(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 200);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'ArrowRight') {
        navigateToPage(currentPage + 1);
      } else if (e.key === 'ArrowLeft') {
        navigateToPage(currentPage - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage]);

  // Save Bookmarks & Notes
  useEffect(() => {
    try {
      localStorage.setItem('ancient_gut_bookmarks', JSON.stringify(bookmarkedPages));
    } catch (err) {
      console.error(err);
    }
  }, [bookmarkedPages]);

  useEffect(() => {
    try {
      localStorage.setItem('ancient_gut_notes', userNotes);
    } catch (err) {
      console.error(err);
    }
  }, [userNotes]);

  // Toggle Bookmark
  const toggleBookmark = (id: number) => {
    if (bookmarkedPages.includes(id)) {
      setBookmarkedPages(bookmarkedPages.filter(b => b !== id));
    } else {
      setBookmarkedPages([...bookmarkedPages, id]);
    }
  };

  // Web Audio Ambience Generator
  const toggleAudio = () => {
    if (isPlayingAudio) {
      if (oscillatorRef.current && gainNodeRef.current) {
        try {
          gainNodeRef.current.gain.setTargetAtTime(0, audioContextRef.current!.currentTime, 0.5);
          setTimeout(() => {
            oscillatorRef.current?.stop();
            oscillatorRef.current?.disconnect();
            audioContextRef.current?.close();
            audioContextRef.current = null;
          }, 500);
        } catch {
          // ignore
        }
      }
      setIsPlayingAudio(false);
    } else {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioContextClass();
        audioContextRef.current = ctx;

        // Create an ambient drone (Tibetan Bowl frequency ~ 136.1 Hz OM frequency)
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(136.1, ctx.currentTime); // C# frequency

        // Add slow vibrato/tremolo effect via LFO
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.setValueAtTime(0.25, ctx.currentTime);
        lfoGain.gain.setValueAtTime(2, ctx.currentTime);
        lfo.connect(osc.frequency);
        lfo.start();

        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.setTargetAtTime(0.12, ctx.currentTime, 1);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();

        oscillatorRef.current = osc;
        gainNodeRef.current = gain;
        setIsPlayingAudio(true);
      } catch (err) {
        console.error("Audio Context not supported or allowed", err);
      }
    }
  };

  // Filter pages for search
  const filteredPages = pages.filter(p => 
    p.chapterTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.id.toString() === searchQuery
  );

  // Share Simulation
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Ancient Gut Cleanse Protocol',
        text: 'Discover 24 sacred protocols to restore your gut microbiome.',
        url: window.location.href,
      }).catch(() => setShowShareToast(true));
    } else {
      setShowShareToast(true);
      setTimeout(() => setShowShareToast(false), 3000);
    }
  };

  const activePageObj = pages.find(p => p.id === currentPage) || pages[0];

  return (
    <div className="min-h-screen bg-[#f5e6c8] text-[#2c2c2c] flex flex-col font-lora relative selection:bg-[#c9862a] selection:text-[#1a3a2a]">
      {/* Background Parchment Noise Texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#1a3a2a_1px,transparent_1px)] [background-size:16px_16px] z-0"></div>

      {/* TOP PREMIUM HEADER */}
      <header className="sticky top-0 z-40 bg-[#1a3a2a] text-[#f5e6c8] border-b-2 border-[#c9862a] px-4 py-3 shadow-md">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigateToPage(1)}>
            <span className="text-2xl">🏺</span>
            <div className="hidden sm:block">
              <h1 className="font-cinzel text-lg font-bold tracking-wider text-[#c9862a] leading-none">
                ANCIENT GUT PROTOCOL
              </h1>
              <span className="text-xs text-[#f5e6c8]/70 font-cinzel tracking-widest uppercase">
                24 Sacred Restorations
              </span>
            </div>
          </div>

          {/* Quick Chapter Selector */}
          <div className="relative flex-1 max-w-xs mx-4">
            <button 
              onClick={() => setShowTocDropdown(!showTocDropdown)}
              className="w-full bg-[#2c2c2c] text-[#f5e6c8] border border-[#c9862a]/60 rounded px-3 py-1.5 text-xs md:text-sm font-cinzel flex items-center justify-between hover:border-[#c9862a] transition-colors"
            >
              <span className="truncate mr-2">
                {currentPage}. {activePageObj.chapterTitle}
              </span>
              <span className="text-[#c9862a] font-bold">▼</span>
            </button>

            {showTocDropdown && (
              <div className="absolute left-0 right-0 top-full mt-1 bg-[#1a3a2a] border-2 border-[#c9862a] rounded-lg shadow-xl max-h-80 overflow-y-auto z-50 divide-y divide-[#c9862a]/20">
                <div className="p-2 bg-[#2c2c2c] text-xs font-cinzel font-bold text-[#c9862a] tracking-wider uppercase flex justify-between items-center">
                  <span>Select Chapter</span>
                  <button onClick={() => setShowTocDropdown(false)} className="text-[#f5e6c8] hover:text-white">✕</button>
                </div>
                {pages.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      navigateToPage(p.id);
                      setShowTocDropdown(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs md:text-sm font-lora hover:bg-[#c9862a]/20 flex items-center justify-between ${
                      p.id === currentPage ? 'bg-[#c9862a]/30 text-[#c9862a] font-bold' : 'text-[#f5e6c8]'
                    }`}
                  >
                    <span className="truncate pr-2 font-cinzel">{p.id}. {p.chapterTitle}</span>
                    {bookmarkedPages.includes(p.id) && <span className="text-[#c9862a]">★</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-1 sm:space-x-3">
            <button
              onClick={toggleAudio}
              title={isPlayingAudio ? "Mute Sacred Ambience" : "Play Sacred Ambience"}
              className={`p-2 rounded-full border transition-all ${
                isPlayingAudio ? 'bg-[#c9862a] text-[#1a3a2a] border-[#c9862a]' : 'border-[#c9862a]/40 text-[#c9862a] hover:bg-[#c9862a]/10'
              }`}
            >
              {isPlayingAudio ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>

            <button
              onClick={() => toggleBookmark(currentPage)}
              title={bookmarkedPages.includes(currentPage) ? "Remove Bookmark" : "Bookmark this Page"}
              className={`p-2 rounded-full border transition-all ${
                bookmarkedPages.includes(currentPage) ? 'bg-[#c9862a] text-[#1a3a2a] border-[#c9862a]' : 'border-[#c9862a]/40 text-[#c9862a] hover:bg-[#c9862a]/10'
              }`}
            >
              {bookmarkedPages.includes(currentPage) ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
            </button>

            <button
              onClick={() => setShowSearchModal(true)}
              title="Search Protocols"
              className="p-2 rounded-full border border-[#c9862a]/40 text-[#c9862a] hover:bg-[#c9862a]/10 transition-all hidden sm:flex items-center"
            >
              <Search size={18} />
            </button>

            <button
              onClick={() => setShowNotesDrawer(!showNotesDrawer)}
              title="Sacred Journal / Notes"
              className={`p-2 rounded-full border transition-all hidden sm:flex items-center ${
                showNotesDrawer ? 'bg-[#c9862a] text-[#1a3a2a] border-[#c9862a]' : 'border-[#c9862a]/40 text-[#c9862a] hover:bg-[#c9862a]/10'
              }`}
            >
              <Edit3 size={18} />
            </button>

            <button
              onClick={handleShare}
              title="Share Protocol"
              className="p-2 rounded-full border border-[#c9862a]/40 text-[#c9862a] hover:bg-[#c9862a]/10 transition-all"
            >
              <Share2 size={18} />
            </button>

            <button
              onClick={() => window.print()}
              title="Print Protocol Scroll"
              className="p-2 rounded-full border border-[#c9862a]/40 text-[#c9862a] hover:bg-[#c9862a]/10 transition-all hidden md:flex items-center"
            >
              <Printer size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* SHARE TOAST */}
      {showShareToast && (
        <div className="fixed top-16 left-1/2 transform -translate-x-1/2 z-50 bg-[#c9862a] text-[#1a3a2a] px-6 py-3 rounded-lg shadow-2xl font-cinzel font-bold text-sm border-2 border-[#1a3a2a] animate-bounce">
          ✨ Sacred Link Copied to Clipboard! (Simulated Share)
        </div>
      )}

      {/* SEARCH MODAL */}
      {showSearchModal && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#fdf6e3] border-4 border-[#c9862a] rounded-xl max-w-lg w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#c9862a]/30 mb-4">
              <h3 className="font-cinzel text-xl font-bold text-[#1a3a2a] flex items-center">
                <Search className="mr-2 text-[#c9862a]" /> Search Sacred Protocols
              </h3>
              <button onClick={() => setShowSearchModal(false)} className="text-gray-500 hover:text-black">
                <X size={24} />
              </button>
            </div>

            <input 
              type="text" 
              placeholder="Search terms (e.g. Salt, Ghee, Olive Oil, Fasting)..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border-2 border-[#c9862a] rounded-lg p-3 font-lora text-lg focus:outline-none focus:ring-2 focus:ring-[#c9862a] mb-4"
              autoFocus
            />

            <div className="max-h-60 overflow-y-auto space-y-2">
              {filteredPages.length > 0 ? (
                filteredPages.map(p => (
                  <div
                    key={p.id}
                    onClick={() => {
                      navigateToPage(p.id);
                      setShowSearchModal(false);
                      setSearchQuery('');
                    }}
                    className="p-3 bg-[#f5e6c8] hover:bg-[#c9862a]/20 border border-[#c9862a]/40 rounded cursor-pointer transition-colors flex justify-between items-center"
                  >
                    <span className="font-cinzel font-bold text-[#1a3a2a]">Page {p.id}: {p.chapterTitle}</span>
                    <span className="text-xs font-cinzel bg-[#1a3a2a] text-[#c9862a] px-2 py-1 rounded">Open ➔</span>
                  </div>
                ))
              ) : (
                <p className="text-center font-lora italic text-gray-500 py-4">No sacred records match your query.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* NOTES DRAWER */}
      {showNotesDrawer && (
        <div className="fixed right-0 top-14 bottom-16 w-80 bg-[#fdf6e3] border-l-4 border-[#c9862a] z-40 p-6 shadow-2xl overflow-y-auto flex flex-col">
          <div className="flex items-center justify-between pb-3 border-b border-[#c9862a]/30 mb-4">
            <h3 className="font-cinzel font-bold text-lg text-[#1a3a2a] flex items-center">
              <Edit3 className="mr-2 text-[#c9862a]" size={20} /> Sacred Journal
            </h3>
            <button onClick={() => setShowNotesDrawer(false)} className="text-gray-500 hover:text-black">
              <X size={20} />
            </button>
          </div>
          <p className="text-xs font-lora text-[#2c2c2c]/80 mb-3 italic">
            Jot down your daily reflections, commitment dates, or custom morning protocol stack below. (Saved instantly to your device).
          </p>
          <textarea
            value={userNotes}
            onChange={(e) => setUserNotes(e.target.value)}
            placeholder="Write your ancient protocol notes here..."
            className="flex-1 w-full bg-[#f5e6c8] border-2 border-[#c9862a]/60 rounded p-3 font-lora text-sm focus:outline-none focus:border-[#c9862a] resize-none"
          />
        </div>
      )}

      {/* MAIN CONTAINER */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 pb-32 z-10">
        {/* Progress Bar */}
        <div className="w-full bg-[#c9862a]/20 h-1.5 rounded-full mb-6 overflow-hidden max-w-md mx-auto no-print">
          <div 
            className="bg-[#c9862a] h-full transition-all duration-300 ease-out"
            style={{ width: `${(currentPage / pages.length) * 100}%` }}
          ></div>
        </div>

        {/* Page Content with CSS Fade */}
        <div 
          className={`transition-opacity duration-400 ease-in-out bg-[#fdf6e3] rounded-2xl shadow-xl border-2 border-[#c9862a]/40 min-h-[60vh] print:border-none print:shadow-none ${
            fadeAnim ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {activePageObj.render(navigateToPage)}
        </div>
      </main>

      {/* FIXED BOTTOM NAVIGATION BAR */}
      <footer className="fixed bottom-0 left-0 right-0 z-40 bg-[#1a3a2a] text-[#f5e6c8] border-t-2 border-[#c9862a] py-3 px-4 shadow-xl no-print">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigateToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className={`flex items-center space-x-1 px-4 py-2 rounded font-cinzel font-bold text-sm tracking-wider transition-all ${
              currentPage === 1 ? 'opacity-30 cursor-not-allowed text-gray-500 bg-transparent' : 'bg-[#c9862a] text-[#1a3a2a] hover:bg-[#b07320] cursor-pointer'
            }`}
          >
            <ChevronLeft size={18} />
            <span className="hidden sm:inline">Previous Scroll</span>
          </button>

          <div className="flex flex-col items-center">
            <span className="font-cinzel font-bold text-base md:text-lg tracking-widest text-[#c9862a]">
              PAGE {currentPage} OF {pages.length}
            </span>
            <span className="text-[10px] text-gray-400 font-lora hidden sm:block">
              Use arrow keys (← →) to turn pages
            </span>
          </div>

          <button
            onClick={() => navigateToPage(currentPage + 1)}
            disabled={currentPage === pages.length}
            className={`flex items-center space-x-1 px-4 py-2 rounded font-cinzel font-bold text-sm tracking-wider transition-all ${
              currentPage === pages.length ? 'opacity-30 cursor-not-allowed text-gray-500 bg-transparent' : 'bg-[#c9862a] text-[#1a3a2a] hover:bg-[#b07320] cursor-pointer'
            }`}
          >
            <span className="hidden sm:inline">Next Scroll</span>
            <ChevronRight size={18} />
          </button>
        </div>
      </footer>
    </div>
  );
}
