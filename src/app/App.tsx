import { useEffect, useState, type ReactNode } from 'react'
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom'

type IconName = 'arrow' | 'bell' | 'calendar' | 'chart' | 'check' | 'clock' | 'close' | 'heart' | 'menu' | 'message' | 'phone' | 'pin' | 'search' | 'shield' | 'spark' | 'users'

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }
  const paths: Record<IconName, ReactNode> = {
    arrow: <><path d="M5 12h13" /><path d="m13 6 6 6-6 6" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    calendar: <><rect x="3" y="4" width="18" height="17" rx="3" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
    chart: <><path d="M4 19V5M4 19h17" /><path d="m7 15 3-4 3 2 5-7" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    heart: <><path d="M3 12h4l2-6 4 12 2-6h6" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    message: <path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 8.7 8.7 0 0 1-4-.9L4 20l1.1-3.5A7.4 7.4 0 0 1 4 12a7.6 7.6 0 0 1 8-7.5 7.6 7.6 0 0 1 8 7Z" />,
    phone: <><path d="M6.5 3.5 9 8l-2.5 2a14 14 0 0 0 7.5 7.5l2-2.5 4.5 2.5-1 3c-.4 1.2-1.7 1.8-2.9 1.4A18.5 18.5 0 0 1 2.6 6.4C2.2 5.2 2.8 3.9 4 3.5l2.5-1Z" /></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></>,
    shield: <><path d="M12 3 20 6v5c0 5-3.2 8.3-8 10-4.8-1.7-8-5-8-10V6l8-3Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></>,
    spark: <><path d="m12 2 1.3 6.7L20 10l-6.7 1.3L12 18l-1.3-6.7L4 10l6.7-1.3L12 2Z" /><path d="m19 16 .5 2.5L22 19l-2.5.5L19 22l-.5-2.5L16 19l2.5-.5L19 16Z" /></>,
    users: <><circle cx="9" cy="8" r="3" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M15.5 5.5a3 3 0 0 1 0 5.8M17 14a5.2 5.2 0 0 1 4.5 5" /></>,
  }
  return <svg {...common}>{paths[name]}</svg>
}

function Mark({ compact = false }: { compact?: boolean }) {
  return <span className={`brand-mark ${compact ? 'brand-mark--compact' : ''}`}><span className="brand-mark__icon"><Icon name="heart" size={compact ? 19 : 24} /></span>{!compact && <span className="brand-mark__word">Serial<span>Koi</span><small>সিরিয়াল কই</small></span>}</span>
}

function Button({ children, variant = 'primary', href = '#book', to, icon }: { children: ReactNode; variant?: 'primary' | 'ghost' | 'white'; href?: string; to?: string; icon?: IconName }) {
  const content = <>{children}{icon && <Icon name={icon} size={17} />}</>
  return to ? <Link className={`button button--${variant}`} to={to}>{content}</Link> : <a className={`button button--${variant}`} href={href}>{content}</a>
}

function ImageOrFallback({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return <img className={className} src={src} alt={alt} onError={(event) => { event.currentTarget.style.display = 'none' }} />
}

function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return <header className="site-header"><div className="container nav-wrap"><a className="brand-link" href="#top" onClick={close} aria-label="SerialKoi home"><Mark /></a><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}><Icon name={open ? 'close' : 'menu'} size={23} /></button><nav className={`main-nav ${open ? 'main-nav--open' : ''}`}><a href="#top" onClick={close}>Home</a><a href="#how-it-works" onClick={close}>How It Works</a><Link to="/chambers" onClick={close}>For Chambers</Link><a href="#features" onClick={close}>Features</a><a href="#contact" onClick={close}>Contact</a><Link className="nav-login" to="/login" onClick={close}>Login</Link><Button to="/book" icon="arrow">Book a Serial</Button></nav></div></header>
}

function Hero() {
  return <section className="hero" id="top"><div className="hero-grid container"><div className="hero-copy reveal reveal--left"><div className="eyebrow"><span className="eyebrow-dot" /> Smarter care starts here</div><h1>Skip the <span>Waiting Room.</span></h1><p className="hero-lead">Book your doctor's serial, track the live queue, and leave home when your turn is close.</p><div className="hero-actions"><Button to="/book" icon="arrow">Book a Serial</Button><Button to="/chambers" variant="ghost">For Chambers</Button></div><div className="hero-proof"><span><i><Icon name="check" size={13} /></i>No app needed</span><span><i><Icon name="check" size={13} /></i>Live queue updates</span><span><i><Icon name="check" size={13} /></i>SMS alerts</span></div></div><div className="hero-visual reveal reveal--right"><div className="hero-orbit hero-orbit--one" /><div className="hero-orbit hero-orbit--two" /><div className="doctor-backdrop"><span>SerialKoi</span></div><ImageOrFallback src="/image1.png" alt="Doctor using a tablet" className="doctor-image" /><div className="doctor-caption"><span className="status-dot" /> Available for consultation <small>Today, 9:00 AM – 6:00 PM</small></div><QueueCard /><div className="hero-float hero-float--top"><span className="float-icon"><Icon name="shield" size={17} /></span><strong>Trusted by 2,400+</strong><small>patients this month</small></div><div className="hero-float hero-float--bottom"><span className="live-wave"><i /><i /><i /><i /></span><strong>Queue is moving live</strong></div></div></div><div className="hero-swoosh" /></section>
}

function QueueCard() {
  return <div className="queue-card"><div className="queue-card__head"><div className="doctor-mini"><span>FR</span><div><strong>Dr. Farhana Rahman</strong><small>Medicine Specialist</small></div></div><span className="live-pill"><i /> Live</span></div><div className="queue-card__now"><span>NOW SERVING</span><strong>#08</strong><div className="queue-progress"><i /></div></div><div className="queue-card__details"><div><small>Your serial</small><strong>#12</strong></div><div><small>Patients ahead</small><strong>03</strong></div><div><small>Est. wait</small><strong>~10 <em>min</em></strong></div></div><div className="queue-card__foot"><span className="pulse-dot" /> Queue is moving live <span className="arrow-mini">↗</span></div></div>
}

function BenefitsBar() {
  const benefits = [['calendar', 'Book from anywhere', 'Choose a date that works for you'], ['chart', 'Real-time queue tracking', 'Know exactly when to leave'], ['message', 'SMS before your turn', 'Never miss your consultation']]
  return <section className="benefits"><div className="container benefits-grid">{benefits.map(([icon, title, copy]) => <div className="benefit" key={title}><span className="benefit-icon"><Icon name={icon as IconName} size={22} /></span><div><strong>{title}</strong><small>{copy}</small></div></div>)}</div></section>
}

const steps = [['01', 'Book a serial', 'Find your doctor and choose a convenient date.', 'calendar'], ['02', 'Track your position', 'Watch the live queue from wherever you are.', 'chart'], ['03', 'Get an SMS alert', 'We will remind you before your turn arrives.', 'message'], ['04', 'Visit near your turn', 'Arrive relaxed, right when your doctor is ready.', 'pin']] as const

function SectionIntro({ kicker, title, copy, centered = false }: { kicker: string; title: ReactNode; copy: string; centered?: boolean }) {
  return <div className={`section-intro ${centered ? 'section-intro--centered' : ''}`}><div className="eyebrow"><span className="eyebrow-dot" /> {kicker}</div><h2>{title}</h2><p>{copy}</p></div>
}

function HowItWorks() {
  return <section className="section how-section" id="how-it-works"><div className="container"><SectionIntro centered kicker="How SerialKoi works" title={<>A simpler visit, from <span>booking to consultation</span></>} copy="Everything you need for a calmer, more predictable doctor visit — in four simple steps." /><div className="steps-grid">{steps.map(([number, title, copy, icon], index) => <div className="step-wrap" key={number}><article className="step-card reveal" style={{ '--delay': `${index * 100}ms` } as React.CSSProperties}><div className={`step-card__visual step-card__visual--${index + 1}`}><div className="step-number">{number}</div><span className="step-orbit" /><span className="step-dots" /><span className="step-art"><Icon name={icon} size={31} /></span><span className="step-spark">✦</span></div><h3>{title}</h3><p>{copy}</p></article>{index < steps.length - 1 && <span className="step-arrow"><Icon name="arrow" size={19} /></span>}</div>)}</div></div></section>
}

function Chambers() {
  return <section className="section chambers-section" id="chambers"><div className="container chambers-grid"><div className="chambers-copy reveal reveal--left"><div className="eyebrow"><span className="eyebrow-dot" /> Built for busy chambers</div><h2>Less waiting for patients.<br /><span>Easier days for chambers.</span></h2><p>SerialKoi moves your serial list from a notebook to a shared live queue — so patients know their position and assistants can manage the queue easily.</p><div className="chamber-list"><span><i><Icon name="check" size={14} /></i>Simple assistant controls</span><span><i><Icon name="check" size={14} /></i>One shared queue, always updated</span><span><i><Icon name="check" size={14} /></i>Clear reports at a glance</span></div><a className="text-link" href="#contact">Explore SerialKoi for chambers <Icon name="arrow" size={17} /></a></div><DashboardPreview /></div></section>
}

function DashboardPreview() {
  return <div className="dashboard-wrap reveal reveal--right"><div className="dashboard-glow" /><div className="dashboard-window"><div className="dashboard-sidebar"><Mark compact /><div className="side-links"><span className="is-active"><Icon name="users" size={15} /> Queue</span><span><Icon name="calendar" size={15} /> Schedule</span><span><Icon name="chart" size={15} /> Reports</span><span><Icon name="shield" size={15} /> Settings</span></div><div className="side-profile"><span>FA</span><small>Farhana's chamber</small></div></div><div className="dashboard-main"><div className="dash-top"><div><small>Tuesday, June 18, 2025</small><strong>Good morning, Farhana <span>✦</span></strong></div><span className="dash-avatar">FR</span></div><div className="dash-title"><div><h3>Today's queue <span className="dash-live">● Live</span></h3><small>23 patients scheduled</small></div><button>+ Add patient</button></div><div className="dash-stats"><span><small>Now serving</small><strong>#08</strong><em>On time</em></span><span><small>Waiting</small><strong>14</strong><em>patients</em></span><span><small>Completed</small><strong>07</strong><em>today</em></span></div><div className="patient-table"><div className="table-row table-head"><span>Serial</span><span>Patient</span><span>Status</span><span /></div><div className="table-row is-serving"><span>#08</span><span><i className="table-avatar">SA</i> Salma Akter</span><span><b className="tag tag--serving">Serving</b></span><span>•••</span></div><div className="table-row"><span>#09</span><span><i className="table-avatar table-avatar--blue">RH</i> Rahim Hossain</span><span><b className="tag">Waiting</b></span><span>•••</span></div><div className="table-row"><span>#10</span><span><i className="table-avatar table-avatar--purple">NK</i> Nusrat Karim</span><span><b className="tag">Waiting</b></span><span>•••</span></div><div className="table-row table-row--muted"><span>#11</span><span><i className="table-avatar table-avatar--yellow">MA</i> Mahmud Alam</span><span><b className="tag">Waiting</b></span><span>•••</span></div></div><div className="dash-actions"><button className="call-next"><Icon name="arrow" size={15} /> Call next</button><button>Mark absent</button><button>Delay patient</button></div></div></div><div className="dashboard-image-layer"><ImageOrFallback src="/image3.png" alt="SerialKoi dashboard preview" /></div></div>
}

