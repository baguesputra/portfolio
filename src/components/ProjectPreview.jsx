import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Lock,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Activity,
  FileText,
  Users,
  Cpu,
} from 'lucide-react'

function ScreenshotGallery({ project, expanded }) {
  const [index, setIndex] = useState(0)
  const images = project.images || []
  const current = images[index] || images[0]

  const prev = (e) => {
    e.stopPropagation()
    setIndex((i) => (i - 1 + images.length) % images.length)
  }

  const next = (e) => {
    e.stopPropagation()
    setIndex((i) => (i + 1) % images.length)
  }

  return (
    <div className={`preview-shell ${expanded ? 'is-expanded' : ''}`}>
      <div className="preview-chrome">
        <div className="window-dots" aria-hidden="true">
          <span className="dot red" />
          <span className="dot amber" />
          <span className="dot green" />
        </div>

        <div className="preview-address">
          <Lock size={11} aria-hidden="true" />
          <span>koperasi.internal / {current?.label?.toLowerCase().replace(/\s+/g, '-')}</span>
        </div>

        <div className="preview-nav-arrows">
          <button type="button" onClick={prev} aria-label="Previous screenshot">
            <ChevronLeft size={14} />
          </button>
          <span>
            {index + 1}/{images.length}
          </span>
          <button type="button" onClick={next} aria-label="Next screenshot">
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div className="preview-subtabs" role="tablist" aria-label={`${project.title} screens`}>
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            role="tab"
            aria-selected={index === i}
            className={`preview-subtab ${index === i ? 'active' : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              setIndex(i)
            }}
          >
            {index === i && (
              <motion.span
                layoutId={`preview-tab-${project.id}-${expanded ? 'modal' : 'card'}`}
                className="preview-subtab-bg"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            <span>{img.label}</span>
          </button>
        ))}
      </div>

      <div className={`screenshot-stage ${current?.portrait ? 'is-portrait' : ''}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current?.src}
            className="screenshot-frame"
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src={current?.src}
              alt={`${project.title} — ${current?.label}`}
              loading="lazy"
              className={current?.portrait ? 'portrait-shot' : 'desktop-shot'}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <p className="preview-caption">{current?.caption}</p>
    </div>
  )
}

