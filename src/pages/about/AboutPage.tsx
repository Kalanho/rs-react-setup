import { Link } from 'react-router-dom';

const RS_SCHOOL_REACT_URL = 'https://rs.school/react/';

export function AboutPage() {
  return (
    <section className="about-page">
      <h1>About</h1>
      <p>
        Author: <strong>Kalanho</strong>
      </p>
      <p>
        <Link to={RS_SCHOOL_REACT_URL} target="_blank" rel="noreferrer">
          RS School React course
        </Link>
      </p>
    </section>
  );
}
