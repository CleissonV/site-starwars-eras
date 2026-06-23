import { crawlLines } from '../constants/data'

/**
 * The iconic Star Wars opening crawl — pure CSS perspective + a slow upward
 * drift. Loops gently so it always reads as "in motion" without depending on
 * scroll position.
 */
export default function OpeningCrawl() {
  return (
    <section className="relative h-[70vh] sm:h-[80vh] flex items-start justify-center overflow-hidden">
      <div className="crawl-viewport">
        <div className="crawl-content">
          <p className="crawl-intro">Um conto em quatro eras</p>
          <h2 className="crawl-title">STAR WARS</h2>
          {crawlLines.map((line, i) => (
            <p key={i} className="crawl-para">{line}</p>
          ))}
        </div>
      </div>

      {/* fade top into space */}
      <div className="absolute inset-x-0 top-0 h-1/3 pointer-events-none" style={{ background: 'linear-gradient(to bottom, #03050a, transparent)' }} />
    </section>
  )
}
