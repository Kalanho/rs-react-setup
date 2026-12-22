import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <section>
      <h1>About</h1>
      <p>
        Author: <strong>Kalanho</strong>
      </p>
      <p>
        <Link to="https://rs.school/react/" target="_blank" rel="noreferrer">
          RS School React course
        </Link>
      </p>
    </section>
  );
}
