import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <h1 className="text-6xl font-bold text-[var(--color-primary)]">404</h1>
      <p className="mt-4 text-lg text-gray-200">
        Oops! The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-xl bg-[var(--color-accent-solid)] hover:bg-[var(--color-accent-solid-hover)] text-white font-semibold text-sm transition-colors"
      >
        Go back to Home
      </Link>
    </div>
  );
};

export default NotFound;