type ChamberPatientStatus = 'serving' | 'waiting' | 'completed' | 'absent'
type ChamberPatient = { id: number; serial: number; initials: string; name: string; status: ChamberPatientStatus; color: string; source: 'Online' | 'Walk-in' | 'Phone'; phone?: string }

const initialChamberPatients: ChamberPatient[] = [
  { id: 8, serial: 8, initials: 'SA', name: 'Salma Akter', status: 'serving', color: '', source: 'Online' },
  { id: 9, serial: 9, initials: 'RH', name: 'Rahim Hossain', status: 'waiting', color: 'table-avatar--blue', source: 'Walk-in' },
  { id: 10, serial: 10, initials: 'NK', name: 'Nusrat Karim', status: 'waiting', color: 'table-avatar--purple', source: 'Phone' },
  { id: 11, serial: 11, initials: 'MA', name: 'Mahmud Alam', status: 'waiting', color: 'table-avatar--yellow', source: 'Online' },
]

type DemoNotification = { id: number; title: string; body: string; time: string; status: 'Sent' | 'Ready' }

const initialDemoNotifications: DemoNotification[] = [
  { id: 1, title: 'Booking confirmation', body: 'Confirmation sent to Salma Akter.', time: '09:12 AM', status: 'Sent' },
  { id: 2, title: '3 patients ahead alert', body: 'Queue alert ready for Rahim Hossain.', time: '09:45 AM', status: 'Ready' },
]

function ChamberWorkspace() {
  const [activeTab, setActiveTab] = useState<'queue' | 'schedule' | 'reports' | 'notifications' | 'settings'>('queue')
  const [patients, setPatients] = useState<ChamberPatient[]>(() => {
    const saved = window.localStorage.getItem('serialkoi-demo-queue')
    if (!saved) return initialChamberPatients
    try { return JSON.parse(saved) as ChamberPatient[] } catch { return initialChamberPatients }
  })
  const [nowServing, setNowServing] = useState(() => {
    const saved = window.localStorage.getItem('serialkoi-demo-queue')
    if (!saved) return 8
    try { return (JSON.parse(saved) as ChamberPatient[]).find((patient) => patient.status === 'serving')?.serial ?? 8 } catch { return 8 }
  })
  const [showAddPatient, setShowAddPatient] = useState(false)
  const [newPatientName, setNewPatientName] = useState('')
  const [newPatientPhone, setNewPatientPhone] = useState('')
  const [entryType, setEntryType] = useState<'Walk-in' | 'Phone'>('Walk-in')
  const [notice, setNotice] = useState('')
  const [sessionName, setSessionName] = useState("Farhana's chamber")
  const [autoSms, setAutoSms] = useState(true)
  const [visitingHours, setVisitingHours] = useState('09:00 AM – 01:00 PM')
  const [bufferSlots, setBufferSlots] = useState('3')
  const [dailyLimit, setDailyLimit] = useState('35')
  const [notifications, setNotifications] = useState<DemoNotification[]>(initialDemoNotifications)

  useEffect(() => { window.localStorage.setItem('serialkoi-demo-queue', JSON.stringify(patients)) }, [patients])

  const waitingPatients = patients.filter((patient) => patient.status === 'waiting')
  const completedPatients = patients.filter((patient) => patient.status === 'completed')

  const showNotice = (message: string) => setNotice(message)

  const addNotification = (title: string, body: string) => {
    setNotifications((current) => [{ id: Date.now(), title, body, time: 'Just now', status: 'Sent' }, ...current])
  }

  const callNext = (patientId?: number) => {
    const nextPatient = patientId ? patients.find((patient) => patient.id === patientId && patient.status === 'waiting') : waitingPatients[0]
    if (!nextPatient) {
      showNotice('Everyone is up to date. There are no waiting patients.')
      return
    }
    setPatients((current) => current.map((patient) => {
      if (patient.status === 'serving') return { ...patient, status: 'completed' }
      if (patient.id === nextPatient.id) return { ...patient, status: 'serving' }
      return patient
    }))
    setNowServing(nextPatient.serial)
    addNotification('3 patients ahead alert', `Queue update prepared for ${nextPatient.name}.`)
    showNotice(`${nextPatient.name} is now being served.`)
  }

  const markAbsent = () => {
    const patient = waitingPatients[0]
    if (!patient) {
      showNotice('There are no waiting patients to mark absent.')
      return
    }
    setPatients((current) => current.map((item) => item.id === patient.id ? { ...item, status: 'absent' } : item))
    showNotice(`${patient.name} was marked absent.`)
  }

  const delayQueue = () => {
    addNotification('Delay notice', 'A queue delay notice is ready for waiting patients.')
    showNotice('Queue delay noted. Patients will see the updated status.')
  }

  const addPatient = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmedName = newPatientName.trim()
    if (!trimmedName) return
    const nextSerial = Math.max(...patients.map((patient) => patient.serial), 0) + 1
    const initials = trimmedName.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
    const avatarColors = ['table-avatar--blue', 'table-avatar--purple', 'table-avatar--yellow']
    setPatients((current) => [...current, { id: nextSerial, serial: nextSerial, initials, name: trimmedName, status: 'waiting', color: avatarColors[nextSerial % avatarColors.length], source: entryType, phone: newPatientPhone }])
    setNewPatientName('')
    setNewPatientPhone('')
    setShowAddPatient(false)
    addNotification('Booking confirmation', `Confirmation prepared for ${trimmedName}.`)
    showNotice(`${trimmedName} was added to serial #${nextSerial}.`)
  }

  const updatePatient = (id: number, status: ChamberPatientStatus) => {
    setPatients((current) => current.map((patient) => patient.id === id ? { ...patient, status } : patient))
    const patient = patients.find((item) => item.id === id)
    if (patient) showNotice(`${patient.name} is now ${status}.`)
  }

  const statusLabel = (status: ChamberPatientStatus) => status.charAt(0).toUpperCase() + status.slice(1)

  return <div className="chamber-workspace-wrap"><div className="dashboard-glow" /><div className="dashboard-window chamber-workspace-window"><aside className="dashboard-sidebar chamber-workspace-sidebar"><Mark compact /><div className="side-links"><button className={activeTab === 'queue' ? 'is-active' : ''} onClick={() => setActiveTab('queue')} type="button"><Icon name="users" size={15} /> Queue</button><button className={activeTab === 'schedule' ? 'is-active' : ''} onClick={() => setActiveTab('schedule')} type="button"><Icon name="calendar" size={15} /> Schedule</button><button className={activeTab === 'reports' ? 'is-active' : ''} onClick={() => setActiveTab('reports')} type="button"><Icon name="chart" size={15} /> Reports</button><button className={activeTab === 'notifications' ? 'is-active' : ''} onClick={() => setActiveTab('notifications')} type="button"><Icon name="bell" size={15} /> Notifications</button><button className={activeTab === 'settings' ? 'is-active' : ''} onClick={() => setActiveTab('settings')} type="button"><Icon name="shield" size={15} /> Settings</button></div><div className="side-profile"><span>FA</span><small>{sessionName}</small></div></aside><div className="dashboard-main chamber-workspace-main"><div className="dash-top"><div><small>Tuesday, June 18, 2025</small><strong>Good morning, Farhana <span>✦</span></strong></div><span className="dash-avatar">FR</span></div>{activeTab === 'queue' && <><div className="dash-title"><div><h3>Today's queue <span className="dash-live">● Live</span></h3><small>{patients.length} patients scheduled · {waitingPatients.length} waiting</small></div><button onClick={() => setShowAddPatient(!showAddPatient)} type="button">+ Add patient</button></div>{showAddPatient && <form className="chamber-add-form" onSubmit={addPatient}><div className="chamber-entry-fields"><label>Patient name<input value={newPatientName} onChange={(event) => setNewPatientName(event.target.value)} placeholder="Enter patient name" autoFocus required /></label><label>Phone number<input value={newPatientPhone} onChange={(event) => setNewPatientPhone(event.target.value)} placeholder="01XXXXXXXXX" inputMode="tel" /></label><label>Entry type<select value={entryType} onChange={(event) => setEntryType(event.target.value as 'Walk-in' | 'Phone')}><option>Walk-in</option><option>Phone</option></select></label></div><button className="call-next" type="submit">Add to queue <Icon name="arrow" size={14} /></button></form>}{notice && <p className="chamber-notice">{notice}</p>}<div className="dash-stats"><span><small>Now serving</small><strong>#{String(nowServing).padStart(2, '0')}</strong><em>On time</em></span><span><small>Waiting</small><strong>{waitingPatients.length}</strong><em>patients</em></span><span><small>Completed</small><strong>{completedPatients.length}</strong><em>today</em></span></div><div className="patient-table chamber-live-table"><div className="table-row table-head"><span>Serial</span><span>Patient</span><span>Status</span><span>Action</span></div>{patients.map((patient) => <div className={`table-row ${patient.status === 'serving' ? 'is-serving' : ''} ${patient.status === 'completed' ? 'table-row--muted' : ''}`} key={patient.id}><span>#{String(patient.serial).padStart(2, '0')}</span><span><i className={`table-avatar ${patient.color}`}>{patient.initials}</i> <span className="chamber-patient-name">{patient.name}<small>{patient.source}{patient.phone ? ` · ${patient.phone}` : ''}</small></span></span><span><b className={`tag tag--${patient.status}`}>{statusLabel(patient.status)}</b></span><span className="chamber-row-action">{patient.status === 'waiting' && <button onClick={() => callNext(patient.id)} type="button">Call</button>}{patient.status === 'serving' && <button onClick={() => updatePatient(patient.id, 'completed')} type="button">Finish</button>}{patient.status === 'absent' && <button onClick={() => updatePatient(patient.id, 'waiting')} type="button">Restore</button>}</span></div>)}</div><div className="dash-actions"><button className="call-next" onClick={() => callNext()} type="button"><Icon name="arrow" size={15} /> Call next</button><button onClick={markAbsent} type="button">Mark absent</button><button onClick={delayQueue} type="button">Delay patient</button><Link className="chamber-public-link" to="/patient/queue">Public queue <Icon name="arrow" size={14} /></Link></div></>}{activeTab === 'schedule' && <div className="chamber-tab-content"><div className="chamber-tab-heading"><div><small>Tuesday, June 18, 2025</small><h3>Today's schedule</h3></div><button className="call-next" onClick={() => setActiveTab('queue')} type="button">Open queue <Icon name="arrow" size={14} /></button></div><div className="chamber-schedule-list"><div><strong>09:00 AM</strong><span><i className="table-avatar">SA</i> Salma Akter</span><b className="tag tag--completed">Completed</b></div><div className="is-current"><strong>10:30 AM</strong><span><i className="table-avatar table-avatar--blue">RH</i> Rahim Hossain</span><b className="tag tag--serving">In queue</b></div><div><strong>11:00 AM</strong><span><i className="table-avatar table-avatar--purple">NK</i> Nusrat Karim</span><b className="tag">Upcoming</b></div><div><strong>11:30 AM</strong><span><i className="table-avatar table-avatar--yellow">MA</i> Mahmud Alam</span><b className="tag">Upcoming</b></div></div></div>}{activeTab === 'reports' && <div className="chamber-tab-content"><div className="chamber-tab-heading"><div><small>JUNE 18, 2025</small><h3>Queue reports</h3></div><span className="report-period">Today</span></div><div className="report-cards"><article><small>Daily patient count</small><strong>{completedPatients.length + 7}</strong><em>↑ 12% vs last week</em></article><article><small>Average wait</small><strong>10 min</strong><em>↓ 4 min vs last week</em></article><article><small>Completion rate</small><strong>86%</strong><em>On track today</em></article></div><div className="report-progress"><div><span>Daily capacity <strong>18 / 24 patients</strong></span><i><b /></i></div><div><span>On-time visits <strong>92%</strong></span><i><b className="is-aqua" /></i></div></div><div className="report-insight-grid"><article><small>Peak hours</small><strong>10:00 AM – 12:00 PM</strong><span>Highest booking volume</span></article><article><small>No-shows</small><strong>2 patients</strong><span>8% of today's bookings</span></article><article><small>Cancellations</small><strong>1 patient</strong><span>Handled before session</span></article><article><small>Subscription billing</small><strong>Basic plan · ৳2,500/mo</strong><span>Next invoice: Jun 30, 2025</span></article></div></div>}{activeTab === 'notifications' && <div className="chamber-tab-content"><div className="chamber-tab-heading"><div><small>DEMO SMS CENTER</small><h3>Notification templates</h3></div><span className="report-period">Frontend only</span></div><div className="notification-actions"><button onClick={() => { addNotification('Booking confirmation', 'Confirmation sent to the latest booking.'); showNotice('Demo booking confirmation sent.') }} type="button"><Icon name="check" size={15} /> Send booking confirmation</button><button onClick={() => { addNotification('3 patients ahead alert', 'Queue alert sent to the next patient.'); showNotice('Demo queue alert sent.') }} type="button"><Icon name="users" size={15} /> Send queue alert</button><button onClick={() => { addNotification('Delay notice', 'Delay notice sent to waiting patients.'); showNotice('Demo delay notice sent.') }} type="button"><Icon name="clock" size={15} /> Send delay notice</button></div><div className="notification-list">{notifications.map((item) => <article key={item.id}><span className="notification-icon"><Icon name="message" size={16} /></span><div><strong>{item.title}</strong><p>{item.body}</p><small>{item.time}</small></div><b className={item.status === 'Sent' ? 'is-sent' : ''}>{item.status}</b></article>)}</div>{notice && <p className="chamber-notice">{notice}</p>}</div>}{activeTab === 'settings' && <div className="chamber-tab-content"><div className="chamber-tab-heading"><div><small>CHAMBER SETTINGS</small><h3>Keep your workspace clear</h3></div></div><form className="chamber-settings-form" onSubmit={(event) => { event.preventDefault(); showNotice('Chamber settings saved.') }}><label>Chamber name<input value={sessionName} onChange={(event) => setSessionName(event.target.value)} /></label><div className="chamber-settings-grid"><label>Visiting hours<select value={visitingHours} onChange={(event) => setVisitingHours(event.target.value)}><option>09:00 AM – 01:00 PM</option><option>02:00 PM – 06:00 PM</option><option>04:00 PM – 08:00 PM</option></select></label><label>Emergency buffer<select value={bufferSlots} onChange={(event) => setBufferSlots(event.target.value)}><option value="0">No buffer</option><option value="2">2 slots</option><option value="3">3 slots</option><option value="5">5 slots</option></select></label><label>Daily serial limit<select value={dailyLimit} onChange={(event) => setDailyLimit(event.target.value)}><option value="20">20 patients</option><option value="35">35 patients</option><option value="50">50 patients</option><option value="75">75 patients</option></select></label></div><label className="chamber-toggle"><span><strong>Automatic SMS reminders</strong><small>Notify patients before their turn.</small></span><input checked={autoSms} onChange={(event) => setAutoSms(event.target.checked)} type="checkbox" /><i /></label><button className="call-next" type="submit">Save settings <Icon name="check" size={14} /></button>{notice && <p className="chamber-notice">{notice}</p>}</form></div>}</div></div></div>
}

