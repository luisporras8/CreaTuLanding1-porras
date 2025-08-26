export default function ItemListContainer({ greeting }) {
  return (
    <div className="container text-center mt-5">
      <h1 className="display-4">{greeting}</h1>
      <p className="lead">Explora nuestros productos y encuentra lo que necesitas.</p>
    </div>
  );
}
