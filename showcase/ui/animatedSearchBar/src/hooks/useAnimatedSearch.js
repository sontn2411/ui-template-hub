import { useCallback, useEffect, useRef, useState } from 'react';
import { measureSearchResultsLayout } from '../utils/layoutMeasurement';

const SEARCH_DELAY_MS = 1500;

/**
 * Manages search bar expansion, simulated search state, and portal card layout measurements.
 */
export function useAnimatedSearch() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [portalCenter, setPortalCenter] = useState({ x: 0, y: 0 });
  const [cardTargets, setCardTargets] = useState([]);
  const [isMeasured, setIsMeasured] = useState(false);

  const inputRef = useRef(null);
  const searchBarRef = useRef(null);
  const ghostGridRef = useRef(null);

  useEffect(() => {
    if (isExpanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isExpanded]);

  const measureLayout = useCallback(() => {
    const measurement = measureSearchResultsLayout(searchBarRef.current, ghostGridRef.current);
    if (!measurement) {
      return;
    }
    setPortalCenter(measurement.portalCenter);
    setCardTargets(measurement.cardTargets);
  }, []);

  const handleExpand = () => {
    if (!isExpanded) {
      setIsExpanded(true);
    }
  };

  const handleQueryChange = (event) => {
    setQuery(event.target.value);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && query.trim() !== '') {
      setIsSearching(true);
      setShowResults(false);
      setIsMeasured(false);

      setTimeout(() => {
        setIsSearching(false);
        setShowResults(true);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            measureLayout();
            setIsMeasured(true);
          });
        });
      }, SEARCH_DELAY_MS);
    }
  };

  const handleBlur = () => {
    if (query === '' && !showResults) {
      setIsExpanded(false);
    }
  };

  return {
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
  };
}
