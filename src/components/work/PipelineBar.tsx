import { CLIP_FACTORY_STAGES } from '@/lib/work';

export default function PipelineBar() {
  return (
    <div className="overflow-x-auto border border-[color:var(--hairline-light)] bg-[color:var(--ink)] text-[color:var(--offwhite)]">
      <div className="flex min-w-[860px]">
        {CLIP_FACTORY_STAGES.map((stage, index) => (
          <div
            key={stage.n}
            className="relative flex-1 border-r border-[color:var(--hairline-dark)] px-3 py-4 last:border-r-0"
          >
            <div className={`mb-3 h-1.5 ${index < 4 ? 'bg-[color:var(--signal-light)]' : 'bg-[color:var(--offwhite)]'}`} />
            <p className="index-num text-[1.8rem]">{stage.n}</p>
            <p className="mt-2 font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.12em]">
              {stage.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
