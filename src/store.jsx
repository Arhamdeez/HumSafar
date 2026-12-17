import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  CAPTAINS,
  CUSTOMERS,
  EMERGENCY,
  LOOKS,
  breakdown,
  captainById,
  customerById,
  destinations,
  distanceKm,
  firstName,
  makePin,
  payout,
  place,
  quote,
  uid,
} from './data';

const Ctx = createContext(null);
const STORAGE = 'humsafar.v1';

function blank() {
  return {
    stage: 'welcome',
    tab: 'home',
    flow: [],
    user: null,
    draft: { name: '', phone: '', otp: '' },
    pickupId: 'here',
    dropoffId: null,
    query: '',
    picking: 'drop',
    sort: 'soonest',
    captainId: CAPTAINS[0].id,
    payment: 'cash',
    trip: null,
    online: false,
    headingId: null,
    requestId: null,
    driveTrip: null,
    pinInput: '',
    searching: false,
    searchTick: 0,
    toast: null,
    sheet: null,
    rating: 5,
    tip: 0,
    history: [],
  };
}

function load() {
  const base = blank();
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE) || 'null');
    if (!raw?.user?.name) return base;
    return {
      ...base,
      user: raw.user,
      history: Array.isArray(raw.history) ? raw.history : [],
      stage: 'app',
    };
  } catch {
    return base;
  }
}

