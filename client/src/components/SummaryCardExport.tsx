import type { WrappedResult } from '../types';

interface SummaryCardExportProps {
  data: WrappedResult;
  mode?: 'original' | 'stitch';
}

export function SummaryCardExport({ data, mode = 'original' }: SummaryCardExportProps) {
  const { stats, personality, profile, roast } = data;

  // Decide colors and labels based on the active mode (original vs stitch)
  const isStitch = mode === 'stitch';
  const primaryColor = isStitch ? '#005525' : '#24292e';
  const primaryText = '#121d27';
  const secondaryText = '#5b5e66';
  const outlineColor = '#707a6f';
  const bgFill = isStitch ? '#f7f9ff' : '#ffffff';

  return (
    <div
      id="github-wrapped-export-card"
      style={{
        width: '1080px',
        height: '1350px',
        backgroundColor: bgFill,
        color: primaryText,
        borderColor: `${outlineColor}22`
      }}
      className="p-16 flex flex-col justify-between relative overflow-hidden border font-sans select-none"
    >
      {/* Background radial dot grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 3px 3px, black 2px, transparent 0)',
          backgroundSize: '36px 36px'
        }}
      />

      {/* Decorative Technical Corner Anchors */}
      <div style={{ borderColor: `${outlineColor}44` }} className="absolute top-12 left-12 w-6 h-6 border-t border-l"></div>
      <div style={{ borderColor: `${outlineColor}44` }} className="absolute top-12 right-12 w-6 h-6 border-t border-r"></div>
      <div style={{ borderColor: `${outlineColor}44` }} className="absolute bottom-12 left-12 w-6 h-6 border-b border-l"></div>
      <div style={{ borderColor: `${outlineColor}44` }} className="absolute bottom-12 right-12 w-6 h-6 border-b border-r"></div>

      {/* Header Section */}
      <header className="flex justify-between items-start w-full relative z-10">
        <div className="space-y-2">
          <span
            style={{ color: primaryColor, borderColor: `${outlineColor}33` }}
            className="font-mono text-xs font-bold uppercase tracking-widest border px-4 py-2 bg-white"
          >
            GitWrapped 2026
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight uppercase leading-none pt-4">
            Developer Year in Review
          </h1>
        </div>

        <div style={{ borderColor: `${outlineColor}22` }} className="w-24 h-24 rounded-full border overflow-hidden flex-shrink-0 shadow-sm">
          <img className="w-full h-full object-cover" src={profile.avatarUrl} alt={profile.username} />
        </div>
      </header>

      {/* Profile Details Block */}
      <div className="relative z-10 flex flex-col items-start space-y-1">
        <h2 className="text-3xl font-black text-[#24292e]">@{profile.username}</h2>
        <p className="text-sm font-semibold text-[#5b5e66] font-mono">{profile.displayName || profile.username}</p>
      </div>

      {/* Verdict / Final Diagnosis Block */}
      <section
        style={{ borderColor: `${outlineColor}22` }}
        className="bg-[#121d27] text-white p-10 flex flex-col gap-4 relative z-10 border transform hover:-rotate-[0.5deg] transition-transform"
      >
        <span className="font-mono text-xs text-slate-400 font-bold uppercase tracking-widest">
          Final Diagnosis
        </span>
        <h2 className="text-3xl font-black uppercase tracking-tight text-white leading-none">
          VERDICT: {personality.type}
        </h2>
        <p className="text-lg text-slate-200 leading-relaxed font-medium">
          {roast.verdict}
        </p>
      </section>

      {/* Statistics Grid */}
      <section className="grid grid-cols-3 gap-6 relative z-10 w-full">
        {/* Card 1: Commits */}
        <div style={{ borderColor: `${outlineColor}22` }} className="border p-6 flex flex-col justify-between h-44 bg-white hover:border-[#005525]/40 transition-colors">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#216e39] text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              commit
            </span>
            <span className="font-mono text-[10px] text-[#5b5e66] font-bold uppercase tracking-wider">
              Total Commits
            </span>
          </div>
          <div className="font-mono text-4xl font-extrabold text-[#121d27] mt-2">
            {stats.totalCommits}
          </div>
          <div className="font-mono text-[9px] text-[#5b5e66] pt-4 border-t border-[#707a6f]/20">
            Commits in review period
          </div>
        </div>

        {/* Card 2: Night Owl */}
        <div style={{ borderColor: `${outlineColor}22` }} className="border p-6 flex flex-col justify-between h-44 bg-white hover:border-[#005525]/40 transition-colors">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#216e39] text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              schedule
            </span>
            <span className="font-mono text-[10px] text-[#5b5e66] font-bold uppercase tracking-wider">
              Night Owl Ratio
            </span>
          </div>
          <div className="font-mono text-4xl font-extrabold text-[#121d27] mt-2">
            {stats.nightCommitPercentage}%
          </div>
          <div className="font-mono text-[9px] text-[#5b5e66] pt-4 border-t border-[#707a6f]/20">
            Commits active after hours
          </div>
        </div>

        {/* Card 3: Bugs Fixed */}
        <div style={{ borderColor: `${outlineColor}22` }} className="border p-6 flex flex-col justify-between h-44 bg-[#fafbfc]/50 hover:border-[#005525]/40 transition-colors">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#216e39] text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              bug_report
            </span>
            <span className="font-mono text-[10px] text-[#5b5e66] font-bold uppercase tracking-wider">
              Bugs Fixed
            </span>
          </div>
          <div className="font-mono text-4xl font-extrabold text-[#121d27] mt-2">
            {stats.bugsFixed}
          </div>
          <div className="font-mono text-[9px] text-[#5b5e66] pt-4 border-t border-[#707a6f]/20">
            Reverts detected: {stats.reverts}
          </div>
        </div>
      </section>

      {/* Biggest Red Flag Section */}
      <section className="space-y-2 border-t border-[#707a6f]/20 pt-8 relative z-10">
        <span className="font-mono text-xs font-bold text-[#5b5e66] tracking-widest uppercase block">
          Biggest Red Flag
        </span>
        <p className="text-lg font-bold text-red-600 leading-relaxed">
          🚩 {personality.redFlag}
        </p>
      </section>

      {/* Footer Branding Area */}
      <footer className="flex justify-between items-center w-full border-t border-[#707a6f]/20 pt-8 relative z-10 text-[#6a737d]">
        <div className="font-mono text-xs uppercase tracking-widest font-semibold flex items-center gap-2">
          {/* Minimal GitHub-like SVG logo */}
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
          </svg>
          github-wrapped.com
        </div>
        <div className="font-mono text-[10px] tracking-wider uppercase">
          Public Activity Data Only
        </div>
      </footer>
    </div>
  );
}
