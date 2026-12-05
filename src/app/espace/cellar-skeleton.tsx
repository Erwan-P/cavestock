import "./cellar.css";
import "./menu-features.css";
import "./cellar-skeleton.css";

export function CellarSkeleton({ history = false }: { history?: boolean }) {
  const rows = (
    <div className="cellar-rows">
      {[72, 58, 65].map((width) => (
        <div className="cellar-row" key={width}>
          <span className="cellar-skeleton__shape" style={{ width: `${width}%` }} />
          <span className="cellar-skeleton__shape cellar-skeleton__quantity" />
        </div>
      ))}
    </div>
  );

  return (
    <div className="cellar-shell cellar-skeleton" role="status">
      <span className="cellar-skeleton__status">
        {history ? "Chargement de l’historique…" : "Chargement de la cave…"}
      </span>
      <div aria-hidden="true">
        <div className="cellar-header">
          <div className="cellar-menu-wrap cellar-menu-trigger"><span className="cellar-skeleton__shape" /></div>
          <div className="cellar-search"><span className="cellar-skeleton__shape" /></div>
        </div>
        <div className="cellar-main">
          {history ? (
            <div className="global-history">
              <span className="cellar-skeleton__shape cellar-skeleton__title" />
              {rows}
            </div>
          ) : (
            <>
              <div className="cellar-overview">
                <div className="cellar-stats">
                  <span className="cellar-skeleton__shape cellar-skeleton__title" />
                  <span className="cellar-skeleton__shape cellar-skeleton__subtitle" />
                  <div className="cellar-stats__grid">
                    {[1, 2, 3, 4].map((stat) => (
                      <div key={stat}>
                        <span className="cellar-skeleton__shape cellar-skeleton__label" />
                        <span className="cellar-skeleton__shape cellar-skeleton__value" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="cellar-discovery cellar-skeleton__discovery">
                  <span className="cellar-skeleton__shape cellar-skeleton__recommendations" />
                  <span className="cellar-skeleton__shape cellar-skeleton__virtual" />
                </div>
              </div>
              <div className="cellar-category">
                <span className="cellar-skeleton__shape cellar-skeleton__title" />
                {rows}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
