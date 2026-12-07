import GitHubCalendar from 'react-github-calendar';

function Github() {
  return (
    <section className="flex flex-col items-center py-12 md:py-16 max-w-6xl mx-auto px-4 sm:px-6">
      <h2 className="text-2xl md:text-4xl font-bold text-center text-white tracking-wide mb-8">
        Days I <span className="text-[var(--color-primary)]">Code</span>
      </h2>

      <div className="w-full max-w-5xl bg-white/[0.04] border border-white/10 rounded-2xl p-4 sm:p-6 md:p-10">
        <div className="w-full overflow-x-auto overflow-y-hidden flex justify-start md:justify-center pb-2">
          <div className="min-w-[720px] md:min-w-full flex justify-center">
            <GitHubCalendar
              username="Alsaef"
              blockSize={15}
              blockMargin={5}
              fontSize={14}
              theme={{
                light: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
                dark: ['#161b22', '#3a1d52', '#5f2b85', '#8a3bb8', '#c084f5'],
              }}
              style={{
                color: '#e5e7eb',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Github;
