import { useRef, useState } from 'react';
import {
  CAPTAINS,
  LOOKS,
  PAYMENTS,
  PLACES,
  firstName,
  formatPhone,
  pkr,
  place,
  whenLabel,
} from './data';
import {
  CityMap,
  Icon,
  IconButton,
  Initials,
  LogoMark,
  Plate,
  Portrait,
  Screen,
  Stars,
} from './components';
import { useHum } from './store';

export function Auth() {
  const { screen } = useHum();
  if (screen === 'login') return <Login />;
  if (screen === 'otp') return <Otp />;
  if (screen === 'role') return <Role />;
  return <Welcome />;
}

export function Main() {
  const { state, screen, map, goTab } = useHum();
  const showNav = state.flow.length === 0;
  return (
    <div className="shell">
      <CityMap from={map.from} to={map.to} status={map.status} car={map.car} fromLabel={map.fromLabel} />
      <section className="sheet" aria-label="HumSafar">
        <div className="sheet-scroll">{renderScreen(screen)}</div>
        {showNav && <Nav tab={state.tab} onTab={goTab} />}
      </section>
      {state.toast && <div className={showNav ? 'toast above-nav' : 'toast'} role="status">{state.toast}</div>}
      {state.sheet && <Overlay />}
    </div>
  );
}

function renderScreen(screen) {
  switch (screen) {
    case 'plan':
      return <Plan />;
    case 'matches':
      return <Matches />;
    case 'detail':
      return <Detail />;
    case 'confirming':
      return <Confirming />;
    case 'trip':
      return <Trip />;
    case 'rate':
      return <Rate />;
    case 'trips':
      return <Trips />;
    case 'rider':
      return <Rider />;
    case 'request':
      return <Request />;
    case 'drive-trip':
      return <DriveTrip />;
    case 'drive-done':
      return <DriveDone />;
    case 'profile':
      return <Profile />;
    default:
      return <Home />;
  }
}

function Welcome() {
  const { update } = useHum();
  const sample = CAPTAINS[0];
  return (
    <div className="auth">
      <div className="blob blob-a" />
      <div className="blob blob-b" />
      <div className="auth-card center">
        <LogoMark size={72} />
        <p className="urdu">ہم سفر</p>
        <h1>Travel with women you can trust.</h1>
        <p className="lede">See who you will ride with, and the fare, before you book. Lahore, women only.</p>
        <article className="sample-card">
          <Portrait look={LOOKS[sample.look]} size={58} />
          <div>
            <strong>{sample.name}</strong>
            <p>Pearl City · {sample.plate}</p>
            <p>★ {sample.rating} · {sample.eta} min away</p>
          </div>
          <div className="sample-fare">
            <b>{pkr(680)}</b>
            <span>Sample fare</span>
          </div>
        </article>
        <button type="button" className="btn" onClick={() => update({ stage: 'login' })}>Get started</button>
        <p className="fine">Verified women · Fare shown first · Share your live trip</p>
      </div>
    </div>
  );
}

function Login() {
  const { state, update, continueLogin, back } = useHum();
  return (
    <div className="auth">
      <div className="auth-card">
        <IconButton name="back" label="Back" onClick={back} />
        <p className="eyebrow">Assalamualaikum</p>
        <h1>Let’s get you moving.</h1>
        <p className="lede">Use your name and mobile. Any 4-digit code works in this preview.</p>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            continueLogin();
          }}
        >
          <label className="field-label" htmlFor="name">Your name</label>
          <input
            id="name"
            className="field"
            placeholder="Areeba Siddiqui"
            autoComplete="name"
            maxLength={40}
            value={state.draft.name}
            onChange={(event) => update({ draft: { ...state.draft, name: event.target.value } })}
          />
          <label className="field-label" htmlFor="phone">Mobile number</label>
          <div className="phone-field">
            <span>+92</span>
            <input
              id="phone"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="300 1234567"
              value={formatPhone(state.draft.phone)}
              onChange={(event) => update({ draft: { ...state.draft, phone: cleanPhone(event.target.value) } })}
            />
          </div>
          <button className="btn" type="submit">Continue</button>
        </form>
        <button
          type="button"
          className="btn ghost"
          onClick={() => update({
            draft: { name: 'Areeba Siddiqui', phone: '3001234567', otp: '2468' },
            user: { name: 'Areeba Siddiqui', phone: '3001234567' },
            stage: 'role',
          })}
        >
          Try the demo as Areeba
        </button>
      </div>
    </div>
  );
}

