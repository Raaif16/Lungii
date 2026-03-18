import React, { useState } from 'react';
import { useEmailForm } from '../hooks/useEmailForm';
import { LoadingSpinner } from './LoadingSpinner';
import { ValidationMessage } from './ValidationMessage';

export default function EmailForm() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const { status, message, submit } = useEmailForm();
  const [emailValid, setEmailValid] = useState<'none' | 'success' | 'error'>('none');
  const [nameValid, setNameValid] = useState<'none' | 'success' | 'error'>('none');

  const validateEmail = (value: string) => {
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    setEmailValid(isValid ? 'success' : 'error');
  };

  const validateName = (value: string) => {
    setNameValid(value.length >= 2 ? 'success' : value ? 'error' : 'none');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submit({ email, name });
    if (status === 'success') {
      setEmail('');
      setName('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto p-8 md:p-12 bg-indigo rounded-none shadow-none">
      <h2 className="text-3xl md:text-4xl font-display text-cream mb-3">
        Join the Community
      </h2>
      <p className="text-cream/90 mb-8 font-light leading-relaxed">
        Be among the first to experience comfort woven into tradition. We'll share stories, collections, and exclusive access—delivered to your inbox.
      </p>
      
      <div className="mb-6">
        <label htmlFor="name" className="block text-sm font-medium text-cream mb-2">
          Name (optional)
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={() => validateName(name)}
          placeholder="Your name"
          aria-label="Your name (optional)"
          className="w-full px-4 py-3 border border-cream border-opacity-30 rounded-lg bg-indigo bg-opacity-50 text-cream placeholder-cream placeholder-opacity-60 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition"
        />
        <ValidationMessage type={nameValid} message="Valid name" />
      </div>

      <div className="mb-8">
        <label htmlFor="email" className="block text-sm font-medium text-cream mb-2">
          Email Address *
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => validateEmail(email)}
          required
          placeholder="you@example.com"
          aria-label="Email address"
          aria-required="true"
          className="w-full px-4 py-3 border border-cream border-opacity-30 rounded-lg bg-indigo bg-opacity-50 text-cream placeholder-cream placeholder-opacity-60 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition"
        />
        <ValidationMessage type={emailValid} message="Valid email" />
      </div>
      
      {(status === 'success' || status === 'error') && (
        <div 
          role="alert"
          aria-live="polite"
          className={`mb-6 p-4 rounded-lg text-sm font-medium ${status === 'success' ? 'bg-gold bg-opacity-20 text-cream border border-gold border-opacity-30' : 'bg-red-500 bg-opacity-20 text-cream border border-red-500 border-opacity-30'}`}
        >
          {message}
        </div>
      )}
      
      <button
        type="submit"
        disabled={status === 'loading'}
        aria-busy={status === 'loading'}
        className="w-full px-6 py-4 bg-gold text-indigo font-bold text-lg rounded-lg hover:bg-cream hover:text-indigo disabled:bg-cream disabled:opacity-50 disabled:text-indigo transition duration-200 ease-out shadow-lg"
      >
        {status === 'loading' ? (
          <LoadingSpinner />
        ) : (
          'Join Waitlist →'
        )}
      </button>
    </form>
  );
}