const features = [['calendar', 'Online Serial Booking', 'Let patients choose a time that fits their day.'], ['chart', 'Live Queue Tracker', 'A clear, real-time view of what is happening now.'], ['bell', 'SMS Notifications', 'Helpful reminders that keep every visit on track.'], ['phone', 'Walk-in & Phone Entry', 'Add patients in seconds, without slowing down.'], ['spark', 'Reports Dashboard', 'See patterns, improve flow, and plan ahead.']] as const

function Features() {
  return <section className="section features-section" id="features"><div className="container"><SectionIntro centered kicker="Everything in one flow" title={<>A better queue for <span>everyone.</span></>} copy="Thoughtful tools for patients, assistants, and doctors — designed to make the day feel lighter." /><div className="features-grid">{features.map(([icon, title, copy], index) => <article className="feature-card reveal" style={{ '--delay': `${index * 80}ms` } as React.CSSProperties} key={title}><span className={`feature-icon feature-icon--${index + 1}`}><Icon name={icon} size={24} /></span><h3>{title}</h3><p>{copy}</p><a href="#contact" aria-label={`Learn more about ${title}`}><Icon name="arrow" size={18} /></a></article>)}</div></div></section>
}

function BenefitsStrip() {
  return <section className="benefits-strip"><div className="container benefits-strip__inner"><span className="strip-leaf">✦</span><strong>Made for calmer care days</strong><div><span><Icon name="clock" size={17} /> 24/7 booking access</span><span><Icon name="users" size={17} /> One shared live queue</span><span><Icon name="spark" size={17} /> Simple assistant controls</span></div></div></section>
}

function FinalCta() {
  return <section className="cta-section" id="book"><div className="cta-bg-grid" /><div className="container cta-content"><div className="cta-kicker"><Icon name="heart" size={18} /> Better visits begin before you arrive</div><h2>Your time matters.<br /><span>Your turn, made clear.</span></h2><p>Book your next doctor's serial in less than a minute.</p><Button to="/book" variant="white" icon="arrow">Book a Serial</Button></div><div className="cta-orb cta-orb--one" /><div className="cta-orb cta-orb--two" /></section>
}

function Footer() {
  return <footer className="site-footer" id="contact"><div className="container"><div className="footer-top"><div className="footer-brand"><a href="#top"><Mark /></a><p>A smarter queue.<br />A healthier community.</p></div><div className="footer-links"><div><strong>Explore</strong><a href="#how-it-works">How it works</a><a href="#features">Features</a><a href="#chambers">For chambers</a></div><div><strong>Support</strong><a href="#contact">Help center</a><a href="#contact">Contact us</a><a href="#login">Log in</a></div><div className="footer-social"><strong>Stay connected</strong><div><a href="#contact" aria-label="Facebook">f</a><a href="#contact" aria-label="Instagram">◎</a><a href="#contact" aria-label="LinkedIn">in</a><a href="#contact" aria-label="Email"><Icon name="message" size={16} /></a></div></div></div></div><div className="footer-bottom"><span>© 2025 SerialKoi. All rights reserved.</span><span>Made with <span className="footer-heart">♥</span> for a healthier community</span></div></div></footer>
}

