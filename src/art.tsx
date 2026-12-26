import { charms } from "./fortune/charms";
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export function Star({
  x = 0,
  y = 0,
  r = 10,
}: {
  x?: number;
  y?: number;
  r?: number;
}) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${r / 20})`}
      fill="currentColor"
      stroke="none"
      d="M0-23 2-5 11-11 5-2 19 0 5 2 11 11 2 5 0 23-2 5-11 11-5 2-19 0-5-2-11-11-2-5Z"
    />
  );
}
export function Moon() {
  return (
    <svg aria-hidden="true" viewBox="-25 -25 50 50" width="40" height="40">
      <path fill="currentColor" d="M8-22A23 23 0 1 0 22 8A19 19 0 1 1 8-22" />
      <Star x={7} y={-6} r={12} />
    </svg>
  );
}
export function Portrait() {
  return (
    <div className="portrait" aria-hidden="true">
      <svg viewBox="0 0 700 700">
        <g transform="translate(356 367)">
          {range(96).map((i) => (
            <path
              key={i}
              d={i % 3 ? "M0 -312V-354" : "M0 -310V-376"}
              transform={`rotate(${i * 3.75})`}
              stroke="#ba8739"
              strokeWidth={i % 3 ? 1 : 2}
            />
          ))}
          <circle r="318" stroke="#aa7730" fill="none" />
          <circle r="307" fill="#183978" stroke="#bd8734" strokeWidth="4" />
          <circle r="297" fill="none" stroke="#e5ba6c" />
          <g fill="#f5c35f" color="#ffe8a8">
            <path
              transform="translate(-8 -48) scale(.8)"
              d="M-136-244a64 64 0 1 0 40 104a58 58 0 0 1-40-104"
            />
            {[
              [-92, -212, 13],
              [-215, -114, 9],
              [-65, -257, 8],
              [190, -151, 14],
              [257, -63, 8],
              [232, 37, 19],
              [165, 102, 10],
              [-259, 32, 13],
              [-196, 113, 9],
              [280, 7, 4],
              [-220, 2, 5],
            ].map(([x, y, r]) => (
              <Star key={x} {...{ x, y, r }} />
            ))}
            {range(85).map((i) => (
              <circle
                key={i}
                transform={`rotate(${i * 137.5})`}
                cy={120 + i * 2}
                r={i % 3 ? 1.5 : 3}
              />
            ))}
          </g>
        </g>
        <g color="#17213a">
          <Star x={65} y={112} r={24} />
          <Star x={640} y={155} r={15} />
          <Star x={42} y={515} r={16} />
        </g>
        <g color="#ce3720">
          <Star x={104} y={67} r={9} />
          <Star x={615} y={104} r={27} />
          <Star x={34} y={192} r={8} />
        </g>
      </svg>
      <img alt="" src="./muse.webp" />
    </div>
  );
}
// artwork/64 のドット絵。ファイル名の先頭2桁がチャーム番号。
const files = Object.fromEntries(
  Object.entries(
    import.meta.glob<string>("../artwork/64/*.png", {
      eager: true,
      query: "?url",
      import: "default",
    }),
  ).map(([path, url]) => [path.split("/").pop()!.slice(0, 2), url]),
);
export function ObjectArt({
  no,
  ...box
}: {
  no: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}) {
  return (
    <svg {...box} aria-hidden="true" viewBox="0 0 64 64">
      <image
        href={files[no]}
        width="64"
        height="64"
        style={{ imageRendering: "pixelated" }}
      />
    </svg>
  );
}
export function Mandala() {
  return (
    <svg
      className="wheel"
      role="img"
      aria-label="三つの頂点と九つの星を囲む二十七の宿とチャーム"
      viewBox="-210 -210 420 420"
    >
      {[49, 104, 143, 150, 196, 207].map((r) => (
        <circle key={r} r={r} fill="none" stroke="currentColor" />
      ))}
      {charms.map((c, i) => (
        <g key={c.id} transform={`rotate(${(i * 360) / 27})`}>
          <ObjectArt no={c.no} x={-19} y={-192} width={38} height={38} />
          <path stroke="currentColor" d="M0-143V-104" />
          {i % 3 === 0 && <Star y={-124} r={14} />}
          {i % 9 === 0 && (
            <path stroke="currentColor" d="M0-105 91 52H-91Z" fill="none" />
          )}
        </g>
      ))}
      <g transform="translate(-33 -33) scale(1.65)">
        <Moon />
      </g>
    </svg>
  );
}
