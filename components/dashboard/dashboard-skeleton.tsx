const SKELETON_ROWS = [0, 1, 2, 3, 4];

export function DashboardSkeleton() {
  return (
    <div
      className="mx-auto w-full max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14"
      aria-busy="true"
      aria-live="polite"
    >
      <span className="sr-only">Carregando a situação do trânsito</span>

      <div className="h-11 w-[min(100%,32rem)] animate-pulse rounded-md bg-rule/60 motion-reduce:animate-none sm:h-14" />
      <div className="mt-4 h-5 w-[min(100%,28rem)] animate-pulse rounded bg-rule/40 motion-reduce:animate-none" />

      <div className="mt-8 grid gap-5 border-y border-rule py-5 sm:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div key={item}>
            <div className="h-3 w-24 animate-pulse rounded bg-rule/60 motion-reduce:animate-none" />
            <div className="mt-2 h-8 w-20 animate-pulse rounded bg-rule/45 motion-reduce:animate-none" />
          </div>
        ))}
      </div>

      <div className="mt-6 flex gap-2">
        {[0, 1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-8 w-24 animate-pulse rounded-md bg-rule/50 motion-reduce:animate-none"
          />
        ))}
      </div>

      <div className="mt-8 divide-y divide-rule border-t border-rule">
        {SKELETON_ROWS.map((row) => (
          <div key={row} className="flex gap-4 py-5">
            <div className="h-8 w-14 shrink-0 animate-pulse rounded-md bg-rule/50 motion-reduce:animate-none" />
            <div className="min-w-0 flex-1">
              <div className="h-4 w-2/3 animate-pulse rounded bg-rule/60 motion-reduce:animate-none" />
              <div className="mt-2 h-3 w-1/3 animate-pulse rounded bg-rule/40 motion-reduce:animate-none" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
