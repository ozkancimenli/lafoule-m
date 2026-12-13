'use client';

import { useState } from 'react';

const AndreWaitlist = () => {
  const [email, setEmail] = useState('');
  const [platform, setPlatform] = useState('iPhone');
  const [state, setState] = useState('idle'); // idle | sending | done | error
  const [message, setMessage] = useState('');

  const onSubmit = async e => {
    e.preventDefault();
    setState('sending');
    setMessage('');
    try {
      const res = await fetch('/api/andre-waitlist', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, platform }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setState('error');
        setMessage(data.error || 'Something went wrong. Please try again.');
        return;
      }
      setState('done');
      setEmail('');
    } catch {
      setState('error');
      setMessage('Something went wrong. Please try again.');
    }
  };

  if (state === 'done') {
    return (
      <div className='rounded-2xl border border-emerald-400/30 bg-[#0E1016] p-7 text-center'>
        <p className='font-display text-3xl font-bold uppercase tracking-wide text-emerald-400 mb-2'>
          You&apos;re on the list.
        </p>
        <p className='text-[#96A0B5]'>
          We&apos;ll email you once &mdash; the day Andre returns to the App
          Store.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className='rounded-2xl border border-white/12 bg-[#0E1016] p-6 sm:p-8 space-y-4'
    >
      <div>
        <p className='font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5B800]'>
          Return Launch Alert
        </p>
        <label
          htmlFor='andre-email'
          className='mt-1 block font-display text-3xl font-extrabold uppercase tracking-tight text-[#F4F5F7]'
        >
          Get it the day it&apos;s back
        </label>
      </div>

      <div className='flex flex-col sm:flex-row gap-3'>
        <input
          id='andre-email'
          type='email'
          required
          autoComplete='email'
          placeholder='you@example.com'
          value={email}
          onChange={e => setEmail(e.target.value)}
          className='flex-1 px-4 py-3.5 bg-[#07080B] border border-white/15 rounded-lg text-[#F4F5F7] placeholder:text-[#6E778A] focus:outline-none focus:border-[#F5B800] focus:ring-1 focus:ring-[#F5B800]'
        />
        <select
          aria-label='Device'
          value={platform}
          onChange={e => setPlatform(e.target.value)}
          className='px-4 py-3.5 bg-[#07080B] border border-white/15 rounded-lg text-[#F4F5F7] focus:outline-none focus:border-[#F5B800]'
        >
          <option value='iPhone'>iPhone</option>
          <option value='iPad'>iPad</option>
          <option value='Mac'>Mac</option>
        </select>
        <button
          type='submit'
          disabled={state === 'sending'}
          className='px-6 py-3.5 rounded-lg font-display text-lg font-bold uppercase tracking-wider bg-[#F5B800] hover:bg-[#FFC929] text-[#07080B] transition-colors disabled:opacity-60'
        >
          {state === 'sending' ? 'Joining…' : 'Notify Me'}
        </button>
      </div>
      {state === 'error' && (
        <p className='text-sm text-rose-400' role='alert'>
          {message}
        </p>
      )}
      <p className='font-mono text-[11px] text-[#6E778A]'>
        One email when it launches. No spam, no sharing.
      </p>
    </form>
  );
};

export default AndreWaitlist;
