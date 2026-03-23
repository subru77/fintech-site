const tickerItems = [
  { id: 'INV-9847', vendor: "Southern Glazer's", amount: '$4,521.00', status: 'Paid', dot: 'bg-teal-500' },
  { id: 'INV-9851', vendor: 'Sysco', amount: '$12,340.50', status: 'Processing', dot: 'bg-yellow-400' },
  { id: 'INV-9853', vendor: 'US Foods', amount: '$8,750.00', status: 'Approved', dot: 'bg-blue-400' },
  { id: 'INV-9860', vendor: 'RNDC', amount: '$6,215.75', status: 'Paid', dot: 'bg-teal-500' },
  { id: 'INV-9864', vendor: 'Breakthru Beverage', amount: '$3,892.00', status: 'Processing', dot: 'bg-yellow-400' },
  { id: 'INV-9870', vendor: 'Performance Food Group', amount: '$15,420.00', status: 'Paid', dot: 'bg-teal-500' },
  { id: 'INV-9873', vendor: 'Republic National', amount: '$7,105.25', status: 'Approved', dot: 'bg-blue-400' },
  { id: 'INV-9877', vendor: 'Ben E. Keith', amount: '$9,830.00', status: 'Paid', dot: 'bg-teal-500' },
]

function TickerRow() {
  return (
    <>
      {tickerItems.map((item) => (
        <span key={item.id} className="inline-flex items-center gap-3 whitespace-nowrap px-8 text-sm text-navy-400">
          <span className="font-mono text-navy-500">{item.id}</span>
          <span className="text-navy-500">&middot;</span>
          <span className="font-medium text-navy-300">{item.vendor}</span>
          <span className="text-navy-500">&middot;</span>
          <span className="font-display font-bold text-white">{item.amount}</span>
          <span className="text-navy-600">&mdash;</span>
          <span className="flex items-center gap-1.5">
            <span className={`h-1.5 w-1.5 rounded-full ${item.dot}`} />
            <span className="text-navy-400">{item.status}</span>
          </span>
        </span>
      ))}
    </>
  )
}

export default function Ticker() {
  return (
    <div className="relative overflow-hidden border-y border-teal-500/10 bg-navy-900 py-4">
      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-navy-900 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-navy-900 to-transparent" />

      {/* Scrolling track */}
      <div
        className="flex"
        style={{ animation: 'tickerScroll 40s linear infinite' }}
      >
        <TickerRow />
        <TickerRow />
      </div>
    </div>
  )
}
