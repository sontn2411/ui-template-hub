export function GhostResultsGrid({ gridRef, products }) {
  return (
    <div
      ref={gridRef}
      style={{
        position: 'absolute',
        top: 32,
        width: '100%',
        maxWidth: 860,
        paddingTop: 80,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: 24,
        visibility: 'hidden',
        pointerEvents: 'none',
        zIndex: -1,
      }}
    >
      {products.map((product) => (
        <div key={product.id} data-card="true" style={{ height: 320, borderRadius: 20 }} />
      ))}
    </div>
  );
}
