import NativeStill from '@/components/media/NativeStill';
import { CSG_PROOF_BLOCKS, type ProofBlock, type ProofFrame } from '@/lib/work';

function SpecBar({ input, output }: { input: string; output: string }) {
  return (
    <div className="grid gap-px border border-[color:var(--hairline-light)] bg-[color:var(--hairline-light)] md:grid-cols-2">
      <div className="bg-[color:var(--offwhite)] p-4 md:p-5">
        <p className="font-[family-name:var(--font-mono)] text-[0.68rem] uppercase tracking-[0.14em] text-[color:var(--signal-dark)]">
          Input:
        </p>
        <p className="mt-2 font-[family-name:var(--font-mono)] text-[0.82rem] leading-relaxed tracking-[0.02em]">
          {input}
        </p>
      </div>
      <div className="bg-[color:var(--ink)] p-4 text-[color:var(--offwhite)] md:p-5">
        <p className="font-[family-name:var(--font-mono)] text-[0.68rem] uppercase tracking-[0.14em] text-[color:var(--signal-light)]">
          Output:
        </p>
        <p className="mt-2 font-[family-name:var(--font-mono)] text-[0.82rem] leading-relaxed tracking-[0.02em] text-[color:rgba(244,243,238,0.88)]">
          {output}
        </p>
      </div>
    </div>
  );
}

function WatchGallery({ frames }: { frames: ProofFrame[] }) {
  const [hero, portrait, walk, macroHoriz, macroVert] = frames;
  return (
    <div className="grid gap-4">
      <NativeStill {...hero} />
      <div className="grid gap-4 md:grid-cols-2">
        <NativeStill {...portrait} />
        <NativeStill {...walk} />
      </div>
      <NativeStill {...macroHoriz} />
      <NativeStill {...macroVert} className="mx-auto w-full max-w-[420px]" />
    </div>
  );
}

function PortraitGallery({ frames }: { frames: ProofFrame[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {frames.map((frame) => (
        <NativeStill key={frame.src} {...frame} />
      ))}
    </div>
  );
}

function LandscapeGallery({ frames }: { frames: ProofFrame[] }) {
  const [lead, ...rest] = frames;
  return (
    <div className="grid gap-4">
      <NativeStill {...lead} />
      <div className="grid gap-4 md:grid-cols-2">
        {rest.map((frame) => (
          <NativeStill key={frame.src} {...frame} />
        ))}
      </div>
    </div>
  );
}

function ProofGallery({ block }: { block: ProofBlock }) {
  if (block.n === '01') return <WatchGallery frames={block.frames} />;
  if (block.n === '02') return <PortraitGallery frames={block.frames} />;
  return <LandscapeGallery frames={block.frames} />;
}

export default function InputOutputProof() {
  return (
    <div className="space-y-16">
      <p className="max-w-[62ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
        The unfair advantage is the ratio. A short brief goes in. A locked world of finished frames comes out.
        The photography is the result. The interface is how the system is operated.
      </p>

      {CSG_PROOF_BLOCKS.map((block) => (
        <article key={block.n} className="border-t border-[color:var(--hairline-light)] pt-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="index-num text-[3.2rem]">{block.n}</p>
              <h3 className="display mt-3 text-[clamp(1.8rem,3.4vw,2.8rem)]">{block.title}</h3>
            </div>
            <p className="label">{block.classification}</p>
          </div>
          <div className="mt-6">
            <SpecBar input={block.input} output={block.output} />
          </div>
          <div className="mt-6">
            <ProofGallery block={block} />
          </div>
        </article>
      ))}
    </div>
  );
}