function Otp() {
  const { state, update, verifyOtp, back, notify } = useHum();
  const inputRef = useRef(null);
  const otp = state.draft.otp;
  return (
    <div className="auth">
      <div className="auth-card">
        <IconButton name="back" label="Back" onClick={back} />
        <p className="eyebrow">Check your phone</p>
        <h1>Enter the code.</h1>
        <p className="lede">We sent a preview code to +92 {formatPhone(state.draft.phone)}. Use any 4 digits, or 2468.</p>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            verifyOtp();
          }}
        >
          <div className="otp" onClick={() => inputRef.current?.focus()}>
            {[0, 1, 2, 3].map((index) => (
              <span key={index} className={otp[index] ? 'filled' : ''}>{otp[index] || ''}</span>
            ))}
            <input
              ref={inputRef}
              value={otp}
              autoFocus
              inputMode="numeric"
              autoComplete="one-time-code"
              aria-label="4-digit code"
              onChange={(event) => update({ draft: { ...state.draft, otp: event.target.value.replace(/\D/g, '').slice(0, 4) } })}
            />
          </div>
          <button className="btn" type="submit">Verify</button>
        </form>
        <button type="button" className="btn ghost" onClick={() => { update({ draft: { ...state.draft, otp: '2468' } }); notify('Code filled'); }}>
          Use 2468
        </button>
      </div>
    </div>
  );
}

function Role() {
  const { chooseRole, first } = useHum();
  return (
    <div className="auth">
      <div className="blob blob-a" />
      <div className="auth-card">
        <p className="eyebrow">Welcome, {first}</p>
        <h1>How are you traveling?</h1>
        <p className="lede">You can be a customer, a rider, or both. Switch any time.</p>
        <button type="button" className="role-card" onClick={() => chooseRole('home')}>
          <span className="bubble"><Icon name="pin" /></span>
          <span>
            <strong>Customer</strong>
            <em>I need a ride. I’ll say where I’m going, then see the women who can take me and the fare.</em>
          </span>
        </button>
        <button type="button" className="role-card" onClick={() => chooseRole('rider')}>
          <span className="bubble peach"><Icon name="wheel" /></span>
          <span>
            <strong>Rider</strong>
            <em>I’m driving. I’ll say where I’m headed, then see who I can take and what I’ll earn.</em>
          </span>
        </button>
      </div>
    </div>
  );
}

function Home() {
  const { state, first, openPlan, quickPlace } = useHum();
  const recents = recentPlaces(state.history);
  return (
    <div className="screen">
      <div className="screen-body">
        <header className="home-head">
          <div>
            <p className="eyebrow">Assalamualaikum</p>
            <h1>Where to, {first}?</h1>
          </div>
          <Initials name={state.user.name} size={48} />
        </header>
        <button type="button" className="where" onClick={openPlan}>
          <span className="dot rose" />
          <span>Where do you need to go?</span>
          <Icon name="search" />
        </button>
        <ResumeTrip />
        <div className="section-label"><span>Places you know</span></div>
        <div className="recent">
          {recents.map((item) => (
            <button type="button" key={item.id} className="recent-card" onClick={() => quickPlace(item.id)}>
              <span className="recent-icon"><Icon name="pin" size={16} /></span>
              <strong>{item.name}</strong>
              <small>{item.detail}</small>
            </button>
          ))}
        </div>
        <div className="callout">
          <strong>Women only, fare first.</strong>
          <p>Every captain is ID-checked. You see her name, car, and the amount before you confirm.</p>
        </div>
        <div className="safety-grid">
          <div><Icon name="shield" /><strong>Verified</strong><span>CNIC-checked women</span></div>
          <div><Icon name="share" /><strong>Share trip</strong><span>Send it to Ammi</span></div>
          <div><Icon name="sos" /><strong>SOS</strong><span>One tap if you need help</span></div>
        </div>
        <div className="section-label"><span>Women online near you</span><span className="muted">{CAPTAINS.length}</span></div>
        <div className="scroller">
          {CAPTAINS.map((item) => (
            <button type="button" key={item.id} className="mini-cap" onClick={openPlan}>
              <Portrait look={LOOKS[item.look]} size={52} />
              <strong>{firstName(item.name)}</strong>
              <small>{item.eta} min · {item.car}</small>
            </button>
          ))}
        </div>
        </div>
    </div>
  );
}

function ResumeTrip() {
  const { state, update, captain } = useHum();
  if (!state.trip || !captain) return null;
  const from = place(state.trip.pickupId);
  const to = place(state.trip.dropoffId);
  const rating = state.trip.phase === 'rating';
  return (
    <button
      type="button"
      className="resume"
      onClick={() => update({ flow: [rating ? 'rate' : 'trip'], tab: 'home' })}
    >
      <Portrait look={LOOKS[captain.look]} size={48} />
      <span>
        <strong>{rating ? `Rate ${firstName(captain.name)}` : `${firstName(captain.name)} ${state.trip.phase === 'ontrip' ? 'is on the trip' : 'is on her way'}`}</strong>
        <small>{from.name} → {to.name}</small>
      </span>
      <b className="money">{pkr(state.trip.amount)}</b>
    </button>
  );
}