function ChambersPage() {
  const [submitted, setSubmitted] = useState(false)

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return <main className="chambers-page"><header className="chambers-header"><div className="container chambers-header__inner"><Link to="/" aria-label="SerialKoi home"><Mark /></Link><div><Link className="chambers-header__back" to="/"><Icon name="arrow" size={15} /> Back to home</Link><Link className="chambers-header__setup" to="/chambers#get-started">Set up your chamber</Link><Link className="chambers-header__login" to="/chamber/login">Your chamber</Link></div></div></header><section className="chambers-hero"><div className="container chambers-hero__grid"><div className="chambers-hero__copy reveal reveal--left"><div className="eyebrow"><span className="eyebrow-dot" /> For modern chambers</div><h1>Less waiting.<br /><span>More care.</span></h1><p>Give your patients a clear live queue and give your assistant a calmer way to run the day.</p><div className="chambers-hero__actions"><a className="button button--white" href="#get-started">Set up your chamber <Icon name="arrow" size={17} /></a><Link className="button button--ghost chambers-hero__chamber-link" to="/chamber/login">Your chamber <Icon name="arrow" size={17} /></Link><a className="chambers-hero__link" href="#features">See how it works <Icon name="arrow" size={15} /></a></div><div className="chambers-hero__proof"><span><Icon name="check" size={14} /> Quick setup</span><span><Icon name="check" size={14} /> No hardware needed</span></div></div><div className="chambers-hero__dashboard reveal reveal--right"><DashboardPreview /></div></div></section><section className="chamber-value" id="features"><div className="container"><div className="section-intro section-intro--centered"><div className="eyebrow"><span className="eyebrow-dot" /> One calmer workflow</div><h2>Everything your chamber needs to <span>flow better.</span></h2><p>SerialKoi helps every person in the chamber see the same queue, at the same time.</p></div><div className="chamber-value__grid"><article><span><Icon name="users" size={23} /></span><h3>One shared queue</h3><p>Patients, assistants, and doctors work from one clear source of truth.</p></article><article><span><Icon name="clock" size={23} /></span><h3>Simple daily controls</h3><p>Call next, mark absent, re-insert, and handle delays in a few clicks.</p></article><article><span><Icon name="chart" size={23} /></span><h3>Useful visibility</h3><p>Understand your flow with lightweight reports and daily snapshots.</p></article></div></div></section><section className="chamber-start" id="get-started"><div className="container chamber-start__grid"><div className="chamber-start__copy"><div className="eyebrow"><span className="eyebrow-dot" /> Get started with SerialKoi</div><h2>Ready for an easier <span>chamber day?</span></h2><p>Tell us a little about your chamber. This demo form is ready for the future onboarding flow.</p><div className="chamber-start__steps"><span><b>01</b> Share your details</span><span><b>02</b> Set up your sessions</span><span><b>03</b> Start your live queue</span></div></div><div className="chamber-form-card">{submitted ? <div className="chamber-form-success"><span className="success-icon"><Icon name="check" size={28} /></span><h3>Thanks — we received it.</h3><p>Your chamber setup request is saved as a demo. We will follow up with the next setup steps.</p><button className="button button--ghost" onClick={() => setSubmitted(false)}>Submit another request</button></div> : <form onSubmit={submit}><h3>Register your chamber</h3><p>Start with the basics. You can add schedules and doctors later.</p><label>Chamber name<input placeholder="e.g. Rahman Medical Centre" required /></label><label>Owner or assistant name<input placeholder="Your full name" required /></label><div className="chamber-form__row"><label>Preferred hospital / clinic<select defaultValue="" required><option value="" disabled>Select a clinic</option><option>Dhanmondi Medical Centre</option><option>Uttara Care Hospital</option><option>Banani Heart Clinic</option></select></label><label>Specialty<select defaultValue="" required><option value="" disabled>Select a specialty</option><option>Medicine</option><option>Child health</option><option>Cardiology</option><option>Dermatology</option><option>Orthopedics</option><option>Women’s health</option></select></label></div><div className="chamber-form__row"><label>Phone number<input placeholder="+880 1XXX-XXXXXX" required /></label><label>Email address<input type="email" placeholder="you@example.com" required /></label></div><div className="chamber-form__row"><label>Number of doctors<select defaultValue="1"><option>1 doctor</option><option>2 doctors</option><option>3 doctors</option><option>4+ doctors</option></select></label><label>Preferred start date<input type="date" /></label></div><div className="chamber-form__row"><label>Visiting hours<select defaultValue="09:00 AM – 01:00 PM"><option>09:00 AM – 01:00 PM</option><option>02:00 PM – 06:00 PM</option><option>04:00 PM – 08:00 PM</option></select></label><label>Emergency buffer slots<select defaultValue="3"><option value="0">No buffer</option><option value="2">2 slots</option><option value="3">3 slots</option><option value="5">5 slots</option></select></label></div><label>Daily serial limit<select defaultValue="35"><option value="20">20 patients per session</option><option value="35">35 patients per session</option><option value="50">50 patients per session</option><option value="75">75 patients per session</option></select></label><label>Additional notes<textarea placeholder="Tell us about your chamber or setup needs" rows={3} /></label><button className="booking-submit" type="submit">Request setup <Icon name="arrow" size={17} /></button></form>}</div></div></section><footer className="chambers-footer"><div className="container"><Mark /><span>© 2025 SerialKoi · A smarter queue for healthier communities.</span></div></footer></main>
}

type BookingDoctor = { id: string; initials: string; name: string; category: string; categoryLabel: string; specialty: string; location: string; visitingHours: string; color: string; fee: number; availability: Record<number, string[]> }

const bookingDoctors: BookingDoctor[] = [
  { id: 'farhana', initials: 'FR', name: 'Dr. Farhana Rahman', category: 'medicine', categoryLabel: 'Medicine', specialty: 'Medicine Specialist', location: 'Dhanmondi Medical Centre', visitingHours: '09:00 AM – 01:00 PM', color: 'teal', fee: 800, availability: { 0: ['09:00 AM', '10:30 AM', '03:30 PM'], 1: ['09:00 AM', '12:00 PM'], 2: ['10:30 AM', '03:30 PM'], 3: ['09:00 AM', '12:00 PM'], 4: ['10:30 AM'], 5: ['09:00 AM', '03:30 PM'], 6: ['12:00 PM'] } },
  { id: 'sadia', initials: 'SA', name: 'Dr. Sadia Ahmed', category: 'specialist', categoryLabel: 'Child health', specialty: 'Child Specialist', location: 'Uttara Care Hospital', visitingHours: '02:00 PM – 06:00 PM', color: 'purple', fee: 700, availability: { 0: ['09:30 AM', '11:00 AM'], 1: ['02:00 PM', '05:00 PM'], 2: ['09:30 AM'], 3: ['11:00 AM', '02:00 PM'], 4: ['05:00 PM'], 5: ['09:30 AM', '02:00 PM'], 6: ['11:00 AM'] } },
  { id: 'tahmid', initials: 'TH', name: 'Dr. Tahmid Hasan', category: 'specialist', categoryLabel: 'Heart', specialty: 'Cardiology', location: 'Banani Heart Clinic', visitingHours: '04:00 PM – 08:00 PM', color: 'blue', fee: 1000, availability: { 0: ['10:00 AM', '01:00 PM'], 1: ['04:00 PM', '06:30 PM'], 2: ['10:00 AM'], 3: ['01:00 PM', '04:00 PM'], 4: ['06:30 PM'], 5: ['10:00 AM', '04:00 PM'], 6: ['01:00 PM'] } },
  { id: 'nabila', initials: 'NK', name: 'Dr. Nabila Karim', category: 'specialist', categoryLabel: 'Skin', specialty: 'Dermatology', location: 'Dhanmondi Medical Centre', visitingHours: '09:00 AM – 01:00 PM', color: 'coral', fee: 900, availability: { 0: ['11:00 AM', '02:30 PM'], 1: ['09:30 AM'], 2: ['11:00 AM', '05:00 PM'], 3: ['02:30 PM'], 4: ['09:30 AM', '11:00 AM'], 5: ['05:00 PM'], 6: ['02:30 PM'] } },
  { id: 'arif', initials: 'AC', name: 'Dr. Arif Chowdhury', category: 'specialist', categoryLabel: 'Bone & joint', specialty: 'Orthopedics', location: 'Uttara Care Hospital', visitingHours: '02:00 PM – 06:00 PM', color: 'orange', fee: 750, availability: { 0: ['08:30 AM', '04:30 PM'], 1: ['11:30 AM'], 2: ['08:30 AM', '04:30 PM'], 3: ['11:30 AM', '06:00 PM'], 4: ['08:30 AM'], 5: ['04:30 PM'], 6: ['11:30 AM'] } },
  { id: 'maliha', initials: 'MS', name: 'Dr. Maliha Sultana', category: 'specialist', categoryLabel: 'Women’s health', specialty: 'Gynecology', location: 'Banani Heart Clinic', visitingHours: '04:00 PM – 08:00 PM', color: 'rose', fee: 850, availability: { 0: ['01:30 PM', '05:30 PM'], 1: ['10:00 AM'], 2: ['01:30 PM'], 3: ['05:30 PM'], 4: ['10:00 AM', '01:30 PM'], 5: ['05:30 PM'], 6: ['10:00 AM'] } },
]

const formatVisitFee = (fee: number) => `৳${fee.toLocaleString('en-BD')}`
const patientBookingCancelledKey = 'serialkoi-patient-booking-cancelled'
const isPatientBookingCancelled = () => window.localStorage.getItem(patientBookingCancelledKey) === 'true'
const cancelPatientBooking = () => window.localStorage.setItem(patientBookingCancelledKey, 'true')

const timeToMinutes = (value: string) => {
  const [clock, period] = value.split(' ')
  const [hours, minutes] = clock.split(':').map(Number)
  const normalizedHours = hours % 12 + (period === 'PM' ? 12 : 0)
  return normalizedHours * 60 + minutes
}

const timeFitsVisitingHours = (time: string, visitingHours: string) => {
  const [start, end] = visitingHours.split(' – ')
  const currentMinutes = timeToMinutes(time)
  return currentMinutes >= timeToMinutes(start) && currentMinutes <= timeToMinutes(end)
}

const doctorTimesForDate = (doctor: BookingDoctor, dateIndex: number) => (doctor.availability[dateIndex] ?? []).filter((time) => timeFitsVisitingHours(time, doctor.visitingHours))

