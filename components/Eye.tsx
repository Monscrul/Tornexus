// Each segment of the shared brand SVG can assemble independently.
const segments = [
  "upper-frame",
  "upper-stripe-1",
  "upper-stripe-2",
  "upper-stripe-3",
  "lower-stripe-1",
  "lower-stripe-2",
  "lower-stripe-3",
  "lower-frame",
  "pupil",
];

export default function Eye() {
  return (
    <svg
      className="eye"
      viewBox="400 300 750 432"
      fill="white"
      aria-hidden="true"
    >
      {segments.map((segment, index) => (
        <use
          key={segment}
          href={`/tornexus-icon-white.svg#${segment}`}
          style={{ animationDelay: index * 45 + "ms" }}
        />
      ))}
    </svg>
  );
}
