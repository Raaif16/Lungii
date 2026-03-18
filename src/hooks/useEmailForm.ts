import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { FormData, SubmitResponse } from '../types';

// Initialize EmailJS (user fills VITE_ env vars)
const emailjsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;
if (emailjsPublicKey) {
  emailjs.init(emailjsPublicKey);
}

const validateEmail = (email: string): boolean => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export function useEmailForm() {
  const [status, setStatus] = useState<SubmitResponse['status']>('idle');
  const [message, setMessage] = useState('');

  const submit = async (data: FormData): Promise<void> => {
    // Validation
    if (!data.email) {
      setStatus('error');
      setMessage('Email is required');
      return;
    }

    if (!validateEmail(data.email)) {
      setStatus('error');
      setMessage('Please enter a valid email address');
      return;
    }

    setStatus('loading');

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
      
      const response = await emailjs.send(
        serviceId || '',
        templateId || '',
        {
          email: data.email,
          name: data.name || 'Anonymous',
        }
      );

      if (response.status === 200) {
        setStatus('success');
        setMessage('✓ Signup successful! Check your email.');
        // Auto-clear message after 5 seconds
        setTimeout(() => {
          setStatus('idle');
          setMessage('');
        }, 5000);
      }
    } catch (error) {
      console.error('EmailJS error:', error);
      setStatus('error');
      setMessage('Submission failed. Please try again.');
    }
  };

  return { status, message, submit };
}