function Plan() {
  const { state, update, pickup, dropoff, back, seeRides, destinations } = useHum();
  const pool = state.picking === 'pickup' ? PLACES : destinations;
  const q = state.query.trim().toLowerCase();
  const results = pool.filter((item) => {
    if (state.picking === 'drop' && item.id === state.pickupId) return false;
    if (!q) return true;
    return `${item.name} ${item.detail}`.toLowerCase().includes(q);
  });

  function choose(item) {
    if (state.picking === 'pickup') {
      update({ pickupId: item.id, picking: 'drop', query: '', dropoffId: state.dropoffId === item.id ? null : state.dropoffId });
      return;
    }
    update({ dropoffId: item.id, query: '' });
  }

  return (
    <Screen
      eyebrow="Customer"
      title="Your trip"
      onBack={back}
      footer={<button type="button" className="btn" disabled={!dropoff} onClick={seeRides}>See possible rides</button>}
    >
      <div className="route-card card">
        <button type="button" className="route-hit" onClick={() => update({ picking: 'pickup', query: '' })}>
          <i className="dot rose" />
          <span>
            <small>Pickup</small>
            <b>{pickup.id === 'here' ? 'Current location' : pickup.name}</b>
            <em>{pickup.detail}</em>
          </span>
        </button>
        <button type="button" className="route-hit" onClick={() => update({ picking: 'drop', query: '' })}>
          <i className="dot plum" />
          <span>
            <small>Drop-off</small>
            <b>{dropoff ? dropoff.name : 'Where do you need to go?'}</b>
            <em>{dropoff ? dropoff.detail : 'Search a place in Lahore'}</em>
          </span>
        </button>
      </div>
      <label className="field search-field">
        <Icon name="search" size={18} />
        <input
          placeholder={state.picking === 'pickup' ? 'Change pickup' : 'Search drop-off'}
          value={state.query}
          onChange={(event) => update({ query: event.target.value })}
        />
      </label>
      <div className="chips">
        {['Mall', 'Airport', 'University', 'DHA'].map((chip) => (
          <button type="button" key={chip} className="chip" onClick={() => update({ query: chip, picking: 'drop' })}>{chip}</button>
        ))}
      </div>
      <div className="place-list">
        {results.length === 0 && <p className="muted">No places match that.</p>}
        {results.map((item) => (
          <button type="button" key={item.id} className={dropoff?.id === item.id || (state.picking === 'pickup' && pickup.id === item.id) ? 'place on' : 'place'} onClick={() => choose(item)}>
            <span className="recent-icon"><Icon name="pin" size={16} /></span>
            <span>
              <strong>{item.name}</strong>
              <small>{item.detail}</small>
            </span>
          </button>
        ))}
      </div>
    </Screen>
  );
}

function Matches() {
  const { state, rides, pickup, dropoff, back, openCaptain, update } = useHum();
  const searchingNow = state.searching;
  return (
    <Screen
      eyebrow={dropoff ? `${pickup.id === 'here' ? 'Gulberg' : pickup.name} → ${dropoff.name}` : 'Rides'}
      title="Possible rides"
      onBack={back}
    >
      <p className="muted tight">Women who can take this trip. The fare is final before you confirm.</p>
      <div className="chips">
        {[
          ['soonest', 'Soonest'],
          ['rated', 'Top rated'],
          ['fare', 'Lowest fare'],
        ].map(([id, label]) => (
          <button type="button" key={id} className={state.sort === id ? 'chip on' : 'chip'} onClick={() => update({ sort: id })}>{label}</button>
        ))}
      </div>
      {searchingNow ? (
        <div className="shimmer-list" aria-label="Finding women near you">
          <p className="muted">Finding women near you…</p>
          <div className="shimmer-card" />
          <div className="shimmer-card" />
          <div className="shimmer-card" />
        </div>
      ) : (
        <div className="stack">
          {rides.map((item) => (
            <button type="button" key={item.id} className="ride-card" onClick={() => openCaptain(item.id)}>
              <Portrait look={LOOKS[item.look]} size={62} />
              <span className="ride-copy">
                <strong>{item.name}</strong>
                <em>★ {item.rating} · {item.tier} · {item.trips.toLocaleString('en-PK')} trips</em>
                <em>{item.color} {item.car}</em>
                <span className="tag-row">
                  <i className="badge">Verified</i>
                  {item.tags.slice(0, 1).map((tag) => <i key={tag} className="badge soft">{tag}</i>)}
                </span>
              </span>
              <span className="ride-end">
                <b className="money">{pkr(item.amount)}</b>
                <small>{item.eta} min away</small>
                <small>{item.minutes} min trip</small>
              </span>
            </button>
          ))}
        </div>
      )}
    </Screen>
  );
}

