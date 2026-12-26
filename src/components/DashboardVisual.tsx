import type { CopyDictionary } from '../config/translations';

interface DashboardVisualProps {
  dict: CopyDictionary;
}

const BAR_HEIGHT_CLASSES = [
  'h-[38%] dash-bar',
  'h-[52%] dash-bar',
  'h-[46%] dash-bar',
  'h-[64%] dash-bar',
  'h-[30%] dash-bar dash-bar-warn',
  'h-[76%] dash-bar dash-bar-active',
  'h-[88%] dash-bar dash-bar-active',
  'h-[96%] dash-bar dash-bar-active',
];

export function DashboardVisual({ dict }: DashboardVisualProps) {
  const { dashboard, hero } = dict;

  return (
    <div className="hero-visual-wrap">
      <div className="hero-glow-arc" aria-hidden="true" />
      <div className="hero-visual" id="hero-visual">
        <div className="stage-frame">
          <div className="stage-media" role="img" aria-label={dict.dashboardAlt}>
            <div className="dash-chrome">
              <div className="dash-chrome-left">
                <span className="brand-wordmark brand-wordmark-dark">
                  payltr
                  <span className="brand-wordmark-dot" aria-hidden="true" />
                </span>
                <span className="dash-chrome-divider" aria-hidden="true" />
                <span className="dash-chrome-title">{dashboard.title}</span>
              </div>
              <span className="dash-avatar" aria-hidden="true" />
            </div>

            <div className="dash-body">
              <div className="dash-header-row">
                <span className="dash-merchant">{dashboard.merchantName}</span>
                <span className="dash-period">{dashboard.periodLabel}</span>
              </div>

              <div className="dash-grid">
                <div className="dash-panel">
                  <span className="dash-panel-label">{dashboard.cashSignalLabel}</span>
                  <span className="dash-panel-value">{dashboard.cashSignalValue}</span>
                  <span className="dash-panel-meta">{dashboard.cashSignalMeta}</span>
                  <div className="dash-bars" aria-hidden="true">
                    {BAR_HEIGHT_CLASSES.map((cls, idx) => (
                      <span key={idx} className={cls} />
                    ))}
                  </div>
                </div>

                <div className="dash-panel dash-panel-accent">
                  <span className="dash-panel-label">{dashboard.pauseLabel}</span>
                  <span className="dash-panel-value">{dashboard.pauseValue}</span>
                  <span className="dash-panel-meta">{dashboard.pauseMeta}</span>
                </div>
              </div>

              <div className="dash-offer-row">
                <div>
                  <div className="dash-offer-label">{dashboard.offerLabel}</div>
                  <div className="dash-offer-amount">{dashboard.offerAmount}</div>
                  <div className="dash-offer-meta">{dashboard.offerTerm}</div>
                </div>
                <div className="dash-offer-right">
                  <span className="dash-badge">{dashboard.decisionBadge}</span>
                  <span className="dash-rev-chip">
                    {dashboard.revenueLabel}: {dashboard.revenueValue}
                  </span>
                </div>
              </div>
            </div>

            <span className="stage-label">{hero.illustrative}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
