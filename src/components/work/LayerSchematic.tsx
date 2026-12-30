import { CSG_LAYERS } from '@/lib/work';

export default function LayerSchematic() {
  return (
    <div className="border border-[color:var(--hairline-dark)]">
      <div className="flex flex-col gap-3 border-b border-[color:var(--hairline-dark)] px-4 py-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="label">Planning the pictures</p>
          <p className="display mt-2 text-[2.4rem] text-[color:var(--offwhite)]">Seven decisions</p>
        </div>
        <p className="label">One consistent campaign</p>
      </div>

      <div className="grid grid-cols-7 border-b border-[color:var(--hairline-dark)]">
        {CSG_LAYERS.map((layer, index) => (
          <div
            key={layer.n}
            className={`h-2 ${index < 4 ? 'bg-[color:var(--signal-light)]' : 'bg-[color:var(--offwhite)]'}`}
            title={layer.name}
          />
        ))}
      </div>

      <ol className="grid md:grid-cols-2 xl:grid-cols-7">
        {CSG_LAYERS.map((layer) => (
          <li
            key={layer.n}
            className="border-b border-[color:var(--hairline-dark)] p-4 xl:border-b-0 xl:border-r xl:last:border-r-0"
          >
            <p className="index-num text-[2.4rem]">{layer.n}</p>
            <h3 className="mt-4 font-[family-name:var(--font-heading)] text-[1.35rem] font-bold uppercase leading-none tracking-tight text-[color:var(--offwhite)]">
              {layer.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[color:rgba(244,243,238,0.7)]">{layer.line}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
