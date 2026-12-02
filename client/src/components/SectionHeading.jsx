function SectionHeading({ number, label, title }) {
  return (
    <div>
      <div className="flex items-center gap-4">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          {number && (
            <>
              <span className="text-fg">{number}</span>
              <span className="mx-2">/</span>
            </>
          )}
          {label}
        </p>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </div>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
    </div>
  )
}

export default SectionHeading