function BookingPage() {
  const [selectedDoctor, setSelectedDoctor] = useState(bookingDoctors[0].id)
  const [doctorCategory, setDoctorCategory] = useState('all')
  const [clinicFilter, setClinicFilter] = useState('all')
  const [doctorFilter, setDoctorFilter] = useState('all')
  const [specialtyFilter, setSpecialtyFilter] = useState('all')
  const [selectedDate, setSelectedDate] = useState(0)
  const [selectedTime, setSelectedTimeState] = useState(bookingDoctors[0].availability[0][0])
  const [patientName, setPatientName] = useState('')
  const [patientPhone, setPatientPhone] = useState('')
  const navigate = useNavigate()
  const dateOptions = Array.from({ length: 7 }, (_, index) => {
    const date = new Date()
    date.setDate(date.getDate() + index)
    return { index, day: date.toLocaleDateString('en-US', { weekday: 'short' }), date: date.getDate(), month: date.toLocaleDateString('en-US', { month: 'short' }) }
  })
  const clinics = Array.from(new Set(bookingDoctors.map((item) => item.location)))
  const specialties = Array.from(new Set(bookingDoctors.map((item) => item.specialty)))
  const filterDoctors = ({ category = doctorCategory, clinic = clinicFilter, doctor = doctorFilter, specialty = specialtyFilter }: { category?: string; clinic?: string; doctor?: string; specialty?: string } = {}) => bookingDoctors.filter((item) => (category === 'all' || item.category === category) && (clinic === 'all' || item.location === clinic) && (doctor === 'all' || item.id === doctor) && (specialty === 'all' || item.specialty === specialty))
  const doctor = bookingDoctors.find((item) => item.id === selectedDoctor) ?? bookingDoctors[0]
  const categoryDoctors = filterDoctors()
  const availableTimes = Array.from(new Set(categoryDoctors.flatMap((item) => doctorTimesForDate(item, selectedDate))))
  const visibleDoctors = categoryDoctors.filter((item) => doctorTimesForDate(item, selectedDate).includes(selectedTime))
  const selectedDateLabel = dateOptions[selectedDate]

  const chooseDoctor = (doctorId: string) => {
    const nextDoctor = bookingDoctors.find((item) => item.id === doctorId) ?? bookingDoctors[0]
    setSelectedDoctor(nextDoctor.id)
    setSelectedTimeState(doctorTimesForDate(nextDoctor, selectedDate)[0] ?? availableTimes[0] ?? '')
  }

  const chooseCategory = (category: string) => {
    setDoctorCategory(category)
    setDoctorFilter('all')
    const nextDoctor = filterDoctors({ category, doctor: 'all' })[0] ?? bookingDoctors[0]
    chooseDoctor(nextDoctor.id)
  }

  const applyFilter = (filters: { clinic?: string; doctor?: string; specialty?: string }) => {
    const nextFilters = { clinic: filters.clinic ?? clinicFilter, doctor: filters.doctor ?? doctorFilter, specialty: filters.specialty ?? specialtyFilter }
    if (filters.clinic !== undefined) setClinicFilter(filters.clinic)
    if (filters.doctor !== undefined) setDoctorFilter(filters.doctor)
    if (filters.specialty !== undefined) setSpecialtyFilter(filters.specialty)
    const nextDoctor = filterDoctors(nextFilters)[0]
    if (nextDoctor) {
      setSelectedDoctor(nextDoctor.id)
      setSelectedTimeState(doctorTimesForDate(nextDoctor, selectedDate)[0] ?? '')
    }
  }

  const chooseDate = (dateIndex: number) => {
    const nextDoctor = categoryDoctors.find((item) => doctorTimesForDate(item, dateIndex).length > 0) ?? bookingDoctors[0]
    const nextTimes = doctorTimesForDate(nextDoctor, dateIndex)
    setSelectedDate(dateIndex)
    setSelectedDoctor(nextDoctor.id)
    setSelectedTimeState(nextTimes[0] ?? '')
  }

  const setSelectedTime = (time: string) => {
    const nextDoctor = categoryDoctors.find((item) => (item.availability[selectedDate] ?? []).includes(time))
    setSelectedTimeState(time)
    if (nextDoctor) setSelectedDoctor(nextDoctor.id)
  }

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    navigate('/payment', { state: { doctorId: selectedDoctor, selectedDateLabel, selectedTime, patientName, patientPhone } })
  }

  return <main className="booking-page"><BookingHeader /><div className="container booking-layout"><section className="booking-main"><div className="booking-progress"><span className="is-active"><b>1</b> Choose doctor</span><i /><span className="is-active"><b>2</b> Pick a date</span><i /><span><b>3</b> Confirm</span></div><div className="booking-heading"><div className="eyebrow"><span className="eyebrow-dot" /> Patient booking</div><h1>Book your <span>serial.</span></h1><p>Choose a medical category, doctor, date, and consultation time. We will keep you updated as the queue moves.</p></div><div className="booking-section"><div className="booking-section__heading"><div><small>STEP 1</small><h2>Choose your doctor</h2></div><span className="booking-count">{visibleDoctors.length} available now</span></div><div className="doctor-categories">{[['all', 'All doctors'], ['medicine', 'Medicine'], ['specialist', 'Specialists']].map(([value, label]) => <button className={doctorCategory === value ? 'is-active' : ''} key={value} onClick={() => chooseCategory(value)} type="button">{label}</button>)}</div><div className="booking-filters"><label><span>Clinic</span><select value={clinicFilter} onChange={(event) => applyFilter({ clinic: event.target.value })}><option value="all">All clinics</option>{clinics.map((clinic) => <option key={clinic} value={clinic}>{clinic}</option>)}</select></label><label><span>Doctor</span><select value={doctorFilter} onChange={(event) => applyFilter({ doctor: event.target.value })}><option value="all">All doctors</option>{bookingDoctors.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><label><span>Specialty</span><select value={specialtyFilter} onChange={(event) => applyFilter({ specialty: event.target.value })}><option value="all">All specialties</option>{specialties.map((specialty) => <option key={specialty} value={specialty}>{specialty}</option>)}</select></label></div><div className="doctor-options">{visibleDoctors.length > 0 ? visibleDoctors.map((item) => <button className={`doctor-option ${selectedDoctor === item.id ? 'is-selected' : ''}`} key={item.id} onClick={() => chooseDoctor(item.id)} type="button"><span className={`doctor-avatar doctor-avatar--${item.color}`}>{item.initials}</span><span className="doctor-option__copy"><strong>{item.name}</strong><small>{item.specialty} · {item.categoryLabel}</small><small className="doctor-option__hours">Visiting hours: {item.visitingHours}</small><em><Icon name="pin" size={12} /> {item.location} · {formatVisitFee(item.fee)}</em></span><span className="doctor-option__check"><Icon name="check" size={14} /></span></button>) : <div className="booking-empty">No doctors match these clinic, doctor, specialty, and time filters. Try another filter or time.</div>}</div></div><div className="booking-section"><div className="booking-section__heading"><div><small>STEP 2</small><h2>Pick a date</h2></div><span className="booking-count">Next 7 days</span></div><div className="date-options">{dateOptions.map((item) => <button className={`date-option ${selectedDate === item.index ? 'is-selected' : ''}`} key={item.index} onClick={() => chooseDate(item.index)} type="button"><small>{item.day}</small><strong>{item.date}</strong><span>{item.month}</span></button>)}</div></div><div className="booking-section"><div className="booking-section__heading"><div><small>STEP 3</small><h2>Choose a time</h2></div><span className="booking-count">{availableTimes.length} slots · {doctor.visitingHours}</span></div><div className="time-options">{availableTimes.map((time) => <button className={`time-option ${selectedTime === time ? 'is-selected' : ''}`} key={time} onClick={() => setSelectedTime(time)} type="button"><Icon name="clock" size={15} /> {time}</button>)}</div></div><div className="booking-section booking-patient"><div className="booking-section__heading"><div><small>STEP 4</small><h2>Patient details</h2></div><span className="booking-count">Secure & private</span></div><form className="patient-form" onSubmit={submit}><label>Patient name<input value={patientName} onChange={(event) => setPatientName(event.target.value)} placeholder="Enter full name" required /></label><label>Phone number<input value={patientPhone} onChange={(event) => setPatientPhone(event.target.value)} placeholder="+880 1XXX-XXXXXX" required /></label><button className="booking-submit" type="submit">Continue to payment <Icon name="arrow" size={17} /></button></form></div></section><aside className="booking-summary"><div className="summary-sticky"><div className="summary-top"><span className="eyebrow"><span className="eyebrow-dot" /> Your booking</span><Icon name="calendar" size={20} /></div><div className="summary-doctor"><span className={`doctor-avatar doctor-avatar--${doctor.color}`}>{doctor.initials}</span><div><strong>{doctor.name}</strong><small>{doctor.specialty} · {doctor.categoryLabel}</small></div></div><div className="summary-line"><span><Icon name="pin" size={15} /> Chamber</span><strong>{doctor.location}</strong></div><div className="summary-line"><span><Icon name="clock" size={15} /> Visiting hours</span><strong>{doctor.visitingHours}</strong></div><div className="summary-line"><span>Visit fee</span><strong>{formatVisitFee(doctor.fee)}</strong></div><div className="summary-line"><span><Icon name="calendar" size={15} /> Date</span><strong>{selectedDateLabel.day}, {selectedDateLabel.date} {selectedDateLabel.month}</strong></div><div className="summary-line"><span><Icon name="clock" size={15} /> Time</span><strong>{selectedTime}</strong></div><div className="summary-serial"><small>Estimated serial</small><strong>#12</strong><span>Currently serving #08 · 3 patients ahead</span></div><div className="summary-note"><Icon name="message" size={15} /><span>We will send an SMS when your turn is getting close.</span></div></div></aside></div></main>
}

type PaymentBookingState = { doctorId: string; selectedDateLabel: { day: string; date: number; month: string }; selectedTime: string; patientName: string; patientPhone: string }

