'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { trackNewsletterSignup } from '../../hooks/useAnalytics';

type LaunchAlertFormProps = {
  variant?: 'hero-band' | 'footer' | 'outbreak';
  buttonLabel?: string;
  id?: string;
  inputId?: string;
};

type FormValues = {
  email: string;
};

const LaunchAlertForm = ({
  variant = 'outbreak',
  buttonLabel = 'Notify Me',
  id,
  inputId,
}: LaunchAlertFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    defaultValues: { email: '' },
  });

  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [feedbackVariant, setFeedbackVariant] = useState<
    'neutral' | 'success' | 'error'
  >('neutral');

  const onSubmit = async (data: FormValues) => {
    try {
      setFeedbackMessage('');
      setFeedbackVariant('neutral');

      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email: data.email }),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(
          result.error || "We couldn't save your email. Please try again."
        );
      }

      trackNewsletterSignup();
      setFeedbackVariant('success');
      setFeedbackMessage(
        "You're on the launch list. One email when Outbreak opens on Kickstarter or a new game ships."
      );
      reset();
    } catch (error) {
      setFeedbackVariant('error');
      const message =
        error instanceof Error
          ? error.message
          : 'We could not save your email. Try again later.';
      setFeedbackMessage(message);
    }
  };

  const resolvedInputId = inputId || `launch-alert-email-${variant}`;

  return (
    <div id={id} className='w-full'>
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className='flex flex-col sm:flex-row gap-3 w-full max-w-xl'
      >
        <label htmlFor={resolvedInputId} className='sr-only'>
          Email address
        </label>
        <input
          id={resolvedInputId}
          type='email'
          autoComplete='email'
          placeholder='you@example.com'
          {...register('email', {
            required: 'Email is required',
            maxLength: {
              value: 120,
              message: 'Please use a shorter email address',
            },
            pattern: {
              value:
                /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@(([^<>()[\]\\.,;:\s@"]+\.)+[^<>()[\]\\.,;:\s@"]{2,})$/i,
              message: 'Enter a valid email address',
            },
          })}
          disabled={isSubmitting}
          aria-invalid={errors.email ? 'true' : 'false'}
          className='flex-1 min-w-0 rounded-lg bg-[#0B0D13] border border-white/15 px-4 py-3.5 text-sm sm:text-base text-[#F4F5F7] placeholder:text-[#6E778A] focus:border-[#F5B800] focus:outline-none focus:ring-1 focus:ring-[#F5B800] disabled:cursor-not-allowed disabled:opacity-60'
        />
        <button
          type='submit'
          disabled={isSubmitting}
          className='shrink-0 rounded-lg bg-[#F5B800] hover:bg-[#FFC929] active:scale-[0.99] px-6 py-3.5 font-display text-base sm:text-lg font-bold uppercase tracking-wider text-[#07080B] transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-60'
        >
          {isSubmitting ? 'Joining...' : buttonLabel}
        </button>
      </form>

      <div className='mt-2.5 min-h-[1.25rem] text-xs sm:text-sm'>
        {errors.email && (
          <p role='alert' className='text-rose-400'>
            {errors.email.message}
          </p>
        )}
        {!errors.email && feedbackMessage && (
          <p
            role={feedbackVariant === 'error' ? 'alert' : 'status'}
            className={
              feedbackVariant === 'success'
                ? 'text-emerald-400'
                : 'text-rose-400'
            }
          >
            {feedbackMessage}
          </p>
        )}
      </div>
    </div>
  );
};

export default LaunchAlertForm;
