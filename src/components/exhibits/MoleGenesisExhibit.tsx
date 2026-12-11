import type { EsolBarDatum } from "@/content/portfolio";

export interface MoleGenesisExhibitProps {
  data: EsolBarDatum[];
}

export function MoleGenesisExhibit({ data }: MoleGenesisExhibitProps) {
  const maxAxis = 0.8;

  return (
    <div className="exhibit-panel">
      <div className="esol-chart">
        <div className="esol-chart__header">
          <h3 className="esol-chart__title">
            Aqueous-solubility prediction · ESOL test split (n = 166)
          </h3>
          <span className="esol-chart__unit">MAE, log₁₀(mol/L) · lower is better · zero-based</span>
        </div>

        <div role="list" aria-label="ESOL test split MAE comparison (lower is better)">
          {data.map((row) => {
            const pct = Math.max(0, Math.min(100, (row.mae / maxAxis) * 100));
            return (
              <div
                key={row.model}
                role="listitem"
                className="esol-row"
                style={{ marginBottom: "14px" }}
              >
                <span className="esol-row__label">{row.model}</span>
                <div className="esol-row__track" aria-hidden="true">
                  <div
                    className={`esol-row__bar${row.highlight ? " esol-row__bar--best" : ""}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="esol-row__val">{row.mae.toFixed(4)}</span>
              </div>
            );
          })}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: "var(--paper-ink-secondary)",
            paddingTop: "8px",
            borderTop: "1px solid var(--paper-rule)",
          }}
        >
          <span>Origin: 0.0000 log₁₀(mol/L)</span>
          <span>Computational benchmark</span>
        </div>
      </div>
    </div>
  );
}
