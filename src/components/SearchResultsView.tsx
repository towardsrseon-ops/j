import {ArrowLeft, Search, X} from 'lucide-react';
import {GoogleWordmark} from './GoogleWordmark';

interface SearchResultsViewProps {
  query: string;
  onQueryChange: (value: string) => void;
  onSubmitSearch: (value: string) => void;
  onBackHome: () => void;
  onTriggerG: () => void;
  isArabic: boolean;
}

const SAMPLE_RESULTS = (q: string, isArabic: boolean) =>
  isArabic
    ? [
        {
          site: 'wikipedia.org',
          url: `https://ar.wikipedia.org/wiki/${encodeURIComponent(q)}`,
          title: `${q} - ويكيبيديا`,
          snippet: `تعرف على المعلومات الأساسية والمفاهيم المرتبطة بموضوع ${q} مع روابط لمصادر ومقالات مرجعية ذات صلة.`,
        },
        {
          site: 'docs.python.org',
          url: `https://docs.python.org/3/search.html?q=${encodeURIComponent(q)}`,
          title: `توثيق Python الرسمي — ${q}`,
          snippet: `أمثلة عملية وشرح للمكتبات القياسية والوظائف المتعلقة بالبحث عن ${q}.`,
        },
        {
          site: 'scholar.google.com',
          url: `https://scholar.google.com/scholar?q=${encodeURIComponent(q)}`,
          title: `أبحاث ودراسات حول ${q}`,
          snippet: `تصفح الأوراق العلمية والمقالات الأكاديمية المنشورة حول موضوع ${q}.`,
        },
      ]
    : [
        {
          site: 'en.wikipedia.org',
          url: `https://en.wikipedia.org/wiki/${encodeURIComponent(q)}`,
          title: `${q} - Wikipedia`,
          snippet: `Overview, background, definitions, and related reference topics connected to ${q}.`,
        },
        {
          site: 'docs.python.org',
          url: `https://docs.python.org/3/search.html?q=${encodeURIComponent(q)}`,
          title: `Python Documentation — ${q}`,
          snippet: `Official language reference, standard library modules, and practical usage notes for ${q}.`,
        },
        {
          site: 'scholar.google.com',
          url: `https://scholar.google.com/scholar?q=${encodeURIComponent(q)}`,
          title: `Scholarly articles for ${q}`,
          snippet: `Explore peer-reviewed publications, textbooks, and lecture notes related to ${q}.`,
        },
      ];

export function SearchResultsView({
  query,
  onQueryChange,
  onSubmitSearch,
  onBackHome,
  onTriggerG,
  isArabic,
}: SearchResultsViewProps) {
  const results = SAMPLE_RESULTS(query || (isArabic ? 'بحث' : 'Search'), isArabic);

  return (
    <div
      dir={isArabic ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col bg-white text-[#202124]"
    >
      <header className="border-b border-[#ebebeb] bg-white px-4 sm:px-8 pt-4 pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 max-w-5xl">
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onBackHome}
              aria-label={isArabic ? 'العودة للرئيسية' : 'Back to home'}
              className="p-1.5 rounded-full text-[#5f6368] hover:bg-[#f1f3f4] transition-colors cursor-pointer"
            >
              <ArrowLeft className={`w-5 h-5 ${isArabic ? 'rotate-180' : ''}`} />
            </button>
            <div onClick={onBackHome} className="cursor-pointer">
              <GoogleWordmark onTriggerG={onTriggerG} size="sm" />
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSubmitSearch(query);
            }}
            className="flex-1 max-w-2xl"
          >
            <div className="flex items-center h-11 px-4 rounded-full border border-[#dfe1e5] shadow-xs hover:shadow-md focus-within:shadow-md transition-shadow bg-white gap-3">
              <input
                type="text"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                aria-label={isArabic ? 'بحث' : 'Search'}
                className="flex-1 min-w-0 text-[15px] text-[#202124] bg-transparent focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => onQueryChange('')}
                  aria-label={isArabic ? 'مسح' : 'Clear'}
                  className="p-1 text-[#70757a] hover:text-[#202124] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                aria-label={isArabic ? 'بحث' : 'Search'}
                className="p-1 text-[#4285F4] hover:text-[#1a73e8] cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>

        <nav className="flex items-center gap-6 mt-4 sm:ms-28 text-sm text-[#5f6368]">
          <span className="pb-2 border-b-[3px] border-[#1a73e8] text-[#1a73e8] font-medium whitespace-nowrap">
            {isArabic ? 'الكل' : 'All'}
          </span>
          <span className="pb-2 whitespace-nowrap">{isArabic ? 'صور' : 'Images'}</span>
          <span className="pb-2 whitespace-nowrap">{isArabic ? 'فيديو' : 'Videos'}</span>
          <span className="pb-2 whitespace-nowrap">{isArabic ? 'أخبار' : 'News'}</span>
        </nav>
      </header>

      <main className="flex-1 px-4 sm:px-8 py-6 max-w-3xl sm:ms-28 space-y-7">
        <p className="text-xs text-[#70757a]">
          {isArabic
            ? `عرض نتائج بحث تقريبية عن «${query}»`
            : `Showing sample search results for "${query}"`}
        </p>

        <div className="space-y-7">
          {results.map((res, idx) => (
            <article key={idx} className="space-y-1">
              <div className="text-xs text-[#202124] truncate">
                <span className="font-medium">{res.site}</span>
                <span className="text-[#5f6368]"> · {res.url}</span>
              </div>
              <a
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-xl text-[#1a0dab] hover:underline leading-snug"
              >
                {res.title}
              </a>
              <p className="text-sm text-[#4d5156] leading-relaxed">
                {res.snippet}
              </p>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
