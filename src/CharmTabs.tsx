export const sections = {
  witch: "私の魔女",
  daily: "今日の運勢",
  monthly: "今月の運勢",
  outfit: "今日の装い",
};
export type Section = keyof typeof sections;
export function CharmTabs({
  active,
  base,
  onSelect,
}: {
  active: Section;
} & (
  | { base: string; onSelect?: never }
  | { base?: never; onSelect: (section: Section) => void }
)) {
  return (
    <div role="group" aria-label="チャームの詳細" className="charm-tabs">
      {(Object.keys(sections) as Section[]).map((key) =>
        onSelect ? (
          <button
            key={key}
            aria-pressed={active === key}
            onClick={() => onSelect(key)}
          >
            {sections[key]}
          </button>
        ) : (
          <a
            key={key}
            aria-current={active === key ? "page" : undefined}
            href={base + (key === "witch" ? "" : "/" + key)}
          >
            {sections[key]}
          </a>
        ),
      )}
    </div>
  );
}
