import { useGps } from '../hooks/useGps'

export function GpsPanel() {
  const gps = useGps()

  return (
    <section className="panel gps-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">GPS</p>
          <h2>Rangefinder foundation</h2>
        </div>
        <span className={`status-dot ${gps.lat ? 'status-live' : ''}`} />
      </div>

      {!gps.supported && <p className="warning">GPS is not supported on this device.</p>}
      {gps.error && <p className="warning">GPS error: {gps.error}</p>}

      <div className="gps-grid">
        <div>
          <span>Latitude</span>
          <strong>{gps.lat ? gps.lat.toFixed(6) : 'Waiting…'}</strong>
        </div>
        <div>
          <span>Longitude</span>
          <strong>{gps.lng ? gps.lng.toFixed(6) : 'Waiting…'}</strong>
        </div>
        <div>
          <span>Accuracy</span>
          <strong>{gps.accuracy ? `${Math.round(gps.accuracy)} m` : '—'}</strong>
        </div>
      </div>
      <p className="small-note">Session 2 will connect this to front, middle and back green distances for each Wodonga hole.</p>
    </section>
  )
}
