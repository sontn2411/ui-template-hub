import { AnimatePresence } from 'framer-motion';
import { GhostResultsGrid } from './components/GhostResultsGrid';
import { ProductCard } from './components/ProductCard';
import { SearchBar } from './components/SearchBar';
import { PRODUCTS } from './data/products';
import { useAnimatedSearch } from './hooks/useAnimatedSearch';

export default function App() {
  const {
    isExpanded,
    query,
    isSearching,
    showResults,
    portalCenter,
    cardTargets,
    isMeasured,
    inputRef,
    searchBarRef,
    ghostGridRef,
    handleExpand,
    handleQueryChange,
    handleKeyDown,
    handleBlur,
  } = useAnimatedSearch();

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginTop: 120,
      }}
    >
      <SearchBar
        searchBarRef={searchBarRef}
        inputRef={inputRef}
        isExpanded={isExpanded}
        isSearching={isSearching}
        query={query}
        onExpand={handleExpand}
        onQueryChange={handleQueryChange}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
      />

      {showResults && <GhostResultsGrid gridRef={ghostGridRef} products={PRODUCTS} />}

      <AnimatePresence>
        {showResults && isMeasured && cardTargets.length > 0 && (
          <>
            {PRODUCTS.map((product, index) => {
              const target = cardTargets[index];
              return target ? (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  portalCenter={portalCenter}
                  target={target}
                />
              ) : null;
            })}
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
