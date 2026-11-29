import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function HomePage() {
  useEffect(() => {
    document.body.classList.add('home-page');
    return () => document.body.classList.remove('home-page'); // cleanup når du forlater siden
  }, []);

  return (
    <>
      <div className="text-center">
        <h1 className="display-4 mt-4 mb-2">Monster Munch</h1>
        <p className="lead fs-3 c">Munch your way to an A!</p>
      </div>
      <div className="d-flex justify-content-center mt-4">
        <Link to="/play" className="btn btn-lg home-action-button">Play Game</Link>
      </div>
    </>
  );
}