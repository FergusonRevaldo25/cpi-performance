'use client';
import '../extras.css';
import PageHero from "@/components/PageHero";
import { useState } from 'react';
import { dealers } from '@/data/dealers';

const goals = ['Power', 'Economy', 'Gearbox (TCU)', 'All of the above'];
const regions = Object.keys(dealers);

export default function Enquire() {
  const [f, setF] = useState({ name: '', phone: '', email: '', make: '', model: '', year: '', engine: '', goal: 'Power', region: '', notes: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const send = (e) => {
    e.preventDefault();
    const body = Object.entries(f).map(([k, v]) => `${k}: ${v}`).join('\n');
    window.location.href = `mailto:info@cpituned.co.za?subject=${encodeURIComponent('Tune enquiry: ' + f.make + ' ' + f.model)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <main>
      <PageHero tag="Enquire" title="Tell us about your car"><p>Share your vehicle and goals and we will match you with the right dealer.</p></PageHero>
      <section><div className="wrap">
        <div className="x-formcard">
          <h2>Vehicle enquiry</h2>
          <p className="x-lead">Takes about a minute. We reply within 24 business hours.</p>
          <form onSubmit={send}>
            <div className="x-fgrid">
              <label>Name *<input required placeholder="John Smith" value={f.name} onChange={set('name')} /></label>
              <label>Phone *<input required type="tel" placeholder="082 000 0000" value={f.phone} onChange={set('phone')} /></label>
              <label className="full">Email<input type="email" placeholder="you@email.com" value={f.email} onChange={set('email')} /></label>
              <label>Make *<input required placeholder="e.g. VW" value={f.make} onChange={set('make')} /></label>
              <label>Model *<input required placeholder="e.g. Golf 7 GTI" value={f.model} onChange={set('model')} /></label>
              <label>Year<input placeholder="e.g. 2018" value={f.year} onChange={set('year')} /></label>
              <label>Engine<input placeholder="e.g. 2.0 TSI" value={f.engine} onChange={set('engine')} /></label>
            </div>
            <div>
              <label>What do you want?</label>
              <div className="x-chips" style={{ marginTop: 8 }}>
                {goals.map((g) => <button type="button" key={g} className={'x-chip' + (f.goal === g ? ' on' : '')} onClick={() => setF({ ...f, goal: g })}>{g}</button>)}
              </div>
            </div>
            <label>Your region
              <select value={f.region} onChange={set('region')}><option value="">Select region</option>{regions.map((r) => <option key={r}>{r}</option>)}</select>
            </label>
            <label>Anything else?<textarea rows="4" placeholder="Current mods, budget, questions..." value={f.notes} onChange={set('notes')} /></label>
            <button className="x-btn red block" type="submit">Send enquiry →</button>
          </form>
        </div>
        <p className="x-note">Opens your email app. Wire to Resend or an API route for production.</p>
      </div></section>
    </main>
  );
}
