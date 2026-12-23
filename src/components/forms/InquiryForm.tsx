import { useEffect, useId, useRef, useState } from 'react';
import { useForm, type FieldError } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { FoldArrow, FoldMark } from '@/components/brand/FoldMark';
import { NxLink } from '@/components/ui/NxLink';
import { FieldWrapper, SelectInput, TextArea, TextInput } from './FormField';
import { FileField } from './FileField';
import { budgetOptions, inquirySchema, timelineOptions, type InquiryFormValues } from './inquirySchema';
import { serviceOptions } from '@/data/services';
import { contactConfig, enquiryConfig } from '@/lib/config';
import { createWhatsAppInquiry } from '@/lib/whatsapp';
import { createEmailInquiry } from '@/lib/email';
import { submitEnquiry } from '@/lib/submitEnquiry';
import { track } from '@/lib/analytics';
import type { InquiryChannel } from '@/lib/inquiry';

interface InquiryFormProps {
  presetService?: string;
  /** Where the form is rendered, for analytics. */
  source?: string;
}

type Outcome = InquiryChannel | 'server';

const outcomeCopy: Record<Outcome, { title: string; text: string }> = {
  server: {
    title: 'Your enquiry has been sent',
    text: 'It has reached our inbox. We will read it and reply to the email address or phone number you gave.',
  },
  whatsapp: {
    title: 'Your message is ready in WhatsApp',
    text: 'We opened a chat with your details filled in. Press send there to reach us.',
  },
  email: {
    title: 'Your message is ready in your email app',
    text: 'We opened a draft with your details filled in. Press send there to reach us.',
  },
};

/**
 * Sends through the server endpoint when one is configured. Otherwise it
 * prepares the message for WhatsApp or email, and says plainly that the visitor
 * still has to press send.
 */
