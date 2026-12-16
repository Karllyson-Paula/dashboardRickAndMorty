// Botoes de anterior e proxima pagina
// Uso o mesmo componente nas duas telas para nao repetir tanto codigo
function Pagination({ page, totalPages, onPrevious, onNext }) {
  return (
    <div className="pagination">
      <button onClick={onPrevious} disabled={page <= 1}>
        Anterior
      </button>
      <span>
        Página {page} de {totalPages}
      </span>
      <button onClick={onNext} disabled={page >= totalPages}>
        Próxima
      </button>
    </div>
  );
}

export default Pagination;