function Detail() {
  const { selectedRide, pickup, dropoff, state, update, back, confirmRide, breakdown } = useHum();
  if (!selectedRide || !dropoff) return null;
  const parts = breakdown(selectedRide.amount);
  return (
    <Screen
      eyebrow="You’ll travel with"
      title={selectedRide.name}
      onBack={back}
      footer={(
        <button type="button" className="btn" onClick={confirmRide}>
          Travel with {firstName(selectedRide.name)} · {pkr(selectedRide.amount)}
        </button>
      )}
    >
      <div className="who">
        <Portrait look={LOOKS[selectedRide.look]} size={92} />
        <div>
          <p className="stars-line"><Icon name="star" size={16} /> {selectedRide.rating} · {selectedRide.trips.toLocaleString('en-PK')} trips</p>
          <p className="muted tight">{selectedRide.languages}</p>
          <p className="muted tight">{selectedRide.bio}</p>
        </div>
      </div>
      <div className="tag-row">
        <span className="badge">Verified woman</span>
        <span className={`tier ${selectedRide.tier}`}>{selectedRide.tier}</span>
        {selectedRide.tags.map((tag) => <span key={tag} className="badge soft">{tag}</span>)}
      </div>
      <div className="card vehicle">
        <span className="bubble"><Icon name="car" /></span>
        <div>
          <strong>{selectedRide.color} {selectedRide.car}</strong>
          <Plate text={selectedRide.plate} />
        </div>
        <span className="eta-pill">{selectedRide.eta} min</span>
      </div>
      <div className="route-card card">
        <div className="route-hit static">
          <i className="dot rose" />
          <span><small>Pickup</small><b>{pickup.id === 'here' ? 'Current location' : pickup.name}</b><em>{pickup.detail}</em></span>
        </div>
        <div className="route-hit static">
          <i className="dot plum" />
          <span><small>Drop-off</small><b>{dropoff.name}</b><em>{dropoff.detail}</em></span>
        </div>
      </div>
      <div className="card">
        <div className="fare-hero">
          <p className="eyebrow">Amount</p>
          <strong className="amount">{pkr(selectedRide.amount)}</strong>
          <span className="muted">{selectedRide.km} km · about {selectedRide.minutes} min · private ride</span>
        </div>
        <hr className="divider" />
        <FareLine label="Base fare" value={parts.base} />
        <FareLine label="Distance" value={parts.distance} />
        <FareLine label="Booking" value={parts.booking} />
        <FareLine label="Total" value={parts.total} strong />
      </div>
      <div className="section-label"><span>Pay with</span></div>
      <div className="stack">
        {PAYMENTS.map((item) => (
          <button type="button" key={item.id} className={state.payment === item.id ? 'choice on' : 'choice'} onClick={() => update({ payment: item.id })}>
            <span className="bubble"><Icon name={item.icon} /></span>
            <span><strong>{item.name}</strong><small>{item.detail}</small></span>
            {state.payment === item.id && <Icon name="check" />}
          </button>
        ))}
      </div>
      <div className="callout">
        <strong>A PIN starts the ride.</strong>
        <p>She will ask for a 4-digit code before the car moves, so you know you are with {firstName(selectedRide.name)}.</p>
      </div>
    </Screen>
  );
}

function Confirming() {
  const { captain } = useHum();
  if (!captain) return null;
  return (
    <div className="screen confirm-screen">
      <Portrait look={LOOKS[captain.look]} size={120} />
      <h1>Holding your seat with {firstName(captain.name)}…</h1>
      <p className="muted">Confirming the fare and her car.</p>
    </div>
  );
}

