import { themes } from "./themes";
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
const gold = "#edb856",
  pale = "#fff0c1",
  dark = "#191c2d";
const blades = [-1, 1].map((n) => (
  <g key={n} transform={`scale(${n} 1)`}>
    <path d="M-18 44L32 -73Q39-47 6 7L-12 49Z" fill={pale} />
    <ellipse
      cx="-20"
      cy="51"
      rx="13"
      ry="20"
      transform="rotate(25 -20 51)"
      stroke={gold}
      strokeWidth="6"
      fill="none"
    />
  </g>
));
const art: Record<string, React.ReactNode> = {
  mirror: (
    <>
      <path d="M-7 18H7L4 54Q14 76 0 76T-4 54Z" />
      <ellipse cy="-19" rx="42" ry="54" />
      <ellipse cy="-19" rx="36" ry="48" fill="#89b8b3" />
      <path
        d="M-32-8 -2-65Q13-66 21-56L-20 18ZM-14 22 26-51 30-43-7 25"
        fill={pale}
        stroke="none"
      />
      <Star y={-18} r={16} />
    </>
  ),
  lipstick: (
    <>
      <path fill="#d42a25" d="M-15-25V-71Q-12-86 15-55V-25Z" />
      <path d="M-18-31H18V5H-18Z" />
      <path fill={dark} stroke={gold} d="M-22 0H22V73H-22Z" />
      <path d="M-22 4H22V13H-22ZM-22 61H22V69H-22Z" />
      <Star y={37} r={13} />
      <path stroke={pale} strokeWidth="4" d="M-9-59V-35M-9-28V-4" />
    </>
  ),
  perfume: (
    <>
      <path d="M-14-44 -32-63 -23-74H23L32-63 14-44Z" />
      <path fill={pale} d="M-13-72H13L0-43Z" />
      <path d="M-17-45H17V-28H-17Z" />
      <path fill="#de4820" d="M-18-30H18L57-4 42 61H-42L-57-4Z" />
      <path d="M-18-30 -32-4 -24 56H24L32-4 18-30ZM-56-4H56L39 3H-39Z" />
      <circle cy="20" r="20" fill={dark} />
      <Star y={20} r={15} />
    </>
  ),
  comb: (
    <>
      {range(13).map((i) => (
        <path
          key={i}
          d="M-4 0H4L2 65H-2Z"
          transform={`rotate(${(i - 6) * 6})`}
        />
      ))}
      <path d="M-65 1Q-65-38-33-34Q-26-56 0-61Q26-56 33-34Q65-38 65 1Z" />
      {range(9).map((i) => (
        <path key={i} d="M0 0V-45" transform={`rotate(${(i - 4) * 17})`} />
      ))}
      <circle r="12" fill="#80396c" />
    </>
  ),
  key: (
    <>
      <path d="M-6-30H6V38H28V49H19V58H28V69H-6Z" />
      {[-1, 0, 1].map((i) => (
        <circle
          key={i}
          cx={i * 19}
          cy={i ? -39 : -57}
          r="17"
          stroke={gold}
          strokeWidth="9"
          fill="none"
        />
      ))}
      <path d="M-13-19H13V-10H-13Z" />
      <Star y={-39} r={12} />
    </>
  ),
  scissors: (
    <>
      {blades}
      <circle r="6" />
    </>
  ),
};
export function ObjectArt({ i }: { i: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="-85 -85 170 170"
      fill={gold}
      stroke={dark}
      strokeWidth="2"
      color={pale}
    >
      <g transform={`rotate(${[20, -18, 0, 15, 32, -24][i] ?? 0})`}>
        {art[themes[i].art]}
      </g>
    </svg>
  );
}
export function Mandala() {
  return (
    <svg
      className="wheel"
      role="img"
      aria-label="三つの頂点、九つの星、二十七の月の宿を巡る六つの道具"
      viewBox="-210 -210 420 420"
    >
      {[49, 104, 143, 150, 189, 196].map((r) => (
        <circle key={r} r={r} fill="none" stroke="currentColor" />
      ))}
      {range(27).map((i) => (
        <g key={i} transform={`rotate(${(i * 360) / 27})`}>
          <path
            stroke="currentColor"
            fill="none"
            d="M-18-149 0-189 18-149M0-143V-104"
          />
          <Star y={-163} r={i % 3 ? 5 : 10} />
          {i % 3 === 0 && <Star y={-124} r={14} />}
          {i % 9 === 0 && (
            <path stroke="currentColor" d="M0-105 91 52H-91Z" fill="none" />
          )}
        </g>
      ))}
      {range(6).map((i) => (
        <g
          key={i}
          transform={`rotate(${i * 60 + 30}) translate(0 -78) rotate(${-i * 60 - 30}) translate(-23 -23) scale(.11)`}
        >
          <ObjectArt i={i} />
        </g>
      ))}
      <g transform="translate(-33 -33) scale(1.65)">
        <Moon />
      </g>
    </svg>
  );
}
