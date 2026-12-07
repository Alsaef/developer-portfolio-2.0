const Loading = () => {
  return (
    <div className="flex justify-center items-center min-h-[60vh]" role="status" aria-label="Loading content">
      <div className="w-10 h-10 rounded-full border-2 border-[var(--color-primary)] border-t-transparent animate-spin" />
      <span className="visually-hidden">Loading...</span>
    </div>
  );
};

export default Loading;