function PaymentPage() {
  const location = useLocation()
  const booking = location.state as PaymentBookingState | null
  const doctor = bookingDoctors.find((item) => item.id === booking?.doctorId) ?? bookingDoctors[0]
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bkash' | 'nagad'>('card')
  const [cardNumber, setCardNumber] = useState('')
  const [cardExpiry, setCardExpiry] = useState('')
  const [cardCvv, setCardCvv] = useState('')
  const [walletNumber, setWalletNumber] = useState('')
  const [paymentError, setPaymentError] = useState('')
  const [paymentReference, setPaymentReference] = useState('')

  if (!booking) {
    return <main className="payment-page"><BookingHeader /><section className="payment-empty"><span className="success-icon"><Icon name="calendar" size={28} /></span><h1>Choose a serial first.</h1><p>Select a doctor and appointment time before opening the payment page.</p><Link className="button button--primary" to="/book">Back to booking <Icon name="arrow" size={17} /></Link></section></main>
  }

  const submitPayment = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setPaymentError('')
    if (paymentMethod === 'card' && (cardNumber.replace(/\D/g, '').length < 12 || !cardExpiry || cardCvv.length < 3)) {
      setPaymentError('Enter a valid card number, expiry date, and CVV.')
      return
    }
    if (paymentMethod !== 'card' && walletNumber.replace(/\D/g, '').length < 11) {
      setPaymentError(`Enter a valid ${paymentMethod === 'bkash' ? 'bKash' : 'Nagad'} number.`)
      return
    }
    window.localStorage.removeItem(patientBookingCancelledKey)
    setPaymentReference(`SK-${Date.now().toString().slice(-6)}`)
  }

  if (paymentReference) {
    return <main className="booking-page"><BookingHeader /><section className="booking-success"><span className="success-icon"><Icon name="check" size={30} /></span><div className="eyebrow"><span className="eyebrow-dot" /> Payment confirmed</div><h1>Your serial is <span>confirmed.</span></h1><p>We have saved your booking and payment. The live queue will be available when the visit begins.</p><p className="payment-reference">Payment reference: <strong>{paymentReference}</strong></p><div className="ticket-card"><div className="ticket-card__top"><div><small>YOUR SERIAL</small><strong>#12</strong></div><span className="live-pill"><i /> Paid</span></div><div className="ticket-card__doctor"><span className={`doctor-avatar doctor-avatar--${doctor.color}`}>{doctor.initials}</span><div><strong>{doctor.name}</strong><small>{doctor.specialty} · {doctor.categoryLabel}</small></div></div><div className="ticket-card__meta"><span><small>Date</small><strong>{booking.selectedDateLabel.day}, {booking.selectedDateLabel.date} {booking.selectedDateLabel.month}</strong></span><span><small>Time</small><strong>{booking.selectedTime}</strong></span><span><small>Visit fee</small><strong>{formatVisitFee(doctor.fee)}</strong></span></div></div><div className="booking-success__actions"><Link className="button button--primary" to="/patient">View live queue <Icon name="arrow" size={17} /></Link><Link className="button button--ghost" to="/book">Book another serial</Link></div></section></main>
  }

  return <main className="payment-page"><BookingHeader /><div className="container payment-layout"><section className="payment-main"><Link className="payment-back" to="/book"><Icon name="arrow" size={16} /> Back to booking</Link><div className="payment-page-heading"><div className="eyebrow"><span className="eyebrow-dot" /> Secure checkout</div><h1>Complete your <span>payment.</span></h1><p>Your serial is reserved for the selected doctor and time while you complete this demo payment.</p></div><section className="payment-page-card"><div className="payment-section-heading"><div><small>PAYMENT METHOD</small><h2>Choose how to pay</h2></div><span className="payment-secure-label"><Icon name="shield" size={14} /> Secure</span></div><div className="payment-methods"><button className={paymentMethod === 'card' ? 'is-active' : ''} onClick={() => { setPaymentMethod('card'); setPaymentError('') }} type="button">Card</button><button className={paymentMethod === 'bkash' ? 'is-active' : ''} onClick={() => { setPaymentMethod('bkash'); setPaymentError('') }} type="button">bKash</button><button className={paymentMethod === 'nagad' ? 'is-active' : ''} onClick={() => { setPaymentMethod('nagad'); setPaymentError('') }} type="button">Nagad</button></div><form className="payment-form" onSubmit={submitPayment}>{paymentMethod === 'card' ? <div className="payment-fields"><label>Card number<input value={cardNumber} onChange={(event) => setCardNumber(event.target.value)} placeholder="4242 4242 4242 4242" inputMode="numeric" autoComplete="cc-number" required /></label><div className="payment-field-row"><label>Expiry date<input value={cardExpiry} onChange={(event) => setCardExpiry(event.target.value)} placeholder="MM/YY" autoComplete="cc-exp" required /></label><label>CVV<input value={cardCvv} onChange={(event) => setCardCvv(event.target.value)} placeholder="123" inputMode="numeric" autoComplete="cc-csc" required /></label></div></div> : <label>{paymentMethod === 'bkash' ? 'bKash' : 'Nagad'} number<input value={walletNumber} onChange={(event) => setWalletNumber(event.target.value)} placeholder="01XXXXXXXXX" inputMode="tel" required /></label>}{paymentError && <p className="payment-error">{paymentError}</p>}<button className="booking-submit" type="submit">Pay {formatVisitFee(doctor.fee)} <Icon name="arrow" size={17} /></button></form><p className="payment-demo-note">Demo gateway only. No real payment is processed.</p></section></section><aside className="payment-summary"><div className="summary-sticky"><div className="summary-top"><span className="eyebrow"><span className="eyebrow-dot" /> Booking summary</span><Icon name="shield" size={20} /></div><div className="summary-doctor"><span className={`doctor-avatar doctor-avatar--${doctor.color}`}>{doctor.initials}</span><div><strong>{doctor.name}</strong><small>{doctor.specialty} · {doctor.categoryLabel}</small></div></div><div className="summary-line"><span><Icon name="pin" size={15} /> Clinic</span><strong>{doctor.location}</strong></div><div className="summary-line"><span><Icon name="calendar" size={15} /> Date</span><strong>{booking.selectedDateLabel.day}, {booking.selectedDateLabel.date} {booking.selectedDateLabel.month}</strong></div><div className="summary-line"><span><Icon name="clock" size={15} /> Time</span><strong>{booking.selectedTime}</strong></div><div className="payment-summary-total"><span>Visit fee</span><strong>{formatVisitFee(doctor.fee)}</strong></div><div className="summary-note"><Icon name="shield" size={15} /><span>Payment is protected in this demo checkout.</span></div></div></aside></div></main>
}

function BookingHeader() {
  return <header className="booking-header"><div className="container booking-header__inner"><Link to="/" aria-label="SerialKoi home"><Mark /></Link><Link className="booking-close" to="/"><Icon name="close" size={19} /> Exit booking</Link></div></header>
}

type AuthMode = 'login' | 'signup'
type DemoAccount = { name: string; identifier: string; password: string }

function AuthPage({ initialMode = 'login' }: { initialMode?: AuthMode }) {
  const navigate = useNavigate()
  const [mode, setMode] = useState<AuthMode>(initialMode)
  const [name, setName] = useState('')
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode)
    setMessage('')
    setError('')
  }

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage('')
    setError('')

    if (mode === 'signup') {
      if (password.length < 6) {
        setError('Use at least 6 characters for your password.')
        return
      }
      if (password !== confirmPassword) {
        setError('Your passwords do not match.')
        return
      }
      const account: DemoAccount = { name, identifier: identifier.trim(), password }
      window.localStorage.setItem('serialkoi-demo-account', JSON.stringify(account))
      setMessage('Your account is ready. You can now log in.')
      setMode('login')
      setPassword('')
      setConfirmPassword('')
      return
    }

    const storedAccount = window.localStorage.getItem('serialkoi-demo-account')
    const account = storedAccount ? JSON.parse(storedAccount) as DemoAccount : null
    if (account && (account.identifier !== identifier.trim() || account.password !== password)) {
      setError('Those credentials do not match the saved demo account.')
      return
    }
    window.localStorage.setItem('serialkoi-demo-session', 'active')
    navigate('/patient')
  }

  return <main className="auth-page"><div className="auth-orb auth-orb--one" /><div className="auth-orb auth-orb--two" /><div className="auth-layout"><section className="auth-promo"><Link className="auth-brand" to="/"><Mark /></Link><div className="auth-promo__content"><div className="eyebrow"><span className="eyebrow-dot" /> Your calmer care day starts here</div><h1>Know your turn.<br /><span>Plan your visit.</span></h1><p>Join SerialKoi to book doctor serials, follow your live queue, and get notified before it is time to leave.</p><div className="auth-points"><span><i><Icon name="check" size={13} /></i>No app needed</span><span><i><Icon name="check" size={13} /></i>Live queue updates</span><span><i><Icon name="check" size={13} /></i>Friendly SMS reminders</span></div></div><div className="auth-promo__quote"><span>“</span><p>Healthcare feels easier when the waiting is clear.</p></div></section><section className="auth-panel"><Link className="auth-back" to="/"><Icon name="arrow" size={16} /> Back to home</Link><div className="auth-card"><div className="auth-card__header"><span className="auth-icon"><Icon name="shield" size={22} /></span><div><div className="eyebrow">SerialKoi account</div><h2>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2></div></div><p className="auth-subtitle">{mode === 'login' ? 'Log in to keep your next visit on track.' : 'Set up your account in less than a minute.'}</p><div className="auth-tabs"><button className={mode === 'login' ? 'is-active' : ''} onClick={() => switchMode('login')} type="button">Log in</button><button className={mode === 'signup' ? 'is-active' : ''} onClick={() => switchMode('signup')} type="button">Sign up</button></div><form onSubmit={submit} className="auth-form">{mode === 'signup' && <label>Full name<input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Ayesha Rahman" required /></label>}<label>Phone or email<input value={identifier} onChange={(event) => setIdentifier(event.target.value)} placeholder="you@example.com" autoComplete="username" required /></label><label>Password<input value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required /></label>{mode === 'signup' && <label>Confirm password<input value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Repeat your password" type="password" autoComplete="new-password" required /></label>}{mode === 'login' && <div className="auth-form__meta"><label className="remember"><input type="checkbox" /> <span>Remember me</span></label><a href="#forgot">Forgot password?</a></div>}{error && <p className="auth-message auth-message--error">{error}</p>}{message && <p className="auth-message auth-message--success">{message}</p>}<button className="auth-submit" type="submit">{mode === 'login' ? 'Log in to SerialKoi' : 'Create SerialKoi account'}<Icon name="arrow" size={17} /></button></form><p className="auth-legal">By continuing, you agree to SerialKoi's <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</p></div></section></div></main>
}

function ChamberLoginPage() {
  const navigate = useNavigate()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    window.localStorage.setItem('serialkoi-chamber-session', 'active')
    navigate('/chamber')
  }

  return <main className="auth-page chamber-auth-page"><div className="auth-orb auth-orb--one" /><div className="auth-orb auth-orb--two" /><div className="auth-layout"><section className="auth-promo"><Link className="auth-brand" to="/"><Mark /></Link><div className="auth-promo__content"><div className="eyebrow"><span className="eyebrow-dot" /> Your chamber, in one clear view</div><h1>Run a calmer<br /><span>chamber day.</span></h1><p>Log in to manage your live queue, add patients, and keep every consultation moving smoothly.</p><div className="auth-points"><span><i><Icon name="check" size={13} /></i>One shared live queue</span><span><i><Icon name="check" size={13} /></i>Simple assistant controls</span><span><i><Icon name="check" size={13} /></i>Useful daily reports</span></div></div><div className="auth-promo__quote"><span>“</span><p>Give your team a clearer way to run the day.</p></div></section><section className="auth-panel"><Link className="auth-back" to="/chambers"><Icon name="arrow" size={16} /> Back to chambers</Link><div className="auth-card"><div className="auth-card__header"><span className="auth-icon"><Icon name="shield" size={22} /></span><div><div className="eyebrow">Chamber account</div><h2>Welcome back</h2></div></div><p className="auth-subtitle">Log in to open your chamber dashboard.</p><form onSubmit={submit} className="auth-form"><label>Email or phone<input value={identifier} onChange={(event) => setIdentifier(event.target.value)} placeholder="you@example.com" autoComplete="username" required /></label><label>Password<input value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" type="password" autoComplete="current-password" required /></label><button className="auth-submit" type="submit">Log in to your chamber <Icon name="arrow" size={17} /></button></form><p className="auth-legal">Need to set up a chamber? <Link to="/chambers#get-started">Get started with SerialKoi</Link>.</p></div></section></div></main>
}

