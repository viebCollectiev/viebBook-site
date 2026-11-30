// viebBook fan mark from the brand masters, inlined so it works under any basePath.

type MarkProps = {
  className?: string;
  fan?: string;
  accent?: string;
  title?: string;
};

export function Mark({ className, fan = "#EFE6D8", accent = "#2E3850", title }: MarkProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <g transform="translate(50 50) scale(0.8261) translate(-50 -50)">
        <polygon points="46.2,28 50,60 53.8,28" fill={accent} />
        <g transform="translate(0 4)" fill={fan}>
          <polygon points="38.3,76.2 6.6,54.8 13.7,46.4 40.2,73.9" />
          <polygon points="41.7,72.6 15.2,34.8 24.8,29.3 44.3,71.1" />
          <polygon points="46.1,70.5 33.1,20.0 44.0,18.0 49.0,70.0" />
          <polygon points="51.0,70.0 56.0,18.0 66.9,20.0 53.9,70.5" />
          <polygon points="55.7,71.1 75.2,29.3 84.8,34.8 58.3,72.6" />
          <polygon points="59.8,73.9 86.3,46.4 93.4,54.8 61.7,76.2" />
        </g>
      </g>
    </svg>
  );
}
