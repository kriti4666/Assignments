import React from 'react'

const Pagination = ({page, setPage, pages}) => {
  return (
    <div >
      <button style={{cursor: "pointer"}} disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
      <span>{page}/{pages}</span>
      <button disabled={page === pages} onClick={() => setPage(page + 1)}>Next</button>
    </div>
  )
}

export default Pagination