function ChamberDashboardPage() {
  const navigate = useNavigate()

  useEffect(() => {
    if (window.localStorage.getItem('serialkoi-chamber-session') !== 'active') {
      navigate('/chamber/login', { replace: true })
    }
  }, [navigate])

  return <main className="chamber-dashboard-page"><header className="patient-header"><div className="container patient-header__inner"><Link to="/" aria-label="SerialKoi home"><Mark /></Link><div className="chamber-dashboard-header-label">Your chamber</div><div className="patient-header__actions"><div className="patient-profile"><span>FR</span><small>Farhana's chamber</small></div><Link className="patient-logout" to="/chambers" onClick={() => window.localStorage.removeItem('serialkoi-chamber-session')}>Log out</Link></div></div></header><div className="container chamber-dashboard-content"><div className="chamber-dashboard-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> Chamber dashboard</div><h1>Good morning, Farhana <span>✦</span></h1><p>Manage your queue and keep today's visits moving smoothly.</p></div></div><section className="chamber-dashboard-interface"><ChamberWorkspace /></section></div></main>
}

function PatientHeader({ active }: { active: 'overview' | 'bookings' | 'doctors' }) {
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [hasUnreadNotifications, setHasUnreadNotifications] = useState(true)
  const notifications = [
    { id: 1, title: 'Your serial is confirmed', body: 'Dr. Farhana Rahman · Today, 10:30 AM', time: 'Just now', icon: 'check' as IconName },
    { id: 2, title: 'Queue update', body: 'There are 3 patients ahead of you.', time: '10 min ago', icon: 'chart' as IconName },
    { id: 3, title: 'SMS reminder ready', body: 'We will remind you before your turn.', time: 'Today', icon: 'message' as IconName },
  ]

  return <header className="patient-header"><div className="container patient-header__inner"><Link to="/" aria-label="SerialKoi home"><Mark /></Link><nav><Link className={active === 'overview' ? 'is-active' : ''} to="/patient">Overview</Link><Link className={active === 'bookings' ? 'is-active' : ''} to="/patient/bookings">My bookings</Link><Link className={active === 'doctors' ? 'is-active' : ''} to="/patient/doctors">Find a doctor</Link></nav><div className="patient-header__actions"><div className="patient-notifications"><button className="notification-button" onClick={() => setNotificationsOpen((open) => !open)} aria-expanded={notificationsOpen} aria-haspopup="dialog" aria-label="Notifications"><Icon name="bell" size={19} />{hasUnreadNotifications && <i />}</button>{notificationsOpen && <div className="patient-notification-panel" role="dialog" aria-label="Notifications"><div className="patient-notification-panel__heading"><div><strong>Notifications</strong><small>Stay on top of your visit</small></div><button onClick={() => setNotificationsOpen(false)} aria-label="Close notifications" type="button"><Icon name="close" size={15} /></button></div><div className="patient-notification-list">{notifications.map((notification) => <article key={notification.id}><span><Icon name={notification.icon} size={15} /></span><div><strong>{notification.title}</strong><p>{notification.body}</p><small>{notification.time}</small></div></article>)}</div><button className="patient-notification-read" onClick={() => setHasUnreadNotifications(false)} type="button">Mark all as read</button></div>}</div><div className="patient-profile"><span>AR</span><small>Ayesha Rahman</small></div><Link className="patient-logout" to="/">Log out</Link></div></div></header>
}

function CancelBookingButton({ onCancel }: { onCancel: () => void }) {
  const [confirming, setConfirming] = useState(false)

  if (confirming) {
    return <span className="cancel-booking-confirm"><span>Cancel this visit?</span><button className="cancel-booking-confirm__yes" onClick={onCancel} type="button">Yes, cancel</button><button className="cancel-booking-confirm__no" onClick={() => setConfirming(false)} type="button">Keep booking</button></span>
  }

  return <button className="patient-text-button patient-text-button--danger" onClick={() => setConfirming(true)} type="button">Cancel booking</button>
}

function PatientDashboard() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [bookingCancelled, setBookingCancelled] = useState(isPatientBookingCancelled)
  const filteredDoctors = bookingDoctors.filter((doctor) => {
    const matchesCategory = category === 'all' || doctor.category === category
    const searchText = `${doctor.name} ${doctor.specialty} ${doctor.categoryLabel}`.toLowerCase()
    return matchesCategory && searchText.includes(search.toLowerCase())
  })
  const cancelBooking = () => {
    cancelPatientBooking()
    setBookingCancelled(true)
  }

  return <main className="patient-dashboard"><PatientHeader active="overview" /><div className="container patient-content" id="overview"><div className="patient-welcome"><div><div className="eyebrow"><span className="eyebrow-dot" /> Patient dashboard</div><h1>Good morning, Ayesha <span>✦</span></h1><p>Keep your next visit simple. Everything you need is here.</p></div><Link className="button button--primary" to="/book">Book a serial <Icon name="arrow" size={17} /></Link></div><section className="patient-hero-card"><div className="patient-hero-card__copy">{bookingCancelled ? <><span className="history-status history-status--cancelled">Cancelled</span><h2>Your booking is <strong>cancelled</strong></h2><p>Your visit with Dr. Farhana Rahman has been cancelled.</p></> : <><span className="live-pill"><i /> Upcoming visit</span><h2>Your serial is <strong>#12</strong></h2><p>Dr. Farhana Rahman · Medicine Specialist</p></>}<div className="patient-visit-meta"><span><Icon name="calendar" size={15} /> Today, Jun 18</span><span><Icon name="clock" size={15} /> 10:30 AM</span><span><Icon name="pin" size={15} /> Dhanmondi</span></div><div className="patient-hero-actions">{bookingCancelled ? <Link className="patient-light-button" to="/book">Book a new serial <Icon name="arrow" size={15} /></Link> : <><Link className="patient-light-button" to="/patient/queue">View live queue <Icon name="arrow" size={15} /></Link><CancelBookingButton onCancel={cancelBooking} /></>}</div></div><div className={`patient-queue-meter ${bookingCancelled ? 'patient-queue-meter--cancelled' : ''}`}><div className="queue-meter__ring"><strong>{bookingCancelled ? '—' : '#08'}</strong><small>{bookingCancelled ? 'not active' : 'now serving'}</small></div><div><strong>{bookingCancelled ? 'No active booking' : '3 patients ahead'}</strong><span>{bookingCancelled ? 'Book again whenever you are ready' : 'Estimated wait ~10 minutes'}</span>{!bookingCancelled && <div className="patient-progress"><i /></div>}</div></div></section><section className="patient-quick-actions"><Link to="/book"><span><Icon name="calendar" size={21} /></span><strong>Book a serial</strong><small>Find a doctor and date</small></Link><Link to="/patient/doctors"><span><Icon name="search" size={21} /></span><strong>Find a doctor</strong><small>Search by specialty</small></Link><Link to="/patient/bookings"><span><Icon name="clock" size={21} /></span><strong>My bookings</strong><small>See your visit history</small></Link><a href="#support"><span><Icon name="message" size={21} /></span><strong>Get help</strong><small>We are here for you</small></a></section><div className="patient-columns"><section className="patient-panel" id="doctors"><div className="patient-panel__heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> Explore care</div><h2>Find another doctor</h2></div><Link to="/patient/doctors">View all <Icon name="arrow" size={15} /></Link></div><div className="doctor-search"><Icon name="search" size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search doctors or specialties" /></div><div className="patient-filter-tabs"><button className={category === 'all' ? 'is-active' : ''} onClick={() => setCategory('all')}>All</button><button className={category === 'medicine' ? 'is-active' : ''} onClick={() => setCategory('medicine')}>Medicine</button><button className={category === 'specialist' ? 'is-active' : ''} onClick={() => setCategory('specialist')}>Specialists</button></div><div className="patient-doctor-list">{filteredDoctors.slice(0, 4).map((doctor) => <article key={doctor.id}><span className={`doctor-avatar doctor-avatar--${doctor.color}`}>{doctor.initials}</span><div><strong>{doctor.name}</strong><small>{doctor.specialty} · {doctor.categoryLabel}</small><span><Icon name="pin" size={11} /> {doctor.location}</span></div><Link to="/book" aria-label={`Book with ${doctor.name}`}><Icon name="arrow" size={16} /></Link></article>)}</div>{filteredDoctors.length === 0 && <div className="patient-empty">No doctors match that search yet.</div>}</section><section className="patient-panel" id="bookings"><div className="patient-panel__heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> Your activity</div><h2>Recent bookings</h2></div><Link to="/patient/bookings">See history <Icon name="arrow" size={15} /></Link></div><div className="booking-history">{bookingCancelled ? <article className="booking-history__cancelled"><span className="history-icon history-icon--cancelled"><Icon name="close" size={17} /></span><div><strong>Dr. Farhana Rahman</strong><small>Medicine · Today, 10:30 AM</small></div><b className="history-status history-status--cancelled">Cancelled</b></article> : <article><span className="history-icon"><Icon name="calendar" size={17} /></span><div><strong>Dr. Farhana Rahman</strong><small>Medicine · Today, 10:30 AM</small></div><b className="history-status history-status--upcoming">Upcoming</b></article>}<article><span className="history-icon history-icon--purple"><Icon name="check" size={17} /></span><div><strong>Dr. Sadia Ahmed</strong><small>Child Specialist · May 24, 2025</small></div><b className="history-status">Completed</b></article><article><span className="history-icon history-icon--blue"><Icon name="check" size={17} /></span><div><strong>Dr. Nabila Karim</strong><small>Dermatology · Apr 12, 2025</small></div><b className="history-status">Completed</b></article></div><div className="patient-help-card" id="support"><span><Icon name="message" size={18} /></span><div><strong>Need to change a booking?</strong><small>Our support team is ready to help.</small></div><a href="mailto:help@serialkoi.com"><Icon name="arrow" size={15} /></a></div></section></div></div><nav className="patient-mobile-nav"><Link className="is-active" to="/patient"><Icon name="chart" size={19} /><small>Overview</small></Link><Link to="/patient/bookings"><Icon name="calendar" size={19} /><small>Bookings</small></Link><Link to="/book"><Icon name="spark" size={19} /><small>Book</small></Link><Link to="/patient/doctors"><Icon name="search" size={19} /><small>Doctors</small></Link><Link to="/"><Icon name="users" size={19} /><small>Profile</small></Link></nav></main>
}

