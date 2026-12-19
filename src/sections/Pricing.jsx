import { pricing } from '../content/site.js'
import { SHOW_PENDING } from '../lib/pending.js'

export default function Pricing({ num, onChoose }) {
  // A row shows in production only if at least one plan has a real value for it.
  const rows = pricing.rows.filter((r) => SHOW_PENDING || r.cells.some((c) => c != null))
  const cls = (p) => (p.featured ? 'featured' : undefined)
  return (
    <section id="pricing" className="wrap section" aria-labelledby="pricing-title">
      <div className="head" style={{ paddingBottom: 28 }}>
        <div>
          <h2 id="pricing-title" className="h2">{pricing.heading}</h2>
          <p className="muted" style={{ margin: '12px 0 0', fontSize: 18 }}>{pricing.sub}</p>
        </div>
        <span className="mono"><span className="tag">{num} / M</span> · {pricing.label}</span>
      </div>
      <div className="table-scroll">
        <table className="pt">
          <caption className="sr-only">Plans compared: {pricing.plans.map((p) => p.key).join(', ')}</caption>
          <thead>
            <tr>
              <th scope="col" className="mono">Preset</th>
              {pricing.plans.map((p) => (
                <th key={p.key} scope="col" className={cls(p)}>
                  <div className="plan-code">{p.code}{p.badge && <span className="plan-badge">{p.badge}</span>}</div>
                  <div className="plan-price">{p.price}</div>
                  <div className="plan-note">{p.note}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                {r.cells.map((c, i) => (
                  <td key={i} className={cls(pricing.plans[i])}>
                    {c ?? (SHOW_PENDING && <span className="chip-pending">PENDING</span>)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td />
              {pricing.plans.map((p) => (
                <td key={p.key} className={cls(p)}>
                  <button type="button" className={`btn ${p.featured ? 'btn-primary' : 'btn-line'}`} onClick={() => onChoose({ package: p.key })}>
                    {p.cta}
                  </button>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  )
}