function TenancyPreview({ project, expanded }) {
  const [tab, setTab] = useState('floorplan')
  const tabs = [
    { id: 'floorplan', label: 'FloorPlan Map' },
    { id: 'contracts', label: 'Lease Contracts' },
    { id: 'sidak', label: 'Sidak Audit' },
  ]

  const units = [
    { code: 'GF-01', name: 'Anchor Retail', status: 'occupied' },
    { code: 'GF-02', name: 'Coffee Lab', status: 'occupied' },
    { code: 'GF-03', name: 'Optic Studio', status: 'renewing' },
    { code: 'GF-04', name: 'Fashion Hub', status: 'occupied' },
    { code: 'L1-01', name: 'Tech Corner', status: 'sidak' },
    { code: 'L1-02', name: 'Food Court A', status: 'occupied' },
  ]

  return (
    <div className={`preview-shell ${expanded ? 'is-expanded' : ''}`}>
      <div className="preview-chrome">
        <div className="window-dots" aria-hidden="true">
          <span className="dot red" />
          <span className="dot amber" />
          <span className="dot green" />
        </div>
        <div className="preview-address">
          <ShieldCheck size={11} aria-hidden="true" />
          <span>tenancy.internal / {tab} · SAML SSO</span>
        </div>
        <span className="preview-env-tag">Laravel + Inertia</span>
      </div>

      <div className="preview-subtabs" role="tablist" aria-label="Tenancy module views">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`preview-subtab ${tab === t.id ? 'active' : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              setTab(t.id)
            }}
          >
            {tab === t.id && (
              <motion.span
                layoutId={`preview-tab-${project.id}-${expanded ? 'modal' : 'card'}`}
                className="preview-subtab-bg"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      <div className="ui-stage">
        <AnimatePresence mode="wait">
          {tab === 'floorplan' && (
            <motion.div
              key="floorplan"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mock-panel"
            >
              <div className="mock-top-kpis">
                <div><small>Total Lots</small><strong>64 Units</strong></div>
                <div><small>Occupancy</small><strong className="tone-emerald">93.7%</strong></div>
                <div><small>Sidak Ready</small><strong className="tone-sky">100%</strong></div>
              </div>
              <div className="mock-floor-grid">
                {units.map((u) => (
                  <div key={u.code} className={`mock-lot lot-${u.status}`}>
                    <span>{u.code}</span>
                    <strong>{u.name}</strong>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {tab === 'contracts' && (
            <motion.div
              key="contracts"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mock-panel"
            >
              <div className="mock-list">
                <div className="mock-row">
                  <span><strong>PT Kopi Nusantara</strong><small>GF-02 · Expires Dec 2027</small></span>
                  <span className="mock-pill pill-emerald">Active Lease</span>
                </div>
                <div className="mock-row">
                  <span><strong>Optik Sentral</strong><small>GF-03 · Renewal in 14d</small></span>
                  <span className="mock-pill pill-amber">Renewal Review</span>
                </div>
                <div className="mock-row">
                  <span><strong>Gadget Station</strong><small>L1-01 · Docs Verified</small></span>
                  <span className="mock-pill pill-sky">SAML Signed</span>
                </div>
              </div>
            </motion.div>
          )}

          {tab === 'sidak' && (
            <motion.div
              key="sidak"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mock-panel"
            >
              <div className="mock-list">
                <div className="mock-row">
                  <span><strong>Utility &amp; Fire Safety</strong><small>Zone GF · Scheduled Queue</small></span>
                  <span className="mock-pill pill-emerald"><CheckCircle2 size={12} /> Passed</span>
                </div>
                <div className="mock-row">
                  <span><strong>Tenant Signboard Spec</strong><small>Zone L1 · Field Photo Attached</small></span>
                  <span className="mock-pill pill-sky">Verified</span>
                </div>
                <div className="mock-row">
                  <span><strong>Gate SSO + Cron Sync</strong><small>1m Worker Schedule</small></span>
                  <span className="mock-pill pill-indigo">Healthy</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function PayrollPreview({ project, expanded }) {
  const [tab, setTab] = useState('payroll')
  const tabs = [
    { id: 'payroll', label: 'Payroll Run' },
    { id: 'roster', label: 'Shift Roster' },
    { id: 'compliance', label: 'PPh 21 & BPJS' },
  ]

  return (
    <div className={`preview-shell ${expanded ? 'is-expanded' : ''}`}>
      <div className="preview-chrome">
        <div className="window-dots" aria-hidden="true">
          <span className="dot red" />
          <span className="dot amber" />
          <span className="dot green" />
        </div>
        <div className="preview-address">
          <FileText size={11} aria-hidden="true" />
          <span>hr-payroll.app / {tab} · React 19 + Laravel 13</span>
        </div>
        <span className="preview-env-tag">CI Passing</span>
      </div>

      <div className="preview-subtabs" role="tablist" aria-label="HR Payroll module views">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`preview-subtab ${tab === t.id ? 'active' : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              setTab(t.id)
            }}
          >
            {tab === t.id && (
              <motion.span
                layoutId={`preview-tab-${project.id}-${expanded ? 'modal' : 'card'}`}
                className="preview-subtab-bg"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      <div className="ui-stage">
        <AnimatePresence mode="wait">
          {tab === 'payroll' && (
            <motion.div
              key="payroll"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mock-panel"
            >
              <div className="mock-top-kpis">
                <div><small>Employees</small><strong>148 Active</strong></div>
                <div><small>Cycle Status</small><strong className="tone-emerald">Disbursed</strong></div>
                <div><small>Payslips PDF</small><strong className="tone-sky">148 Sent</strong></div>
              </div>
              <div className="mock-list">
                <div className="mock-row">
                  <span><strong>Engineering Dept</strong><small>Base + Overtime (UU Ketenagakerjaan)</small></span>
                  <span className="mock-pill pill-emerald">Approved</span>
                </div>
                <div className="mock-row">
                  <span><strong>Operations &amp; Shift</strong><small>Multi-shift allowances synced</small></span>
                  <span className="mock-pill pill-sky">PDF Ready</span>
                </div>
              </div>
            </motion.div>
          )}

          {tab === 'roster' && (
            <motion.div
              key="roster"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mock-panel"
            >
              <div className="mock-list">
                <div className="mock-row">
                  <span><strong>Shift Pagi (08:00–17:00)</strong><small>Self check-in + Geo/CSV import</small></span>
                  <span className="mock-pill pill-emerald">98% On-Time</span>
                </div>
                <div className="mock-row">
                  <span><strong>Shift Malam (21:00–05:00)</strong><small>Auto night-differential rule</small></span>
                  <span className="mock-pill pill-indigo">32 Assigned</span>
                </div>
                <div className="mock-row">
                  <span><strong>Annual Leave Carry-Over</strong><small>Encashment rule automated</small></span>
                  <span className="mock-pill pill-sky">Synced</span>
                </div>
              </div>
            </motion.div>
          )}

          {tab === 'compliance' && (
            <motion.div
              key="compliance"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mock-panel"
            >
              <div className="mock-bars">
                <div className="mock-bar-item">
                  <div><span>PPh 21 Tax Withholding</span><span>Auto Bracket</span></div>
                  <div className="mock-bar-track"><div className="mock-bar-fill w-85" /></div>
                </div>
                <div className="mock-bar-item">
                  <div><span>BPJS Kesehatan &amp; TK</span><span>Employer + Employee Split</span></div>
                  <div className="mock-bar-track"><div className="mock-bar-fill w-72" /></div>
                </div>
                <div className="mock-bar-item">
                  <div><span>Audit Trail Coverage</span><span>100% Sensitive Ops</span></div>
                  <div className="mock-bar-track"><div className="mock-bar-fill w-100" /></div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function KlinikPreview({ project, expanded }) {
  const [tab, setTab] = useState('queue')
  const tabs = [
    { id: 'queue', label: 'Queue & EMR' },
    { id: 'pharmacy', label: 'Pharmacy Stock' },
    { id: 'billing', label: 'Split Billing' },
  ]

  return (
    <div className={`preview-shell ${expanded ? 'is-expanded' : ''}`}>
      <div className="preview-chrome">
        <div className="window-dots" aria-hidden="true">
          <span className="dot red" />
          <span className="dot amber" />
          <span className="dot green" />
        </div>
        <div className="preview-address">
          <Activity size={11} aria-hidden="true" />
          <span>klinik-api / {tab} · Prisma + Redis</span>
        </div>
        <span className="preview-env-tag">6-Role RBAC</span>
      </div>

      <div className="preview-subtabs" role="tablist" aria-label="Klinik module views">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`preview-subtab ${tab === t.id ? 'active' : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              setTab(t.id)
            }}
          >
            {tab === t.id && (
              <motion.span
                layoutId={`preview-tab-${project.id}-${expanded ? 'modal' : 'card'}`}
                className="preview-subtab-bg"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      <div className="ui-stage">
        <AnimatePresence mode="wait">
          {tab === 'queue' && (
            <motion.div
              key="queue"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mock-panel"
            >
              <div className="mock-state-chain">
                <span className="chain-step done">Registered</span>
                <span className="chain-arrow">→</span>
                <span className="chain-step active">In Consultation</span>
                <span className="chain-arrow">→</span>
                <span className="chain-step">Dispensing</span>
                <span className="chain-arrow">→</span>
                <span className="chain-step">Billed</span>
              </div>
              <div className="mock-list">
                <div className="mock-row">
                  <span><strong>RM-2026-0412 · Poli Umum</strong><small>dr. Pratama · e-Prescription Issued</small></span>
                  <span className="mock-pill pill-emerald">Active EMR</span>
                </div>
                <div className="mock-row">
                  <span><strong>RM-2026-0413 · Poli Gigi</strong><small>Queue #A-09 · OAuth2 Verified</small></span>
                  <span className="mock-pill pill-sky">Checked-In</span>
                </div>
              </div>
            </motion.div>
          )}

          {tab === 'pharmacy' && (
            <motion.div
              key="pharmacy"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mock-panel"
            >
              <div className="mock-list">
                <div className="mock-row">
                  <span><strong>Amoxicillin 500mg</strong><small>Batch #B91 · Partial Dispense Supported</small></span>
                  <span className="mock-pill pill-emerald">340 Strips</span>
                </div>
                <div className="mock-row">
                  <span><strong>Paracetamol IV</strong><small>Expiry Watch · Mutation Logged</small></span>
                  <span className="mock-pill pill-amber">Low Stock</span>
                </div>
                <div className="mock-row">
                  <span><strong>Prescription #RX-882</strong><small>DB Transaction Locked</small></span>
                  <span className="mock-pill pill-sky">Dispensed</span>
                </div>
              </div>
            </motion.div>
          )}

          {tab === 'billing' && (
            <motion.div
              key="billing"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mock-panel"
            >
              <div className="mock-top-kpis">
                <div><small>Stage 1</small><strong>Consultation</strong></div>
                <div><small>Stage 2</small><strong>Pharmacy</strong></div>
                <div><small>Invoice</small><strong className="tone-emerald">PDFKit Ready</strong></div>
              </div>
              <div className="mock-list">
                <div className="mock-row">
                  <span><strong>Coverage Mode</strong><small>BPJS Kesehatan + Private Insurance</small></span>
                  <span className="mock-pill pill-emerald">Void Audit OK</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function HotelPreview({ project, expanded }) {
  const [tab, setTab] = useState('workers')
  const tabs = [
    { id: 'workers', label: 'Celery Queue' },
    { id: 'api', label: 'FastAPI Routes' },
    { id: 'templates', label: 'Auto Dispatch' },
  ]

  return (
    <div className={`preview-shell ${expanded ? 'is-expanded' : ''}`}>
      <div className="preview-chrome">
        <div className="window-dots" aria-hidden="true">
          <span className="dot red" />
          <span className="dot amber" />
          <span className="dot green" />
        </div>
        <div className="preview-address">
          <Cpu size={11} aria-hidden="true" />
          <span>fastapi-flower / {tab} · Celery 5 + Redis 7</span>
        </div>
        <span className="preview-env-tag">Async Engine</span>
      </div>

      <div className="preview-subtabs" role="tablist" aria-label="Hotel system views">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`preview-subtab ${tab === t.id ? 'active' : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              setTab(t.id)
            }}
          >
            {tab === t.id && (
              <motion.span
                layoutId={`preview-tab-${project.id}-${expanded ? 'modal' : 'card'}`}
                className="preview-subtab-bg"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      <div className="ui-stage">
        <AnimatePresence mode="wait">
          {tab === 'workers' && (
            <motion.div
              key="workers"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mock-panel"
            >
              <div className="mock-top-kpis">
                <div><small>Workers</small><strong className="tone-emerald">4 Online</strong></div>
                <div><small>Broker</small><strong>Redis 7</strong></div>
                <div><small>Monitor</small><strong className="tone-amber">Flower :5555</strong></div>
              </div>
              <div className="mock-console">
                <p><span className="c-ok">[SUCCEEDED]</span> tasks.send_booking_confirmation (18ms)</p>
                <p><span className="c-ok">[SUCCEEDED]</span> tasks.notify_waitlist_slot (24ms)</p>
                <p><span className="c-info">[BEAT CRON]</span> tasks.generate_monthly_report → queued</p>
              </div>
            </motion.div>
          )}

          {tab === 'api' && (
            <motion.div
              key="api"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mock-panel"
            >
              <div className="mock-list">
                <div className="mock-row">
                  <span><strong>POST /api/bookings</strong><small>SQLAlchemy 2.0 + Alembic PG16</small></span>
                  <span className="mock-pill pill-emerald">201 Created</span>
                </div>
                <div className="mock-row">
                  <span><strong>POST /api/waitlist/promote</strong><small>Offloaded to Celery Worker</small></span>
                  <span className="mock-pill pill-amber">202 Async</span>
                </div>
                <div className="mock-row">
                  <span><strong>GET /docs (OpenAPI)</strong><small>FastAPI Auto-Schema</small></span>
                  <span className="mock-pill pill-sky">Live</span>
                </div>
              </div>
            </motion.div>
          )}

          {tab === 'templates' && (
            <motion.div
              key="templates"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mock-panel"
            >
              <div className="mock-template-tags">
                <span>booking_confirmation.html</span>
                <span>check_in_welcome.html</span>
                <span>payment_receipt.html</span>
                <span>refund_confirmation.html</span>
                <span>waitlist_notification.html</span>
                <span>monthly_report.html</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default function ProjectPreview({ project, expanded = false }) {
  if (project.images && project.images.length > 0) {
    return <ScreenshotGallery project={project} expanded={expanded} />
  }

  switch (project.previewType) {
    case 'tenancy-ui':
      return <TenancyPreview project={project} expanded={expanded} />
    case 'payroll-ui':
      return <PayrollPreview project={project} expanded={expanded} />
    case 'klinik-ui':
      return <KlinikPreview project={project} expanded={expanded} />
    case 'hotel-ui':
      return <HotelPreview project={project} expanded={expanded} />
    default:
      return null
  }
}