function PatientBookingsPage() {
  const [bookingCancelled, setBookingCancelled] = useState(isPatientBookingCancelled)
  const cancelBooking = () => {
    cancelPatientBooking()
    setBookingCancelled(true)
  }

  return <main className="patient-dashboard"><PatientHeader active="bookings" /><div className="container patient-subpage"><div className="patient-subpage__heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> Your visits</div><h1>My <span>bookings.</span></h1><p>Keep track of upcoming visits and your completed consultations.</p></div><Link className="button button--primary" to="/book">Book a serial <Icon name="arrow" size={17} /></Link></div><section className="patient-bookings-list"><div className="patient-list-heading"><h2>Upcoming</h2><span>{bookingCancelled ? '0 active visits' : '1 visit'}</span></div>{bookingCancelled ? <article className="patient-booking-card patient-booking-card--cancelled"><div className="booking-date-badge booking-date-badge--muted"><small>JUN</small><strong>18</strong><span>WED</span></div><div className="patient-booking-card__main"><span className="history-status history-status--cancelled">Cancelled</span><h3>Dr. Farhana Rahman</h3><p>Medicine Specialist · Dhanmondi Medical Centre</p><div><span><Icon name="clock" size={14} /> 10:30 AM</span><span><Icon name="close" size={14} /> Booking cancelled</span></div></div><Link className="patient-booking-card__arrow" to="/book" aria-label="Book a new serial"><Icon name="arrow" size={17} /></Link></article> : <article className="patient-booking-card patient-booking-card--upcoming"><div className="booking-date-badge"><small>JUN</small><strong>18</strong><span>WED</span></div><div className="patient-booking-card__main"><span className="history-status history-status--upcoming">Upcoming</span><h3>Dr. Farhana Rahman</h3><p>Medicine Specialist · Dhanmondi Medical Centre</p><div><span><Icon name="clock" size={14} /> 10:30 AM</span><span><Icon name="pin" size={14} /> Dhanmondi</span><span><Icon name="users" size={14} /> Serial #12</span></div></div><div className="patient-booking-card__actions"><Link className="patient-light-button" to="/patient/queue">View queue <Icon name="arrow" size={15} /></Link><CancelBookingButton onCancel={cancelBooking} /></div></article>}<div className="patient-list-heading patient-list-heading--history"><h2>Past visits</h2><span>2 visits</span></div><article className="patient-booking-card"><div className="booking-date-badge booking-date-badge--muted"><small>MAY</small><strong>24</strong><span>SAT</span></div><div className="patient-booking-card__main"><span className="history-status">Completed</span><h3>Dr. Sadia Ahmed</h3><p>Child Specialist · Uttara Care Hospital</p><div><span><Icon name="clock" size={14} /> 11:00 AM</span><span><Icon name="check" size={14} /> Consultation completed</span></div></div><Link className="patient-booking-card__arrow" to="/book"><Icon name="arrow" size={17} /></Link></article><article className="patient-booking-card"><div className="booking-date-badge booking-date-badge--muted"><small>APR</small><strong>12</strong><span>SAT</span></div><div className="patient-booking-card__main"><span className="history-status">Completed</span><h3>Dr. Nabila Karim</h3><p>Dermatology · Gulshan Skin Clinic</p><div><span><Icon name="clock" size={14} /> 02:30 PM</span><span><Icon name="check" size={14} /> Consultation completed</span></div></div><Link className="patient-booking-card__arrow" to="/book"><Icon name="arrow" size={17} /></Link></article></section></div><PatientMobileNav active="bookings" /></main>
}

function PatientDoctorsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const filteredDoctors = bookingDoctors.filter((doctor) => {
    const matchesCategory = category === 'all' || doctor.category === category
    const searchText = `${doctor.name} ${doctor.specialty} ${doctor.categoryLabel}`.toLowerCase()
    return matchesCategory && searchText.includes(search.toLowerCase())
  })
  return <main className="patient-dashboard"><PatientHeader active="doctors" /><div className="container patient-subpage"><div className="patient-subpage__heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> Explore care</div><h1>Find your <span>doctor.</span></h1><p>Search by name, medical field, or specialty to find the right chamber.</p></div><Link className="button button--ghost" to="/patient">Back to overview</Link></div><section className="patient-doctors-page"><div className="doctor-search"><Icon name="search" size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search doctors, skin, heart, bone..." /></div><div className="patient-filter-tabs"><button className={category === 'all' ? 'is-active' : ''} onClick={() => setCategory('all')}>All doctors</button><button className={category === 'medicine' ? 'is-active' : ''} onClick={() => setCategory('medicine')}>Medicine</button><button className={category === 'specialist' ? 'is-active' : ''} onClick={() => setCategory('specialist')}>Specialists</button></div><div className="patient-doctors-grid">{filteredDoctors.map((doctor) => <article className="patient-doctor-large" key={doctor.id}><div className="patient-doctor-large__top"><span className={`doctor-avatar doctor-avatar--${doctor.color}`}>{doctor.initials}</span><span className="doctor-available"><i /> Available this week</span></div><h3>{doctor.name}</h3><strong>{doctor.specialty}</strong><small>{doctor.categoryLabel} · {doctor.location}</small><div className="patient-doctor-large__bottom"><span><Icon name="clock" size={13} /> {Object.values(doctor.availability).flat().length} time slots</span><Link to="/book">Book serial <Icon name="arrow" size={14} /></Link></div></article>)}</div>{filteredDoctors.length === 0 && <div className="patient-empty">No doctors match that search yet.</div>}</section></div><PatientMobileNav active="doctors" /></main>
}

function PatientQueuePage() {
  const [queuePatients, setQueuePatients] = useState<ChamberPatient[]>(initialChamberPatients)

  useEffect(() => {
    const saved = window.localStorage.getItem('serialkoi-demo-queue')
    if (!saved) return
    try { setQueuePatients(JSON.parse(saved) as ChamberPatient[]) } catch { setQueuePatients(initialChamberPatients) }
  }, [])

  const servingPatient = queuePatients.find((patient) => patient.status === 'serving') ?? initialChamberPatients[0]
  const queueAhead = queuePatients.filter((patient) => patient.status === 'waiting' && patient.serial > servingPatient.serial)
  const estimatedWait = Math.max(5, queueAhead.length * 5)

  return <main className="patient-dashboard"><PatientHeader active="overview" /><div className="container patient-subpage patient-queue-page"><Link className="patient-back-link" to="/patient"><Icon name="arrow" size={15} /> Back to overview</Link><div className="queue-page-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> Live queue</div><h1>Dr. Farhana <span>Rahman.</span></h1><p>Medicine Specialist · Dhanmondi Medical Centre</p></div><span className="live-pill"><i /> Queue is live</span></div><section className="queue-page-card"><div className="queue-page-number"><small>YOUR SERIAL</small><strong>#12</strong><span>Today, Jun 18 · 10:30 AM</span></div><div className="queue-page-status"><div className="queue-meter__ring"><strong>#{String(servingPatient.serial).padStart(2, '0')}</strong><small>now serving</small></div><div><h2>{queueAhead.length} patients ahead</h2><p>Estimated wait is approximately <strong>{estimatedWait} minutes</strong>.</p><div className="patient-progress"><i /></div><small>Queue is moving normally</small></div></div></section><div className="queue-page-grid"><section className="patient-panel"><div className="patient-panel__heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> Queue ahead</div><h2>Patients before you</h2></div><span className="booking-count">Live updates</span></div><div className="queue-patients">{queueAhead.map((patient) => <span key={patient.id}><b>#{String(patient.serial).padStart(2, '0')}</b><i className={patient.color.replace('table-avatar', 'queue-avatar')}>{patient.initials}</i><strong>{patient.name}</strong><small>Waiting · {patient.source}</small></span>)}<span className="is-you"><b>#12</b><i>AR</i><strong>You</strong><small>Up next</small></span></div></section><section className="patient-panel queue-reminder"><span><Icon name="message" size={20} /></span><h2>We'll remind you</h2><p>You will receive a demo SMS when your turn is getting close, plus any delay notices.</p><Link to="/patient/bookings">Manage this booking <Icon name="arrow" size={15} /></Link></section></div></div><PatientMobileNav active="overview" /></main>
}

function PatientMobileNav({ active }: { active: 'overview' | 'bookings' | 'doctors' }) {
  return <nav className="patient-mobile-nav"><Link className={active === 'overview' ? 'is-active' : ''} to="/patient"><Icon name="chart" size={19} /><small>Overview</small></Link><Link className={active === 'bookings' ? 'is-active' : ''} to="/patient/bookings"><Icon name="calendar" size={19} /><small>Bookings</small></Link><Link to="/book"><Icon name="spark" size={19} /><small>Book</small></Link><Link className={active === 'doctors' ? 'is-active' : ''} to="/patient/doctors"><Icon name="search" size={19} /><small>Doctors</small></Link><Link to="/"><Icon name="users" size={19} /><small>Profile</small></Link></nav>
}

function HomePage() { return <div className="landing-page"><Header /><main><Hero /><BenefitsBar /><HowItWorks /><Chambers /><Features /><BenefitsStrip /><FinalCta /></main><Footer /></div> }
function AreaPlaceholder({ title }: { title: string }) { return <main className="shell"><p className="eyebrow">SerialKoi</p><h1>{title}</h1><p className="intro">This area is scaffolded and ready for implementation.</p><Link to="/">Back to home</Link></main> }
export function App() { return <Routes><Route path="/" element={<HomePage />} /><Route path="/book" element={<BookingPage />} /><Route path="/payment" element={<PaymentPage />} /><Route path="/chambers" element={<ChambersPage />} /><Route path="/chamber/login" element={<ChamberLoginPage />} /><Route path="/chamber" element={<ChamberDashboardPage />} /><Route path="/login" element={<AuthPage />} /><Route path="/signup" element={<AuthPage initialMode="signup" />} /><Route path="/patient" element={<PatientDashboard />} /><Route path="/patient/bookings" element={<PatientBookingsPage />} /><Route path="/patient/doctors" element={<PatientDoctorsPage />} /><Route path="/patient/queue" element={<PatientQueuePage />} /><Route path="/assistant" element={<AreaPlaceholder title="Assistant console" />} /><Route path="/owner" element={<AreaPlaceholder title="Owner panel" />} /><Route path="*" element={<AreaPlaceholder title="Page not found" />} /></Routes> }
