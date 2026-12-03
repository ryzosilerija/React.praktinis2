import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="hero">
      <h1>Puslapis nerastas</h1>
      <p>Tokio puslapio nėra.</p>
      <Link to="/" className="btn btn-primary">
        Į pradžią
      </Link>
    </section>
  );
}
