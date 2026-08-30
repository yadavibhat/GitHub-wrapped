import { useWrapped } from './hooks/useWrapped';
import { Landing } from './components/Landing';
import { Loading } from './components/Loading';
import { SummaryCard } from './components/SummaryCard';

function App() {
  const { data, loading, error, getWrapped, reset } = useWrapped();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/20 rounded-full blur-[128px] pointer-events-none" />
        <Loading />
      </div>
    );
  }

  if (data) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/20 rounded-full blur-[128px] pointer-events-none" />
        <SummaryCard data={data} onReset={reset} />
      </div>
    );
  }

  return (
    <Landing onSearch={getWrapped} loading={loading} error={error} />
  );
}

export default App;