export function HumProvider({ children }) {
  const [state, setState] = useState(load);
  const toastTimer = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE, JSON.stringify({ user: state.user, history: state.history }));
  }, [state.user, state.history]);

  useEffect(() => {
    if (!state.searchTick) return undefined;
    const timer = setTimeout(() => setState((current) => ({ ...current, searching: false })), 850);
    return () => clearTimeout(timer);
  }, [state.searchTick]);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  useEffect(() => {
    function onKey(event) {
      if (event.key === 'Escape') setState((current) => (current.sheet ? { ...current, sheet: null } : current));
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  function notify(message) {
    clearTimeout(toastTimer.current);
    setState((current) => ({ ...current, toast: message }));
    toastTimer.current = setTimeout(() => setState((current) => ({ ...current, toast: null })), 2600);
  }

  function update(patch) {
    setState((current) => ({ ...current, ...patch }));
  }

  const pickup = place(state.pickupId);
  const dropoff = state.dropoffId ? place(state.dropoffId) : null;
  const captain = captainById(state.trip?.captainId || state.captainId);
  const request = customerById(state.driveTrip?.customerId || state.requestId);

  const rides = useMemo(() => {
    if (!dropoff) return [];
    const km = distanceKm(pickup, dropoff);
    const list = CAPTAINS.map((item) => ({ ...item, ...quote(km, item.tier) }));
    if (state.sort === 'rated') list.sort((a, b) => b.rating - a.rating || a.eta - b.eta);
    else if (state.sort === 'fare') list.sort((a, b) => a.amount - b.amount || a.eta - b.eta);
    else list.sort((a, b) => a.eta - b.eta || a.amount - b.amount);
    return list;
  }, [pickup, dropoff, state.sort]);

  const requests = useMemo(() => {
    return CUSTOMERS.map((item) => {
      const from = place(item.pickupId);
      const to = place(item.dropId);
      const priced = quote(distanceKm(from, to), 'Comfort');
      return {
        ...item,
        ...priced,
        earn: payout(priced.amount),
        onWay: state.headingId != null && state.headingId === item.dropId,
        from,
        to,
      };
    }).sort((a, b) => Number(b.onWay) - Number(a.onWay) || a.minutes - b.minutes);
  }, [state.headingId]);

  const selectedRide = rides.find((item) => item.id === state.captainId) || rides[0] || null;
  const selectedRequest = requests.find((item) => item.id === (state.driveTrip?.customerId || state.requestId)) || null;

  const screen = state.stage !== 'app' ? state.stage : state.flow.at(-1) || state.tab;

  const map = useMemo(() => buildMap(state), [state]);

  function continueLogin() {
    const name = state.draft.name.trim();
    const phone = state.draft.phone.replace(/\D/g, '');
    if (name.length < 2) return notify('Tell us your name');
    if (phone.length < 10) return notify('Enter a 10-digit mobile number');
    update({ draft: { ...state.draft, name, phone, otp: '' }, stage: 'otp' });
  }

  function verifyOtp() {
    if (state.draft.otp.length !== 4) return notify('Enter the 4-digit code');
    update({
      user: { name: state.draft.name.trim(), phone: state.draft.phone },
      stage: 'role',
    });
  }

  function chooseRole(tab) {
    update({ stage: 'app', tab, flow: [] });
  }

  function logout() {
    clearTimeout(toastTimer.current);
    setState((current) => ({ ...blank(), history: current.history, stage: 'welcome' }));
  }

  function goTab(tab) {
    update({ tab, flow: [], sheet: null });
  }

  function back() {
    setState((current) => {
      const top = current.flow.at(-1);
      if (!top) {
        if (current.stage === 'otp') return { ...current, stage: 'login' };
        if (current.stage === 'login') return { ...current, stage: 'welcome' };
        if (current.stage === 'role') return { ...current, stage: 'otp' };
        return current;
      }
      if (top === 'trip' || top === 'rate' || top === 'drive-trip' || top === 'drive-done') {
        return { ...current, flow: [] };
      }
      return { ...current, flow: current.flow.slice(0, -1) };
    });
  }

  function openPlan() {
    update({ flow: ['plan'], query: '', picking: 'drop' });
  }

  function seeRides() {
    if (!state.dropoffId) return notify('Choose where you are going');
    if (state.pickupId === state.dropoffId) return notify('Pickup and drop-off need to be different');
    if (state.trip && state.trip.phase !== 'rating') return notify('Finish your current ride first');
    if (state.driveTrip) return notify('Finish the ride you accepted first');
    setState((current) => ({
      ...current,
      flow: ['plan', 'matches'],
      searching: true,
      searchTick: current.searchTick + 1,
      captainId: current.captainId || CAPTAINS[0].id,
    }));
  }

  function quickPlace(id) {
    if (id === state.pickupId) return notify('That is already your pickup');
    setState((current) => ({
      ...current,
      dropoffId: id,
      flow: ['matches'],
      searching: true,
      searchTick: current.searchTick + 1,
    }));
  }

  function openCaptain(id) {
    setState((current) => ({
      ...current,
      captainId: id,
      flow: [...current.flow.filter((step) => step !== 'detail'), 'detail'],
      payment: current.payment || 'cash',
    }));
  }

  function confirmRide() {
    if (state.trip && state.trip.phase !== 'rating') return notify('You already have a ride in progress');
    if (state.driveTrip) return notify('Finish the ride you accepted first');
    if (!selectedRide || !dropoff) return notify('Choose a captain first');
    const snapshot = {
      captainId: selectedRide.id,
      pickupId: state.pickupId,
      dropoffId: state.dropoffId,
      payment: state.payment,
      pin: makePin(),
      amount: selectedRide.amount,
      minutes: selectedRide.minutes,
      km: selectedRide.km,
    };
    update({ flow: ['confirming'] });
    setTimeout(() => {
      setState((current) => {
        if (current.flow.at(-1) !== 'confirming') return current;
        return { ...current, flow: ['trip'], trip: { phase: 'arriving', ...snapshot } };
      });
    }, 1000);
  }

  function advanceTrip() {
    setState((current) => {
      if (!current.trip) return current;
      if (current.trip.phase === 'arriving') return { ...current, trip: { ...current.trip, phase: 'ontrip' } };
      if (current.trip.phase === 'ontrip') {
        return { ...current, trip: { ...current.trip, phase: 'rating' }, flow: ['rate'], rating: 5, tip: 0 };
      }
      return current;
    });
  }

  function cancelTrip() {
    setState((current) => ({ ...current, trip: null, flow: [], tab: 'home' }));
    notify('Ride cancelled. You were not charged.');
  }

  function finishRating() {
    clearTimeout(toastTimer.current);
    setState((current) => {
      if (!current.trip) return current;
      const person = captainById(current.trip.captainId);
      const item = {
        id: uid(),
        role: 'customer',
        personName: person?.name || 'Captain',
        look: person?.look,
        pickupName: place(current.trip.pickupId).name,
        dropName: place(current.trip.dropoffId).name,
        pickupId: current.trip.pickupId,
        dropId: current.trip.dropoffId,
        amount: current.trip.amount,
        tip: current.tip,
        rating: current.rating,
        at: Date.now(),
      };
      return {
        ...current,
        history: [item, ...current.history],
        trip: null,
        flow: [],
        tab: 'trips',
        toast: current.tip ? `Saved · fare ${current.trip.amount} plus Rs ${current.tip} tip` : 'Saved to your trips',
      };
    });
    toastTimer.current = setTimeout(() => setState((current) => ({ ...current, toast: null })), 2600);
  }

  function setOnline(online) {
    update({ online });
  }

  function acceptRequest(id) {
    if (state.trip && state.trip.phase !== 'rating') return notify('Finish the ride you booked first');
    if (state.driveTrip) return notify('Finish your current pickup first');
    const item = requests.find((entry) => entry.id === id) || selectedRequest;
    if (!item) return;
    update({
      requestId: item.id,
      driveTrip: {
        phase: 'pickup',
        customerId: item.id,
        pin: makePin(),
        amount: item.amount,
        earn: item.earn,
        minutes: item.minutes,
        km: item.km,
      },
      pinInput: '',
      flow: ['drive-trip'],
    });
  }

  function advanceDrive() {
    setState((current) => {
      if (!current.driveTrip) return current;
      if (current.driveTrip.phase === 'pickup') {
        return { ...current, driveTrip: { ...current.driveTrip, phase: 'pin' }, pinInput: '' };
      }
      if (current.driveTrip.phase === 'pin') {
        if (current.pinInput !== current.driveTrip.pin) return current;
        return { ...current, driveTrip: { ...current.driveTrip, phase: 'ontrip' } };
      }
      if (current.driveTrip.phase === 'ontrip') {
        return { ...current, driveTrip: { ...current.driveTrip, phase: 'done' }, flow: ['drive-done'], rating: 5 };
      }
      return current;
    });
  }

  function tryStartDrive() {
    if (!state.driveTrip) return;
    if (state.pinInput.length < 4) return notify('Enter her 4-digit PIN');
    if (state.pinInput !== state.driveTrip.pin) return notify('That PIN does not match');
    advanceDrive();
  }

  function finishDrive() {
    clearTimeout(toastTimer.current);
    setState((current) => {
      if (!current.driveTrip) return current;
      const person = customerById(current.driveTrip.customerId);
      const item = {
        id: uid(),
        role: 'rider',
        personName: person?.name || 'Passenger',
        look: person?.look,
        pickupName: person ? place(person.pickupId).name : '',
        dropName: person ? place(person.dropId).name : '',
        pickupId: person?.pickupId,
        dropId: person?.dropId,
        amount: current.driveTrip.earn,
        tip: 0,
        rating: current.rating,
        at: Date.now(),
      };
      return {
        ...current,
        history: [item, ...current.history],
        driveTrip: null,
        requestId: null,
        flow: [],
        tab: 'trips',
        toast: `Trip complete · you earned Rs ${current.driveTrip.earn.toLocaleString('en-PK')}`,
      };
    });
    toastTimer.current = setTimeout(() => setState((current) => ({ ...current, toast: null })), 2600);
  }

  function declineRequest() {
    update({ flow: [], requestId: null });
    notify('Request passed');
  }

  const earnedToday = state.history
    .filter((item) => item.role === 'rider' && new Date(item.at).toDateString() === new Date().toDateString())
    .reduce((sum, item) => sum + item.amount, 0);

  const value = {
    state,
    update,
    notify,
    screen,
    map,
    pickup,
    dropoff,
    captain,
    request,
    rides,
    requests,
    selectedRide,
    selectedRequest,
    earnedToday,
    emergency: EMERGENCY,
    looks: LOOKS,
    destinations: destinations(),
    first: firstName(state.user?.name),
    continueLogin,
    verifyOtp,
    chooseRole,
    logout,
    goTab,
    back,
    openPlan,
    seeRides,
    quickPlace,
    openCaptain,
    confirmRide,
    advanceTrip,
    cancelTrip,
    finishRating,
    setOnline,
    acceptRequest,
    advanceDrive,
    tryStartDrive,
    finishDrive,
    declineRequest,
    breakdown,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

function buildMap(state) {
  const here = place('here');
  const drivePerson = state.driveTrip ? customerById(state.driveTrip.customerId) : null;
  if (drivePerson && state.driveTrip) {
    const phase = state.driveTrip.phase;
    return {
      from: place(drivePerson.pickupId),
      to: place(drivePerson.dropId),
      fromLabel: 'Pickup',
      status: phase === 'ontrip' || phase === 'done' ? 'Trip in progress' : `Pickup · ${firstName(drivePerson.name)}`,
      car: phase === 'ontrip' || phase === 'done' ? 0.62 : 0.14,
    };
  }

  const top = state.flow.at(-1);
  if (top === 'request' && state.requestId) {
    const person = customerById(state.requestId);
    if (person) {
      return {
        from: place(person.pickupId),
        to: place(person.dropId),
        fromLabel: 'Pickup',
        status: person.name,
        car: 0.18,
      };
    }
  }

  const routed = ['plan', 'matches', 'detail', 'confirming', 'trip', 'rate'];
  if (state.trip || (state.dropoffId && routed.includes(top))) {
    const from = place(state.trip?.pickupId || state.pickupId);
    const to = place(state.trip?.dropoffId || state.dropoffId);
    let status = `${from.id === 'here' ? 'Your location' : from.name} → ${to.name}`;
    let car = 0.16;
    if (state.trip?.phase === 'arriving') {
      const person = captainById(state.trip.captainId);
      status = person ? `${firstName(person.name)} is ${person.eta} min away` : 'Captain on the way';
    } else if (state.trip?.phase === 'ontrip') {
      status = `${state.trip.minutes} min · ${to.name}`;
      car = 0.62;
    } else if (state.trip?.phase === 'rating') {
      status = 'You have arrived';
      car = 0.9;
    }
    return { from, to, status, car };
  }

  if (state.tab === 'rider' && state.headingId && state.flow.length === 0) {
    const to = place(state.headingId);
    return { from: here, to, status: `Heading to ${to.name}`, car: 0.24 };
  }

  return { from: here, to: null, status: 'Women online in Lahore', car: null };
}

export function useHum() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useHum must be used inside HumProvider');
  return ctx;
}
