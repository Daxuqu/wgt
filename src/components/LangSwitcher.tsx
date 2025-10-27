import { useLang } from '@/contexts/langContext';

const LangSwitcher = () => {
  const { lang, setLang } = useLang();

  return (
    <div className="relative">
      <button 
        className="flex items-center space-x-2 py-1 px-3 rounded-full border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
      >
        <span className={`w-2 h-2 rounded-full ${lang === 'zh' ? 'bg-blue-700' : 'bg-gray-300'}`}></span>
        <span className={lang === 'zh' ? 'font-bold' : 'opacity-70'}>中文</span>
        
        <span className={`w-2 h-2 rounded-full ${lang === 'en' ? 'bg-blue-700' : 'bg-gray-300'}`}></span>
        <span className={lang === 'en' ? 'font-bold' : 'opacity-70'}>EN</span>
      </button>
    </div>
  );
};

export default LangSwitcher;