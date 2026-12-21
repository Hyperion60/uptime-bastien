import { KNOW_LABEL, TALENTS } from "../data";
import { hasTalent, spendTalent, xpToReach } from "../logic";
import { act, useGame } from "../store";
import { Button, Meter, Panel } from "../ui";

export function Talents() {
  const save = useGame((s) => s.save);
  const branches = [...new Set(TALENTS.map((t) => t.branch))];
  const next = xpToReach(save.level + 1);
  const prev = xpToReach(save.level);
  const span = Math.max(1, next - prev);

  return (
    <div className="space-y-4">
      <Panel title="Progression" aside={<span className="font-mono text-sm text-amber">{save.talentPoints} point{save.talentPoints > 1 ? "s" : ""}</span>}>
        <p className="font-mono text-sm">Niveau {save.level} · {save.xp} XP</p>
        <div className="mt-2">
          <Meter value={save.xp - prev} max={span} />
        </div>
        <p className="mt-2 text-sm text-muted">
          Prochain niveau à {next} XP. Les rangs 4 et 5 de chaque branche arrivent avec la colocation — pas dans cette version.
        </p>
      </Panel>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {branches.map((branch) => (
          <Panel key={branch} title={branch}>
            <ul className="space-y-3">
              {TALENTS.filter((t) => t.branch === branch).map((t) => {
                const owned = hasTalent(save, t.id);
                const ready = !owned && t.requires.every((r) => hasTalent(save, r)) && save.talentPoints > 0;
                return (
                  <li key={t.id}>
                    <p className="text-sm font-medium">{t.name}</p>
                    <p className="text-sm text-muted">{t.desc}</p>
                    {owned ? (
                      <p className="mt-1 text-sm text-ok">Pris</p>
                    ) : (
                      <Button className="mt-2" variant={ready ? "primary" : "ghost"} disabled={!ready} onClick={() => act((s) => spendTalent(s, t.id))}>
                        Dépenser 1
                      </Button>
                    )}
                  </li>
                );
              })}
            </ul>
          </Panel>
        ))}
      </div>
      <Panel title="Savoir-faire">
        <p className="mb-3 text-sm text-muted">Cinq fois à la main, le geste est connu. L'automatiser n'est pas possible dans le garage.</p>
        <ul className="space-y-3">
          {Object.entries(KNOW_LABEL).map(([key, label]) => {
            const n = save.knowhow[key] ?? 0;
            return (
              <li key={key}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{label}</span>
                  <span className="font-mono text-muted">{Math.min(5, n)}/5</span>
                </div>
                <Meter value={Math.min(5, n)} max={5} tone={n >= 5 ? "ok" : "amber"} />
              </li>
            );
          })}
        </ul>
      </Panel>
    </div>
  );
}