function Trip() {
  const { state, captain, advanceTrip, cancelTrip, update, notify } = useHum();
  if (!state.trip || !captain) return null;
  const from = place(state.trip.pickupId);
  const to = place(state.trip.dropoffId);
  const moving = state.trip.phase === 'ontrip';
  return (
    <Screen
      eyebrow={moving ? 'On trip' : 'Captain on the way'}
      title={moving ? `Heading to ${to.name}` : `${firstName(captain.name)} is ${captain.eta} min away`}
      onBack={() => update({ flow: [] })}
      footer={(
        <div className="stack">
          <button type="button" className="btn" onClick={advanceTrip}>{moving ? 'End trip' : 'I’m in the car'}</button>
          {!moving && <button type="button" className="btn ghost" onClick={cancelTrip}>Cancel ride</button>}
        </div>
      )}
    >
      <div className="card captain-row">
        <Portrait look={LOOKS[captain.look]} size={64} />
        <div>
          <strong>{captain.name}</strong>
          <p className="muted tight">★ {captain.rating} · {captain.color} {captain.car}</p>
          <Plate text={captain.plate} />
        </div>
        <b className="money">{pkr(state.trip.amount)}</b>
      </div>
      {!moving && (
        <div className="card">
          <p className="eyebrow">Ride PIN</p>
          <p className="muted tight">Show this to {firstName(captain.name)} before you sit. The car should not move until it matches.</p>
          <div className="pin-row" aria-label={`PIN ${state.trip.pin}`}>
            {state.trip.pin.split('').map((digit, index) => <span key={index}>{digit}</span>)}
          </div>
        </div>
      )}
      <div className="route-card card">
        <div className="route-hit static"><i className="dot rose" /><span><small>Pickup</small><b>{from.name}</b><em>{from.detail}</em></span></div>
        <div className="route-hit static"><i className="dot plum" /><span><small>Drop-off</small><b>{to.name}</b><em>{to.detail}</em></span></div>
      </div>
      <div className="trip-actions">
        <button type="button" onClick={() => update({ sheet: 'chat' })}><Icon name="chat" />Chat</button>
        <button type="button" onClick={() => notify('Trip link ready to send to Ammi')}><Icon name="share" />Share</button>
        <button type="button" className="sos" onClick={() => update({ sheet: 'sos' })}><Icon name="sos" />SOS</button>
      </div>
    </Screen>
  );
}

function Rate() {
  const { state, update, captain, finishRating } = useHum();
  if (!state.trip || !captain) return null;
  const tips = [0, 50, 100, 200];
  return (
    <Screen
      eyebrow="You arrived"
      title={`How was ${firstName(captain.name)}?`}
      onBack={() => update({ flow: [] })}
      footer={<button type="button" className="btn" onClick={finishRating}>Done · {pkr(state.trip.amount + state.tip)}</button>}
    >
      <div className="center-block">
        <Portrait look={LOOKS[captain.look]} size={96} />
        <p className="muted">{captain.color} {captain.car} · {pkr(state.trip.amount)}</p>
      </div>
      <Stars value={state.rating} onChange={(rating) => update({ rating })} />
      <div className="section-label"><span>Add a tip</span><span className="muted">Optional</span></div>
      <div className="chips">
        {tips.map((tip) => (
          <button type="button" key={tip} className={state.tip === tip ? 'chip on' : 'chip'} onClick={() => update({ tip })}>
            {tip === 0 ? 'No tip' : pkr(tip)}
          </button>
        ))}
      </div>
    </Screen>
  );
}

function Trips() {
  const { state, update } = useHum();
  const [filter, setFilter] = useState('all');
  const items = state.history.filter((item) => filter === 'all' || item.role === filter);
  return (
    <div className="screen">
      <div className="screen-body">
        <header className="home-head">
          <div>
            <p className="eyebrow">History</p>
            <h1>Your trips</h1>
          </div>
        </header>
        <div className="chips">
          {[
            ['all', 'All'],
            ['customer', 'Customer'],
            ['rider', 'Rider'],
          ].map(([id, label]) => (
            <button type="button" key={id} className={filter === id ? 'chip on' : 'chip'} onClick={() => setFilter(id)}>{label}</button>
          ))}
        </div>
        {items.length === 0 && (
          <div className="empty">
            <span className="bubble"><Icon name="car" /></span>
            <strong>No trips yet</strong>
            <p>Book a ride, or go online as a rider. Finished safars land here.</p>
          </div>
        )}
        <div className="stack">
          {items.map((item) => (
            <article key={item.id} className="card history-card">
              {item.look ? <Portrait look={LOOKS[item.look]} size={52} /> : <Initials name={item.personName} size={52} />}
              <div>
                <strong>{item.role === 'rider' ? `Took ${item.personName}` : item.personName}</strong>
                <p className="muted tight">{item.pickupName} → {item.dropName}</p>
                <p className="muted tight">{whenLabel(item.at)} · ★ {item.rating}</p>
              </div>
              <div className="ride-end">
                <b className="money">{pkr(item.amount)}</b>
                <i className={item.role === 'rider' ? 'badge soft' : 'badge'}>{item.role === 'rider' ? 'Earned' : 'Paid'}</i>
              </div>
            </article>
          ))}
        </div>
        {state.history.length > 0 && (
          <button type="button" className="btn ghost" onClick={() => update({ history: [] })}>Clear trip history</button>
        )}
      </div>
    </div>
  );
}

