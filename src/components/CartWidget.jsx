export default function CartWidget({ count = 3 }) {
  return (
    <button type="button" className="btn btn-outline-light position-relative">
      <span role="img" aria-label="carrito">🛒</span>
      <span
        className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
        style={{ fontSize: '0.7rem' }}
      >
        {count}
        <span className="visually-hidden">productos en el carrito</span>
      </span>
    </button>
  );
}
