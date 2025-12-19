import React from 'react';

interface PaginationProps {
  page: number;
  setPage: (page: number) => void;
  pages: number;
}

const Pagination: React.FC<PaginationProps> = ({ page, setPage, pages }) => {
  return (
    <div style={{ margin: "20px 0", display: "flex", alignItems: "center", gap: "10px" }}>
      <button 
        style={{ 
          cursor: page === 1 ? "not-allowed" : "pointer",
          padding: "8px 16px",
          border: "1px solid #ccc",
          borderRadius: "4px",
          backgroundColor: page === 1 ? "#f0f0f0" : "#fff",
        }} 
        disabled={page === 1} 
        onClick={() => setPage(page - 1)}
      >
        Prev
      </button>
      <span style={{ padding: "0 10px" }}>
        {page} / {pages}
      </span>
      <button 
        style={{ 
          cursor: page === pages ? "not-allowed" : "pointer",
          padding: "8px 16px",
          border: "1px solid #ccc",
          borderRadius: "4px",
          backgroundColor: page === pages ? "#f0f0f0" : "#fff",
        }} 
        disabled={page === pages} 
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;

