import { useState } from 'react';
import type { CopyDictionary, Lang } from '../config/translations';

interface RevenueCalculatorProps {
  dict: CopyDictionary;
  lang: Lang;
}

const AVG_LOAN_EUR = 7000;

export function RevenueCalculator({ dict, lang }: RevenueCalculatorProps) {
  const [merchants, setMerchants] = useState(500);
  const [adoptionPct, setAdoptionPct] = useState(12);

  const locale = lang === 'nl' ? 'nl-NL' : 'en-GB';

  const deals = Math.round(merchants * (adoptionPct / 100));
  const volume = deals * AVG_LOAN_EUR;

  let amountPerDeal = 64.45;
  let tierPct = '10%';
  let activeTierIndex = 0;

  if (volume > 1000000) {
    amountPerDeal = 128.9;
    tierPct = '20%';
    activeTierIndex = 2;
  } else if (volume >= 250000) {
    amountPerDeal = 96.68;
    tierPct = '15%';
    activeTierIndex = 1;
  }

  const revenue = deals * amountPerDeal;

  const formatInt = (val: number) => val.toLocaleString(locale);
  const formatEurWhole = (val: number) =>
    `EUR ${val.toLocaleString(locale, { maximumFractionDigits: 0 })}`;
  const formatEurExact = (val: number) =>
    `EUR ${val.toLocaleString(locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const tiers = [
    { pct: '10%', range: dict.calculator.tier1Range, perDeal: 64.45 },
    { pct: '15%', range: dict.calculator.tier2Range, perDeal: 96.68 },
    { pct: '20%', range: dict.calculator.tier3Range, perDeal: 128.9 },
  ];

  return (
    <section className="section section-white" id="calculator">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-eyebrow">{dict.calculator.eyebrow}</p>
          <h2>{dict.calculator.heading}</h2>
          <p className="section-intro">{dict.calculator.intro}</p>
        </div>

        <div className="calc-card reveal">
          <div className="calc-grid">
            <div className="calc-inputs">
              <div className="calc-slider-group">
                <div className="calc-slider-header">
                  <label htmlFor="calc-merchants" className="calc-label">
                    {dict.calculator.merchantsLabel}
                  </label>
                  <output htmlFor="calc-merchants" className="calc-input-value">
                    {formatInt(merchants)}
                  </output>
                </div>
                <input
                  type="range"
                  id="calc-merchants"
                  className="calc-range"
                  min={50}
                  max={5000}
                  step={10}
                  value={merchants}
                  onChange={(e) => setMerchants(Number(e.target.value))}
                />
                <div className="calc-bounds" aria-hidden="true">
                  <span>{formatInt(50)}</span>
                  <span>{formatInt(5000)}</span>
                </div>
              </div>

              <div className="calc-slider-group">
                <div className="calc-slider-header">
                  <label htmlFor="calc-adoption" className="calc-label">
                    {dict.calculator.adoptionLabel}
                  </label>
                  <output htmlFor="calc-adoption" className="calc-input-value">
                    {`${adoptionPct}%`}
                  </output>
                </div>
                <input
                  type="range"
                  id="calc-adoption"
                  className="calc-range"
                  min={1}
                  max={25}
                  step={1}
                  value={adoptionPct}
                  onChange={(e) => setAdoptionPct(Number(e.target.value))}
                />
                <div className="calc-bounds" aria-hidden="true">
                  <span>1%</span>
                  <span>25%</span>
                </div>
              </div>

              <div className="calc-tier-strip" aria-label={dict.calculator.tierLabel}>
                {tiers.map((tier, idx) => (
                  <div
                    key={tier.pct}
                    className={`calc-tier-pill${idx === activeTierIndex ? ' is-active' : ''}`}
                  >
                    <span className="calc-tier-pct">{tier.pct}</span>
                    <span className="calc-tier-range">{tier.range}</span>
                    <span className="calc-tier-rate">
                      {`${formatEurExact(tier.perDeal)} ${dict.calculator.perDealLabel}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="calc-outputs">
              <div className="calc-metrics-grid">
                <div className="calc-metric">
                  <span className="calc-metric-label">{dict.calculator.dealsLabel}</span>
                  <span className="calc-metric-value">{formatInt(deals)}</span>
                </div>

                <div className="calc-metric">
                  <span className="calc-metric-label">{dict.calculator.volumeLabel}</span>
                  <span className="calc-metric-value">{formatEurWhole(volume)}</span>
                </div>

                <div className="calc-metric calc-metric-wide">
                  <span className="calc-metric-label">{dict.calculator.tierLabel}</span>
                  <span className="calc-metric-value">
                    {`${tierPct} ${dict.calculator.tierSuffix}`}
                  </span>
                  <span className="calc-metric-sub">
                    {`${formatEurExact(amountPerDeal)} ${dict.calculator.perDealLabel}`}
                  </span>
                </div>
              </div>

              <div className="calc-result-box">
                <span className="calc-result-label">{dict.calculator.revenueLabel}</span>
                <span className="calc-result-value" id="calc-yearly-revenue">
                  {formatEurExact(revenue)}
                </span>
              </div>
            </div>
          </div>

          <p className="calc-disclaimer">{dict.calculator.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}
