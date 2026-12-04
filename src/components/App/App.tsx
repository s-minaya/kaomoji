import { useState } from 'react';
import { categoryList } from '../../data/categories';
import { kaomojiList } from '../../data/kaomojis';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import type { CategoryFilterValue } from '../../types/kaomoji';
import { filterKaomojis } from '../../utils/filterKaomojis';
import CategoryFilter from '../CategoryFilter/CategoryFilter';
import CopyToast from '../CopyToast/CopyToast';
import EmptyState from '../EmptyState/EmptyState';
import Footer from '../Footer/Footer';
import Header from '../Header/Header';
import KaomojiGrid from '../KaomojiGrid/KaomojiGrid';
import SearchBar from '../SearchBar/SearchBar';
import './App.scss';

function App() {
  const [searchText, setSearchText] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] =
    useState<CategoryFilterValue>('all');
  const { copyStatus, copiedText, copyCount, copyText, resetCopyStatus } =
    useCopyToClipboard();

  // POR QUÉ: sin useMemo. Filtrar ~230 elementos en cada pulsación cuesta
  // microsegundos; memorizarlo solo añadiría complejidad.
  const visibleKaomojiList = filterKaomojis(kaomojiList, {
    searchText,
    categoryId: selectedCategoryId,
  });
  const hasResults = visibleKaomojiList.length > 0;

  return (
    <div className="app">
      <Header />

      <main className="app__main">
        {/* ── Buscador y filtros ─── */}
        <div className="app__controls">
          <SearchBar searchText={searchText} onSearchChange={setSearchText} />
          <CategoryFilter
            categoryList={categoryList}
            kaomojiList={kaomojiList}
            selectedCategoryId={selectedCategoryId}
            onCategoryChange={setSelectedCategoryId}
          />
        </div>

        {/* ── Resultados ─── */}
        <KaomojiGrid kaomojiList={visibleKaomojiList} onCopy={copyText} />
        {!hasResults && <EmptyState />}
      </main>

      <Footer />

      <CopyToast
        copyStatus={copyStatus}
        copiedText={copiedText}
        copyCount={copyCount}
        onClose={resetCopyStatus}
      />
    </div>
  );
}

export default App;
