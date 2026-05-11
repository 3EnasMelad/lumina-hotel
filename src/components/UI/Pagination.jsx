export default function Pagination({ currentPage, totalPages, onPageChange }) {
  return (
    <div className="flex justify-center items-center gap-2 mt-6">
      <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} 
        className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 disabled:opacity-50 hover:bg-gray-300 transition">Prev</button>
      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
        const p = Math.max(1, Math.min(currentPage - 2, totalPages - 4));
        const page = p + i;
        return page <= totalPages ? (
          <button key={page} onClick={() => onPageChange(page)} 
            className={`w-8 h-8 rounded text-sm font-medium transition ${page === currentPage ? 'bg-lumina-600 text-white' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300'}`}>
            {page}
          </button>
        ) : null;
      })}
      <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} 
        className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 disabled:opacity-50 hover:bg-gray-300 transition">Next</button>
    </div>
  );
}