export function InquiryForm({ presetService, source = 'form' }: InquiryFormProps) {
  const uid = useId();
  const id = (field: string) => `${uid}-${field}`;
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const trap = useRef<HTMLInputElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      company: '',
      email: '',
      phone: '',
      service: presetService && serviceOptions.includes(presetService) ? presetService : '',
      budget: '',
      timeline: '',
      message: '',
    },
  });

  useEffect(() => {
    if (outcome) done.current?.focus();
  }, [outcome]);

  const finish = (channel: Outcome, service: string) => {
    track('form_submit', { channel, source, service });
    if (channel === 'whatsapp') track('whatsapp_click', { source: `${source}-form` });
    if (channel === 'email') track('email_click', { source: `${source}-form` });
    setOutcome(channel);
  };

  const handOff = (channel: InquiryChannel) =>
    handleSubmit((values) => {
      setProblem(null);
      const result = channel === 'whatsapp' ? createWhatsAppInquiry(values) : createEmailInquiry(values);
      if (result.handedOff) finish(channel, values.service);
      else setProblem(result.error ?? 'That app could not be opened.');
    });

  const send = handleSubmit(async (values) => {
    setProblem(null);
    const result = await submitEnquiry(values, files, trap.current?.value ?? '', source);
    if (result.ok) finish('server', values.service);
    else setProblem(result.error);
  });

  const { isWhatsAppConfigured: hasWhatsApp, isEmailConfigured: hasEmail } = contactConfig;
  const onSubmit = enquiryConfig.isEnabled ? send : handOff(hasWhatsApp || !hasEmail ? 'whatsapp' : 'email');
  const connected = enquiryConfig.isEnabled || hasWhatsApp || hasEmail;

  const field = (name: keyof InquiryFormValues, error?: FieldError, hint = false) => ({
    id: id(name),
    'aria-invalid': Boolean(error),
    'aria-describedby':
      [hint && `${id(name)}-hint`, error && `${id(name)}-error`].filter(Boolean).join(' ') || undefined,
    ...register(name),
  });

  if (outcome) {
    return (
      <div ref={done} tabIndex={-1} role="status" className="nx-fold nx-unfold bg-mint p-8 outline-none sm:p-10">
        <FoldMark className="w-14 text-[#1F6E55]" />
        <h3 className="mt-6 text-sub">{outcomeCopy[outcome].title}</h3>
        <p className="mt-2 max-w-prose text-ink-muted">{outcomeCopy[outcome].text}</p>
        <Button
          variant="secondary"
          className="mt-7"
          onClick={() => {
            if (outcome === 'server') {
              reset();
              setFiles([]);
            }
            setOutcome(null);
          }}
        >
          {outcome === 'server' ? 'Send another enquiry' : 'Go back to the form'}
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      aria-label="Project enquiry"
      className="flex flex-col gap-4 sm:gap-6"
      onSubmit={onSubmit}
      onFocusCapture={() => {
        if (started.current) return;
        started.current = true;
        track('form_start', { source, service: presetService });
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
        <FieldWrapper id={id('name')} label="Your name" required error={errors.name?.message}>
          <TextInput autoComplete="name" required {...field('name', errors.name)} />
        </FieldWrapper>
        <FieldWrapper id={id('company')} label="Business name" error={errors.company?.message}>
          <TextInput autoComplete="organization" {...field('company', errors.company)} />
        </FieldWrapper>
        <FieldWrapper id={id('email')} label="Email" required error={errors.email?.message}>
          <TextInput type="email" inputMode="email" autoComplete="email" required {...field('email', errors.email)} />
        </FieldWrapper>
        <FieldWrapper id={id('phone')} label="Phone or WhatsApp" required error={errors.phone?.message}>
          <TextInput type="tel" inputMode="tel" autoComplete="tel" required {...field('phone', errors.phone)} />
        </FieldWrapper>
      </div>

      <FieldWrapper id={id('service')} label="What do you need?" required error={errors.service?.message}>
        <SelectInput required defaultValue={presetService ?? ''} {...field('service', errors.service)}>
          <option value="" disabled>
            Choose the closest service
          </option>
          {serviceOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </SelectInput>
      </FieldWrapper>

      <FieldWrapper
        id={id('message')}
        label="About the project"
        required
        error={errors.message?.message}
        hint="What is difficult today, and what should be easier afterwards?"
      >
        <TextArea rows={3} required {...field('message', errors.message, true)} />
      </FieldWrapper>

      <div className="grid grid-cols-2 gap-3 sm:gap-6">
        <FieldWrapper id={id('budget')} label="Budget">
          <SelectInput {...field('budget')}>
            <option value="">Prefer not to say</option>
            {budgetOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </SelectInput>
        </FieldWrapper>
        <FieldWrapper id={id('timeline')} label="Timeline">
          <SelectInput {...field('timeline')}>
            <option value="">Not decided yet</option>
            {timelineOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </SelectInput>
        </FieldWrapper>
      </div>

      {enquiryConfig.isEnabled ? (
        <FileField
          files={files}
          error={fileError}
          onChange={(next, error) => {
            setFiles(next);
            setFileError(error);
          }}
        />
      ) : null}

      {/* Left empty by people, filled by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input ref={trap} type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {problem ? (
        <p role="alert" className="border-l-4 border-[#b3261e] bg-[#fdeceb] px-4 py-3 font-medium text-[#8a1a14]">
          {problem}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row">
        {enquiryConfig.isEnabled ? (
          <Button type="submit" size="lg" disabled={isSubmitting} aria-busy={isSubmitting}>
            {isSubmitting ? 'Sending…' : 'Send enquiry'}
            <FoldArrow />
          </Button>
        ) : null}
        {hasWhatsApp ? (
          <Button
            type={enquiryConfig.isEnabled ? 'button' : 'submit'}
            size="lg"
            variant={enquiryConfig.isEnabled ? 'secondary' : 'whatsapp'}
            onClick={enquiryConfig.isEnabled ? handOff('whatsapp') : undefined}
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Send on WhatsApp
          </Button>
        ) : null}
        {hasEmail && !enquiryConfig.isEnabled ? (
          <Button type={hasWhatsApp ? 'button' : 'submit'} size="lg" variant="secondary" onClick={hasWhatsApp ? handOff('email') : undefined}>
            <Mail className="h-5 w-5" aria-hidden="true" />
            Send by email
          </Button>
        ) : null}
        {connected ? null : (
          <Button type="submit" size="lg" disabled>
            Enquiries open soon
          </Button>
        )}
      </div>

      <p className="text-[0.9375rem] text-ink-muted">
        {enquiryConfig.isEnabled
          ? 'We use these details only to answer your enquiry. '
          : 'This site does not store your details. They go straight into a message that you send yourself. '}
        <NxLink to="/privacy-policy" className="nx-link">
          Privacy policy
        </NxLink>
      </p>
    </form>
  );
}
