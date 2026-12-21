/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useRef, useState} from 'react';
import {Camera, Grid3x3, Mic, Search, X} from 'lucide-react';
import {GoogleWordmark} from './components/GoogleWordmark';
import {QaModal} from './components/QaModal';
import {SearchResultsView} from './components/SearchResultsView';

const APPS_LIST = [
  {name: 'Search', color: '#4285F4'},
  {name: 'Maps', color: '#34A853'},
  {name: 'YouTube', color: '#EA4335'},
  {name: 'News', color: '#FBBC05'},
  {name: 'Gmail', color: '#EA4335'},
  {name: 'Drive', color: '#34A853'},
  {name: 'Calendar', color: '#4285F4'},
  {name: 'Translate', color: '#4285F4'},
  {name: 'Photos', color: '#FBBC05'},
];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState<string | null>(null);
  const [isQaOpen, setIsQaOpen] = useState(false);
  const [isAppsOpen, setIsAppsOpen] = useState(false);
  const [isArabic, setIsArabic] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const appsMenuRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isAppsOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        appsMenuRef.current &&
        !appsMenuRef.current.contains(e.target as Node)
      ) {
        setIsAppsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [isAppsOpen]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 2200);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    const resetToGoogle = () => {
      setIsQaOpen(false);
      setIsAppsOpen(false);
      setNotice(null);
      setSubmittedQuery(null);
      setSearchQuery('');
    };

    const handleVisibilityChange = () => {
      if (document.hidden || document.visibilityState === 'hidden') {
        resetToGoogle();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', resetToGoogle);
    window.addEventListener('blur', resetToGoogle);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', resetToGoogle);
      window.removeEventListener('blur', resetToGoogle);
    };
  }, []);

  const showNotice = (msg: string) => {
    setNotice(msg);
  };

  const handleSearchSubmit = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) {
      inputRef.current?.focus();
      return;
    }
    setSubmittedQuery(trimmed);
  };

  const handleLucky = () => {
    const q = searchQuery.trim() || (isArabic ? 'البرمجة الآمنة' : 'Python security');
    setSearchQuery(q);
    setSubmittedQuery(q);
  };

  if (submittedQuery !== null) {
    return (
      <>
        <SearchResultsView
          query={searchQuery}
          onQueryChange={setSearchQuery}
          onSubmitSearch={handleSearchSubmit}
          onBackHome={() => setSubmittedQuery(null)}
          onTriggerG={() => setIsQaOpen(true)}
          isArabic={isArabic}
        />
        <QaModal isOpen={isQaOpen} onClose={() => setIsQaOpen(false)} />
      </>
    );
  }

  return (
    <div
      dir={isArabic ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col bg-white text-[#202124]"
    >
      {/* Top Navigation */}
      <header className="flex items-center justify-end gap-4 px-5 py-3 text-[13px] text-[#202124] relative">
        <button
          type="button"
          onClick={() =>
            showNotice(isArabic ? 'خدمة Gmail غير متصلة' : 'Gmail')
          }
          className="hover:underline whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isArabic ? 'Gmail' : 'Gmail'}
        </button>
        <button
          type="button"
          onClick={() =>
            showNotice(isArabic ? 'وضع الصور' : 'Images')
          }
          className="hover:underline whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isArabic ? 'صور' : 'Images'}
        </button>

        <div ref={appsMenuRef} className="relative flex items-center">
          <button
            type="button"
            onClick={() => setIsAppsOpen((prev) => !prev)}
            aria-label={isArabic ? 'تطبيقات Google' : 'Google apps'}
            aria-expanded={isAppsOpen}
            className="w-10 h-10 rounded-full inline-flex items-center justify-center text-[#5f6368] hover:bg-[#f0f0f0] transition-colors cursor-pointer"
          >
            <Grid3x3 className="w-5 h-5" />
          </button>

          {isAppsOpen && (
            <div
              className={`absolute top-12 ${
                isArabic ? 'left-0' : 'right-0'
              } w-64 p-3 rounded-2xl bg-[#f8f9fa] border border-[#dadce0] shadow-lg z-30`}
            >
              <div className="grid grid-cols-3 gap-2 bg-white rounded-xl p-3">
                {APPS_LIST.map((app) => (
                  <button
                    key={app.name}
                    type="button"
                    onClick={() => {
                      setIsAppsOpen(false);
                      showNotice(app.name);
                    }}
                    className="flex flex-col items-center gap-1.5 p-2 rounded-lg hover:bg-[#f1f3f4] transition-colors cursor-pointer"
                  >
                    <span
                      className="w-8 h-8 rounded-full inline-flex items-center justify-center text-white text-xs font-semibold"
                      style={{backgroundColor: app.color}}
                    >
                      {app.name.slice(0, 1)}
                    </span>
                    <span className="text-[11px] text-[#3c4043] truncate w-full text-center">
                      {app.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() =>
            showNotice(isArabic ? 'تسجيل الدخول' : 'Sign in')
          }
          className="px-5 py-2 rounded-md bg-[#1a73e8] hover:bg-[#1b66c9] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isArabic ? 'تسجيل الدخول' : 'Sign in'}
        </button>
      </header>

      {/* Main Search Centerpiece */}
      <main className="flex-1 flex flex-col items-center justify-center px-5 pb-24">
        <div className="mb-7">
          <GoogleWordmark onTriggerG={() => setIsQaOpen(true)} size="lg" />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearchSubmit(searchQuery);
          }}
          className="w-full max-w-[584px]"
        >
          <div className="flex items-center h-[46px] px-4 rounded-full border border-[#dfe1e5] hover:shadow-[0_1px_6px_rgba(32,33,36,0.28)] focus-within:shadow-[0_1px_6px_rgba(32,33,36,0.28)] hover:border-transparent focus-within:border-transparent transition-shadow bg-white gap-3">
            <Search className="w-4 h-4 text-[#9aa0a6] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={isArabic ? 'بحث Google' : 'Search'}
              className="flex-1 min-w-0 bg-transparent text-[16px] text-[#202124] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  inputRef.current?.focus();
                }}
                aria-label={isArabic ? 'مسح البحث' : 'Clear'}
                className="p-1 text-[#70757a] hover:text-[#202124] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                showNotice(
                  isArabic ? 'البحث الصوتي غير متاح حالياً' : 'Voice search unavailable',
                )
              }
              aria-label={isArabic ? 'البحث بالصوت' : 'Search by voice'}
              className="p-1 text-[#4285F4] hover:opacity-80 transition-opacity cursor-pointer"
            >
              <Mic className="w-[18px] h-[18px]" />
            </button>
            <button
              type="button"
              onClick={() =>
                showNotice(
                  isArabic ? 'البحث بالصورة غير متاح حالياً' : 'Search by image unavailable',
                )
              }
              aria-label={isArabic ? 'البحث بالصورة' : 'Search by image'}
              className="p-1 text-[#5f6368] hover:text-[#202124] transition-colors cursor-pointer"
            >
              <Camera className="w-[18px] h-[18px]" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-3 mt-7">
            <button
              type="submit"
              className="h-9 px-4 rounded bg-[#f8f9fa] border border-[#f8f9fa] hover:border-[#dadce0] hover:shadow-[0_1px_1px_rgba(0,0,0,0.1)] text-sm text-[#3c4043] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isArabic ? 'بحث Google' : 'Google Search'}
            </button>
            <button
              type="button"
              onClick={handleLucky}
              className="h-9 px-4 rounded bg-[#f8f9fa] border border-[#f8f9fa] hover:border-[#dadce0] hover:shadow-[0_1px_1px_rgba(0,0,0,0.1)] text-sm text-[#3c4043] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isArabic ? 'ضربة حظ' : "I'm Feeling Lucky"}
            </button>
          </div>
        </form>

        <div className="mt-7 text-[13px] text-[#4d5156] flex items-center gap-2">
          <span>{isArabic ? 'محرّك بحث Google متوفّر باللغة:' : 'Google offered in:'}</span>
          <button
            type="button"
            onClick={() => setIsArabic((prev) => !prev)}
            className="text-[#1a0dab] hover:underline cursor-pointer"
          >
            {isArabic ? 'English' : 'العربية'}
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#f2f2f2] text-[#70757a] text-sm mt-auto">
        <div className="px-7 py-3 border-b border-[#dadce0]">
          <span>{isArabic ? 'العراق' : 'Iraq'}</span>
        </div>
        <div className="px-7 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-wrap items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => showNotice(isArabic ? 'حول Google' : 'About')}
              className="hover:underline whitespace-nowrap cursor-pointer"
            >
              {isArabic ? 'حول' : 'About'}
            </button>
            <button
              type="button"
              onClick={() => showNotice(isArabic ? 'الإعلانات' : 'Advertising')}
              className="hover:underline whitespace-nowrap cursor-pointer"
            >
              {isArabic ? 'الإعلانات' : 'Advertising'}
            </button>
            <button
              type="button"
              onClick={() => showNotice(isArabic ? 'الأعمال' : 'Business')}
              className="hover:underline whitespace-nowrap cursor-pointer"
            >
              {isArabic ? 'الأعمال' : 'Business'}
            </button>
            <button
              type="button"
              onClick={() =>
                showNotice(isArabic ? 'آلية عمل البحث' : 'How Search works')
              }
              className="hover:underline whitespace-nowrap cursor-pointer"
            >
              {isArabic ? 'آلية عمل البحث' : 'How Search works'}
            </button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => showNotice(isArabic ? 'الخصوصية' : 'Privacy')}
              className="hover:underline whitespace-nowrap cursor-pointer"
            >
              {isArabic ? 'الخصوصية' : 'Privacy'}
            </button>
            <button
              type="button"
              onClick={() => showNotice(isArabic ? 'البنود' : 'Terms')}
              className="hover:underline whitespace-nowrap cursor-pointer"
            >
              {isArabic ? 'البنود' : 'Terms'}
            </button>
            <button
              type="button"
              onClick={() => showNotice(isArabic ? 'الإعدادات' : 'Settings')}
              className="hover:underline whitespace-nowrap cursor-pointer"
            >
              {isArabic ? 'الإعدادات' : 'Settings'}
            </button>
          </div>
        </div>
      </footer>

      {/* Subtle transient notice */}
      {notice && (
        <div
          role="status"
          className="fixed bottom-16 left-1/2 -translate-x-1/2 px-4 py-2 rounded-lg bg-[#202124] text-white text-xs shadow-lg z-40"
        >
          {notice}
        </div>
      )}

      {/* Hidden Q&A Modal triggered by double-clicking/double-tapping 'g' or 'G' */}
      <QaModal isOpen={isQaOpen} onClose={() => setIsQaOpen(false)} />
    </div>
  );
}
