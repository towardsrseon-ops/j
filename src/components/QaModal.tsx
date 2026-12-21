import {useEffect, useMemo, useRef, useState} from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileText,
  Search,
  X,
} from 'lucide-react';
import {LAB_META, LAB_QUESTIONS} from '../data/questions';
import {PythonCodeBlock} from './PythonCodeBlock';

interface QaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function QaModal({isOpen, onClose}: QaModalProps) {
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'all' | 'single'>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [hiddenSolutions, setHiddenSolutions] = useState<Record<number, boolean>>(
    {},
  );
  const searchInputRef = useRef<HTMLInputElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setViewMode('all');
      setActiveIndex(0);
      setHiddenSolutions({});
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const filteredQuestions = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return LAB_QUESTIONS;

    return LAB_QUESTIONS.filter((q) => {
      const numMatch =
        q.label.toLowerCase() === trimmed ||
        String(q.id) === trimmed ||
        `q${q.id}`.includes(trimmed);
      const textMatch =
        q.topic.toLowerCase().includes(trimmed) ||
        q.question.toLowerCase().includes(trimmed) ||
        q.solution.toLowerCase().includes(trimmed) ||
        (q.conditions?.some((c) => c.toLowerCase().includes(trimmed)) ?? false);
      return numMatch || textMatch;
    });
  }, [query]);

  useEffect(() => {
    if (activeIndex >= filteredQuestions.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, filteredQuestions.length]);

  if (!isOpen) return null;

  const toggleSolution = (id: number) => {
    setHiddenSolutions((prev) => ({...prev, [id]: !prev[id]}));
  };

  const allHidden =
    filteredQuestions.length > 0 &&
    filteredQuestions.every((q) => hiddenSolutions[q.id]);

  const handleToggleAllSolutions = () => {
    const next: Record<number, boolean> = {...hiddenSolutions};
    const targetHidden = !allHidden;
    filteredQuestions.forEach((q) => {
      next[q.id] = targetHidden;
    });
    setHiddenSolutions(next);
  };

  const handleJumpTo = (questionId: number) => {
    if (query.trim()) {
      setQuery('');
    }
    if (viewMode === 'single') {
      const idx = LAB_QUESTIONS.findIndex((q) => q.id === questionId);
      setActiveIndex(idx >= 0 ? idx : 0);
      scrollContainerRef.current?.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }
    const target = document.getElementById(`lab-question-${questionId}`);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const displayedQuestions =
    viewMode === 'single' && filteredQuestions.length > 0
      ? [filteredQuestions[activeIndex] ?? filteredQuestions[0]]
      : filteredQuestions;

  return (
    <div
      dir="ltr"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qa-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-0 sm:p-5 animate-backdrop-fade"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex flex-col w-full h-full sm:h-[90vh] sm:max-w-4xl bg-white sm:rounded-2xl shadow-2xl overflow-hidden animate-modal-reveal">
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-7 pt-5 pb-4 border-b border-[#e8eaed] bg-white shrink-0">
          <div className="min-w-0">
            <h2
              id="qa-modal-title"
              className="text-lg sm:text-xl font-semibold text-[#202124] tracking-tight"
            >
              {LAB_META.course}
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-[#5f6368]">
              <span>{LAB_META.stage}</span>
              <span aria-hidden="true"> · </span>
              <span>{LAB_META.preparedBy}</span>
              <span aria-hidden="true"> · </span>
              <span>{LAB_META.assistant}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#5f6368] hover:text-[#202124] hover:bg-[#f1f3f4] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & controls */}
        <div className="px-5 sm:px-7 py-3.5 border-b border-[#e8eaed] bg-[#f8f9fa] shrink-0 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#5f6368] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by question number (e.g. Q5), topic, or code..."
                className="w-full h-10 pl-10 pr-9 rounded-lg border border-[#dadce0] bg-white text-sm text-[#202124] placeholder:text-[#70757a] focus:outline-none focus:border-[#1a73e8] focus:ring-2 focus:ring-[#1a73e8]/15 transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5f6368] hover:text-[#202124] rounded-full cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="inline-flex items-center p-0.5 bg-[#e8eaed] rounded-lg">
                <button
                  type="button"
                  onClick={() => setViewMode('all')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    viewMode === 'all'
                      ? 'bg-white text-[#202124] shadow-xs'
                      : 'text-[#5f6368] hover:text-[#202124]'
                  }`}
                >
                  All ({filteredQuestions.length})
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('single')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    viewMode === 'single'
                      ? 'bg-white text-[#202124] shadow-xs'
                      : 'text-[#5f6368] hover:text-[#202124]'
                  }`}
                >
                  Single
                </button>
              </div>

              <button
                type="button"
                onClick={handleToggleAllSolutions}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#3c4043] bg-white border border-[#dadce0] hover:bg-[#f1f3f4] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {allHidden ? (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>Show All</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Hide All</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Quick Jump Q1-Q16 */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {LAB_QUESTIONS.map((q, idx) => {
              const isSelected =
                viewMode === 'single' &&
                !query.trim() &&
                filteredQuestions[activeIndex]?.id === q.id;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    if (viewMode === 'single' && !query.trim()) {
                      setActiveIndex(idx);
                      scrollContainerRef.current?.scrollTo({
                        top: 0,
                        behavior: 'smooth',
                      });
                    } else {
                      handleJumpTo(q.id);
                    }
                  }}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                    isSelected
                      ? 'bg-[#1a73e8] text-white'
                      : 'text-[#3c4043] bg-white border border-[#dadce0] hover:border-[#1a73e8] hover:text-[#1a73e8]'
                  }`}
                >
                  {q.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Questions list */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 space-y-8 bg-white"
        >
          {displayedQuestions.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-base font-medium text-[#202124]">
                No matching questions found
              </p>
              <p className="mt-1 text-sm text-[#5f6368]">
                Try searching for a number like Q1 or a keyword like password,
                IP, or hash.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 px-4 py-2 text-sm font-medium text-[#1a73e8] hover:bg-[#e8f0fe] rounded-lg transition-colors cursor-pointer"
              >
                Reset Search
              </button>
            </div>
          ) : (
            displayedQuestions.map((item) => {
              const isHidden = Boolean(hiddenSolutions[item.id]);
              return (
                <article
                  key={item.id}
                  id={`lab-question-${item.id}`}
                  className="scroll-mt-4 pb-8 border-b border-[#e8eaed] last:border-b-0 last:pb-2"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5 min-w-0">
                      <div className="text-xs text-[#5f6368] tabular-nums">
                        <span className="font-semibold text-[#c5221f]">
                          {item.label}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span>{item.topic}</span>
                        <span aria-hidden="true"> · </span>
                        <span>Page {item.page}</span>
                      </div>
                      <h3 className="text-[15px] sm:text-base font-medium text-[#202124] leading-relaxed">
                        {item.question}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleSolution(item.id)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#5f6368] hover:text-[#202124] hover:bg-[#f1f3f4] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isHidden ? (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>Show Answer</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Hide</span>
                        </>
                      )}
                    </button>
                  </div>

                  {item.conditions && item.conditions.length > 0 && (
                    <div className="mt-3 text-sm text-[#3c4043]">
                      <p className="text-xs font-medium text-[#5f6368] mb-1">
                        Conditions
                      </p>
                      <ul className="list-disc list-inside space-y-0.5 text-[#3c4043]">
                        {item.conditions.map((cond, idx) => (
                          <li key={idx}>{cond}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {!isHidden && (
                    <div className="mt-4">
                      <PythonCodeBlock code={item.solution} />
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-3 border-t border-[#e8eaed] bg-[#f8f9fa] shrink-0 text-xs text-[#5f6368]">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href={LAB_META.pdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#1a73e8] hover:underline whitespace-nowrap shrink-0"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Open Original PDF</span>
            </a>
            <span className="hidden sm:inline text-[#dadce0]">|</span>
            <span className="hidden sm:inline truncate">
              Press Esc to return to Google
            </span>
          </div>

          {viewMode === 'single' && filteredQuestions.length > 1 ? (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setActiveIndex((prev) =>
                    prev > 0 ? prev - 1 : filteredQuestions.length - 1,
                  );
                  scrollContainerRef.current?.scrollTo({
                    top: 0,
                    behavior: 'smooth',
                  });
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#dadce0] bg-white text-[#202124] hover:bg-[#f1f3f4] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>
              <span className="tabular-nums text-[#3c4043] min-w-[3.5rem] text-center">
                {activeIndex + 1} / {filteredQuestions.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  setActiveIndex((prev) =>
                    prev < filteredQuestions.length - 1 ? prev + 1 : 0,
                  );
                  scrollContainerRef.current?.scrollTo({
                    top: 0,
                    behavior: 'smooth',
                  });
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#dadce0] bg-white text-[#202124] hover:bg-[#f1f3f4] transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded-md text-[#3c4043] hover:text-[#202124] hover:bg-[#e8eaed] transition-colors cursor-pointer"
            >
              Close
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