function Rider() {
  const { state, update, requests, earnedToday, setOnline, destinations } = useHum();
  const heading = state.headingId ? place(state.headingId) : null;
  return (
    <div className="screen">
      <div className="screen-body">
        <header className="home-head">
          <div>
            <p className="eyebrow">Rider</p>
            <h1>{state.online ? 'You’re online' : 'Offer a ride'}</h1>
          </div>
          <button type="button" className={state.online ? 'switch on' : 'switch'} role="switch" aria-checked={state.online} aria-label={state.online ? 'Go offline' : 'Go online'} onClick={() => setOnline(!state.online)}>
            <span />
          </button>
        </header>
        <div className="callout peach">
          <p className="eyebrow">Today</p>
          <strong className="amount">{pkr(earnedToday)}</strong>
          <p>Earned on this phone. HumSafar keeps 20% of the passenger fare.</p>
        </div>
        {state.driveTrip && <DriveResume />}
        {!state.online && (
          <div className="empty">
            <span className="bubble peach"><Icon name="wheel" /></span>
            <strong>Go online when you’re ready</strong>
            <p>You’ll tell HumSafar where you need to go, then see women you can take and the amount you’ll earn.</p>
          </div>
        )}
        {state.online && !heading && (
          <>
            <p className="section-label"><span>Where do you need to go?</span></p>
            <div className="place-list">
              {destinations.map((item) => (
                <button type="button" key={item.id} className="place" onClick={() => update({ headingId: item.id })}>
                  <span className="recent-icon"><Icon name="pin" size={16} /></span>
                  <span><strong>{item.name}</strong><small>{item.detail}</small></span>
                </button>
              ))}
            </div>
          </>
        )}
        {state.online && heading && (
          <>
            <button type="button" className="chip on heading-chip" onClick={() => update({ headingId: null })}>
              Heading to {heading.name} · Change
            </button>
            <div className="section-label"><span>Possible rides</span><span className="muted">{requests.length}</span></div>
            <div className="stack">
              {requests.map((item) => (
                <button type="button" key={item.id} className="ride-card" onClick={() => update({ requestId: item.id, flow: ['request'] })}>
                  <Portrait look={LOOKS[item.look]} size={62} />
                  <span className="ride-copy">
                    <strong>{item.name}</strong>
                    <em>{item.partyShort} · ★ {item.rating}</em>
                    <em>{item.from.name} → {item.to.name}</em>
                    <span className="tag-row">
                      {item.onWay && <i className="badge">On your way</i>}
                      <i className="badge soft">{item.pay}</i>
                    </span>
                  </span>
                  <span className="ride-end">
                    <b className="money">{pkr(item.earn)}</b>
                    <small>you earn</small>
                    <small>{item.minutes} min</small>
                  </span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function DriveResume() {
  const { state, update, request } = useHum();
  if (!state.driveTrip || !request) return null;
  const done = state.driveTrip.phase === 'done';
  return (
    <button type="button" className="resume" onClick={() => update({ flow: [done ? 'drive-done' : 'drive-trip'] })}>
      <Portrait look={LOOKS[request.look]} size={48} />
      <span>
        <strong>{done ? 'Finish this trip' : `Taking ${firstName(request.name)}`}</strong>
        <small>{request.party}</small>
      </span>
      <b className="money">{pkr(state.driveTrip.earn)}</b>
    </button>
  );
}

function Request() {
  const { selectedRequest, back, acceptRequest, declineRequest } = useHum();
  const item = selectedRequest;
  if (!item) return null;
  const fee = item.amount - item.earn;
  return (
    <Screen
      eyebrow="You’ll take"
      title={item.name}
      onBack={back}
      footer={(
        <div className="stack">
          <button type="button" className="btn" onClick={() => acceptRequest(item.id)}>Take {firstName(item.name)} · earn {pkr(item.earn)}</button>
          <button type="button" className="btn ghost" onClick={declineRequest}>Pass</button>
        </div>
      )}
    >
      <div className="who">
        <Portrait look={LOOKS[item.look]} size={92} />
        <div>
          <p className="stars-line"><Icon name="star" size={16} /> {item.rating} · {item.trips} trips as a customer</p>
          <p><span className="badge">{item.party}</span></p>
          <p className="muted tight">{item.note}</p>
        </div>
      </div>
      <div className="card">
        <p className="eyebrow">You earn</p>
        <strong className="amount">{pkr(item.earn)}</strong>
        <p className="muted">She pays {pkr(item.amount)} · HumSafar fee {pkr(fee)} · {item.pay}</p>
      </div>
      <div className="route-card card">
        <div className="route-hit static"><i className="dot rose" /><span><small>Pick her up</small><b>{item.from.name}</b><em>{item.from.detail}</em></span></div>
        <div className="route-hit static"><i className="dot plum" /><span><small>Drop her</small><b>{item.to.name}</b><em>{item.to.detail}</em></span></div>
      </div>
      <div className="callout">
        <strong>{item.km} km · about {item.minutes} min</strong>
        <p>Ask for her ride PIN before you start. It confirms you are with the woman who booked.</p>
      </div>
    </Screen>
  );
}

function DriveTrip() {
  const { state, update, selectedRequest, advanceDrive, tryStartDrive } = useHum();
  const trip = state.driveTrip;
  const request = selectedRequest;
  if (!trip || !request) return null;
  const phase = trip.phase;
  return (
    <Screen
      eyebrow="Rider"
      title={phase === 'ontrip' ? 'Trip in progress' : phase === 'pin' ? 'Match her PIN' : `Head to ${request.from.name}`}
      onBack={() => update({ flow: [] })}
      footer={phase === 'pin' ? (
        <button type="button" className="btn" onClick={tryStartDrive}>Start trip</button>
      ) : (
        <button type="button" className="btn" onClick={advanceDrive}>{phase === 'ontrip' ? 'Complete trip' : 'I’ve arrived'}</button>
      )}
    >
      <div className="card captain-row">
        <Portrait look={LOOKS[request.look]} size={64} />
        <div>
          <strong>{request.name}</strong>
          <p className="muted tight">{request.party}</p>
          <p className="muted tight">{request.note}</p>
        </div>
        <b className="money">{pkr(trip.earn)}</b>
      </div>
      <div className="route-card card">
        <div className="route-hit static"><i className="dot rose" /><span><small>Pickup</small><b>{request.from.name}</b><em>{request.from.detail}</em></span></div>
        <div className="route-hit static"><i className="dot plum" /><span><small>Drop-off</small><b>{request.to.name}</b><em>{request.to.detail}</em></span></div>
      </div>
      {phase === 'pin' && (
        <form
          className="card"
          onSubmit={(event) => {
            event.preventDefault();
            tryStartDrive();
          }}
        >
          <p className="eyebrow">Her ride PIN</p>
          <p className="muted tight">She reads this from her phone. For the preview, her PIN is {trip.pin}.</p>
          <input
            className="field pin-input"
            inputMode="numeric"
            aria-label="Ride PIN"
            placeholder="••••"
            value={state.pinInput}
            onChange={(event) => update({ pinInput: event.target.value.replace(/\D/g, '').slice(0, 4) })}
          />
          <button type="button" className="btn ghost" onClick={() => update({ pinInput: trip.pin })}>Fill her PIN</button>
        </form>
      )}
      {phase === 'pickup' && <p className="muted">She’s waiting at {request.from.name}. The amount you’ll earn is {pkr(trip.earn)}.</p>}
      {phase === 'ontrip' && <p className="muted">About {trip.minutes} minutes to {request.to.name}. Keep the ride private — women only.</p>}
    </Screen>
  );
}

function DriveDone() {
  const { state, request, update, finishDrive } = useHum();
  if (!state.driveTrip || !request) return null;
  return (
    <Screen
      eyebrow="Trip complete"
      title={`You earned ${pkr(state.driveTrip.earn)}`}
      onBack={() => update({ flow: [] })}
      footer={<button type="button" className="btn" onClick={finishDrive}>Done</button>}
    >
      <div className="center-block">
        <Portrait look={LOOKS[request.look]} size={96} />
        <p>How was {firstName(request.name)}?</p>
      </div>
      <Stars value={state.rating} onChange={(rating) => update({ rating })} />
      <div className="card">
        <FareLine label="She paid" value={state.driveTrip.amount} />
        <FareLine label="HumSafar fee" value={state.driveTrip.amount - state.driveTrip.earn} />
        <FareLine label="You earn" value={state.driveTrip.earn} strong />
      </div>
    </Screen>
  );
}

function Profile() {
  const { state, emergency, goTab, logout, earnedToday } = useHum();
  const booked = state.history.filter((item) => item.role === 'customer').length;
  const driven = state.history.filter((item) => item.role === 'rider').length;
  return (
    <div className="screen">
      <div className="screen-body">
        <header className="home-head">
          <div>
            <p className="eyebrow">You</p>
            <h1>{state.user.name}</h1>
          </div>
          <Initials name={state.user.name} size={56} />
        </header>
        <p className="muted tight">+92 {formatPhone(state.user.phone)}</p>
        <div className="tag-row">
          <span className="badge">Phone verified</span>
          <span className="badge soft">CNIC on file</span>
        </div>
        <div className="stat-grid">
          <div className="card"><strong>{booked}</strong><span>Booked</span></div>
          <div className="card"><strong>{driven}</strong><span>Driven</span></div>
          <div className="card"><strong>{pkr(earnedToday).replace('Rs ', '')}</strong><span>Earned today</span></div>
        </div>
        <div className="section-label"><span>Switch</span></div>
        <button type="button" className="choice" onClick={() => goTab('home')}>
          <span className="bubble"><Icon name="pin" /></span>
          <span><strong>Customer</strong><small>Book a ride and see the fare</small></span>
        </button>
        <button type="button" className="choice" onClick={() => goTab('rider')}>
          <span className="bubble peach"><Icon name="wheel" /></span>
          <span><strong>Rider</strong><small>See women you can take, and your earnings</small></span>
        </button>
        <div className="card">
          <p className="eyebrow">Emergency contact</p>
          <strong>{emergency.name}</strong>
          <p className="muted tight">{emergency.phone} · trip share goes here</p>
        </div>
        <button type="button" className="btn secondary" onClick={logout}>Log out</button>
        <p className="fine">Preview for Lahore. Sample women, no real charges, trips stay on this phone.</p>
      </div>
    </div>
  );
}

function Nav({ tab, onTab }) {
  const items = [
    ['home', 'Customer', 'home'],
    ['trips', 'Trips', 'trips'],
    ['rider', 'Rider', 'wheel'],
    ['profile', 'You', 'user'],
  ];
  return (
    <nav className="nav" aria-label="Primary">
      {items.map(([id, label, icon]) => (
        <button type="button" key={id} className={tab === id ? 'nav-btn on' : 'nav-btn'} onClick={() => onTab(id)} aria-current={tab === id ? 'page' : undefined}>
          <Icon name={icon} />
          {label}
        </button>
      ))}
    </nav>
  );
}

function Overlay() {
  const { state, update, notify, captain, emergency } = useHum();
  const person = captain;
  return (
    <div className="modal" role="dialog" aria-modal="true">
      <button type="button" className="modal-backdrop" aria-label="Close" onClick={() => update({ sheet: null })} />
      <div className="modal-card">
        <div className="modal-head">
          <h2>{state.sheet === 'sos' ? 'Need help?' : `Chat with ${person ? firstName(person.name) : 'your captain'}`}</h2>
          <IconButton name="close" label="Close" onClick={() => update({ sheet: null })} />
        </div>
        {state.sheet === 'sos' ? (
          <div className="stack">
            <p className="muted">This is a preview. Nothing is called or sent.</p>
            <button type="button" className="choice" onClick={() => { notify(`Would call ${emergency.name}`); update({ sheet: null }); }}>
              <span className="bubble peach"><Icon name="phone" /></span>
              <span><strong>Call {emergency.name}</strong><small>{emergency.phone}</small></span>
            </button>
            <button type="button" className="choice" onClick={() => { notify('HumSafar safety would be alerted'); update({ sheet: null }); }}>
              <span className="bubble"><Icon name="shield" /></span>
              <span><strong>Alert HumSafar safety</strong><small>A woman from the team would call you</small></span>
            </button>
            <button type="button" className="choice" onClick={() => { notify('Live location marked for your contact'); update({ sheet: null }); }}>
              <span className="bubble"><Icon name="pin" /></span>
              <span><strong>Share live location</strong><small>With {emergency.name}</small></span>
            </button>
          </div>
        ) : (
          <div className="chat">
            <p className="bubble-msg them">{person ? `I’m close, in a ${person.color.toLowerCase()} ${person.car}. Plate ${person.plate}.` : 'On my way.'}</p>
            <p className="bubble-msg me">I’m at the gate.</p>
            <p className="fine">Chat is a preview on this device.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function FareLine({ label, value, strong }) {
  return (
    <p className={strong ? 'fare-line strong' : 'fare-line'}>
      <span>{label}</span>
      <span className="money">{pkr(value)}</span>
    </p>
  );
}

function recentPlaces(history) {
  const ids = [];
  history.forEach((item) => {
    if (item.dropId && !ids.includes(item.dropId)) ids.push(item.dropId);
  });
  ['emporium', 'airport', 'packages', 'liberty'].forEach((id) => {
    if (!ids.includes(id)) ids.push(id);
  });
  return ids.slice(0, 4).map((id) => place(id));
}

function cleanPhone(value) {
  let digits = value.replace(/\D/g, '');
  if (digits.startsWith('92')) digits = digits.slice(2);
  if (digits.startsWith('0')) digits = digits.slice(1);
  return digits.slice(0, 10);
}
