import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { useForm, ValidationError } from '@formspree/react';
import {
  AiOutlineMail,
  AiOutlineUser,
  AiOutlinePhone,
  AiOutlineCheck,
  AiOutlineCopy,
  AiOutlineSend,
} from 'react-icons/ai';
import { BsWhatsapp, BsGeoAlt, BsClockHistory, BsLightningChargeFill } from 'react-icons/bs';

const MIN_MESSAGE_LENGTH = 10;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const quickTopics = [
  {
    id: 'freelance',
    label: 'Freelance Project',
    subject: 'Inquiry about a Freelance Project',
    text: 'Hi Ratul, I have a web project and would love to discuss scope, timeline, and budget.',
  },
  {
    id: 'job',
    label: 'Job Opportunity',
    subject: 'Full-Time / Contract Developer Role',
    text: 'Hi Ratul, we have a frontend/MERN developer role that matches your experience.',
  },
  {
    id: 'collab',
    label: 'Tech Collaboration',
    subject: 'Open Source / Tech Collaboration',
    text: 'Hey Ratul, I saw your work on GitHub and wanted to discuss collaborating on a project.',
  },
  {
    id: 'inquiry',
    label: 'Quick Inquiry',
    subject: 'General Inquiry',
    text: 'Hello Md. Al Saef Ratul, I checked out your portfolio and wanted to connect with you.',
  },
];

const MailBox = ({ isStandalone = false }) => {
  const [state, handleFormspreeSubmit, resetFormspree] = useForm('xleynpgl');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [selectedTopicId, setSelectedTopicId] = useState(null);
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const [copiedField, setCopiedField] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const getErrors = (data) => {
    const errors = {};
    if (!data.name.trim()) {
      errors.name = 'Please enter your name.';
    }
    if (!data.email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(data.email.trim())) {
      errors.email = 'Enter a valid email address (e.g. you@example.com).';
    }
    if (data.message.trim().length < MIN_MESSAGE_LENGTH) {
      errors.message = `Please enter at least ${MIN_MESSAGE_LENGTH} characters.`;
    }
    return errors;
  };

  const errors = getErrors(formData);
  const showNameError = (touched.name || submitAttempted) && Boolean(errors.name);
  const showEmailError = (touched.email || submitAttempted) && Boolean(errors.email);
  const showMessageError = (touched.message || submitAttempted) && Boolean(errors.message);
  const isMessageMinMet = formData.message.trim().length >= MIN_MESSAGE_LENGTH;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleTopicClick = (topic) => {
    const prevTopic = quickTopics.find((t) => t.id === selectedTopicId);
    setSelectedTopicId(topic.id);
    setFormData((prev) => {
      const isUntouchedOrTemplate =
        !prev.message.trim() || (prevTopic && prev.message === prevTopic.text);
      return {
        ...prev,
        subject: topic.subject,
        message: isUntouchedOrTemplate ? topic.text : prev.message,
      };
    });
  };

  const copyToClipboard = async (text, type, label) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // Clipboard API may be unavailable in restricted contexts; still surface feedback if copied
    }
    setCopiedField(type);
    setToastMessage(`${label} copied!`);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setCopiedField(null);
      setToastMessage('');
    }, 1500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitAttempted(true);
    setTouched({ name: true, email: true, message: true });

    if (errors.name) {
      nameRef.current?.focus();
      return;
    }
    if (errors.email) {
      emailRef.current?.focus();
      return;
    }
    if (errors.message) {
      messageRef.current?.focus();
      return;
    }

    handleFormspreeSubmit(e);
  };

  const handleReset = () => {
    resetFormspree();
    setFormData({ name: '', email: '', subject: '', message: '' });
    setSelectedTopicId(null);
    setTouched({ name: false, email: false, message: false });
    setSubmitAttempted(false);
  };

  const isSuccess = state.succeeded;

  return (
    <section
      id="contact"
      className={`relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 ${
        isStandalone ? 'py-12 md:py-16' : 'py-12 md:py-16'
      }`}
    >
      {/* Copied feedback toast (1.5s) */}
      <div aria-live="polite" className="fixed bottom-6 right-6 z-50 pointer-events-none">
        {toastMessage && (
          <div
            role="status"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#161424] border border-[var(--color-primary)]/60 text-white text-sm font-semibold shadow-2xl"
          >
            <AiOutlineCheck className="text-emerald-400" size={18} aria-hidden="true" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>

      {/* Prominent < 24 Hours Response Time Trust Signal */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-[var(--color-primary)]/15 border border-[var(--color-primary)]/40 text-white text-sm sm:text-base font-semibold mb-4">
          <BsClockHistory className="text-[var(--color-primary)]" size={18} aria-hidden="true" />
          <span>
            Average Response Time: <strong className="text-[var(--color-primary)]">&lt; 24 Hours</strong>
          </span>
        </div>

        <h2 className="text-2xl md:text-4xl font-bold text-white tracking-wide">
          Send Me A <span className="text-[var(--color-primary)]">Message</span>
        </h2>
        <p className="text-gray-300 text-base mt-2 max-w-2xl mx-auto">
          Have a project, role, or collaboration in mind? Drop a message below or reach out directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Direct Contact Card */}
        <div className="lg:col-span-5 bg-white/[0.04] border border-white/10 rounded-2xl p-6 sm:p-7 shadow-xl">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <BsLightningChargeFill className="text-[var(--color-primary)]" aria-hidden="true" />
            <span>Quick Contact Info</span>
          </h3>
          <p className="text-gray-300 text-sm mt-1.5">
            Prefer direct communication? Copy my email or phone, or start a WhatsApp chat.
          </p>

          <div className="mt-5 space-y-3.5">
            {/* Email Card with 1-Click Copy */}
            <div className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-[var(--color-primary)]/40 transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 rounded-lg bg-[var(--color-primary)]/15 text-[var(--color-primary)] shrink-0">
                  <AiOutlineMail size={20} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs text-gray-300 block">Email Address</span>
                  <a
                    href="mailto:saef.ratul@gmail.com"
                    className="text-sm font-semibold text-white truncate block hover:text-[var(--color-primary)] transition-colors"
                  >
                    saef.ratul@gmail.com
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyToClipboard('saef.ratul@gmail.com', 'email', 'Email')}
                className="inline-flex items-center justify-center gap-1 min-w-[44px] min-h-[44px] px-2.5 rounded-lg bg-white/10 hover:bg-[var(--color-primary)]/20 text-gray-200 hover:text-white transition-colors shrink-0 text-xs font-semibold"
                aria-label="Copy Email Address"
              >
                {copiedField === 'email' ? (
                  <>
                    <AiOutlineCheck className="text-emerald-400" size={16} aria-hidden="true" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <AiOutlineCopy size={17} aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Phone Card with 1-Click Copy */}
            <div className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-[var(--color-primary)]/40 transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 rounded-lg bg-[var(--color-primary)]/15 text-[var(--color-primary)] shrink-0">
                  <AiOutlinePhone size={20} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs text-gray-300 block">Direct Phone / WhatsApp</span>
                  <a
                    href="tel:+8801867781018"
                    className="text-sm font-semibold text-white truncate block hover:text-[var(--color-primary)] transition-colors"
                  >
                    +880 1867-781018
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyToClipboard('+8801867781018', 'phone', 'Phone number')}
                className="inline-flex items-center justify-center gap-1 min-w-[44px] min-h-[44px] px-2.5 rounded-lg bg-white/10 hover:bg-[var(--color-primary)]/20 text-gray-200 hover:text-white transition-colors shrink-0 text-xs font-semibold"
                aria-label="Copy Phone Number"
              >
                {copiedField === 'phone' ? (
                  <>
                    <AiOutlineCheck className="text-emerald-400" size={16} aria-hidden="true" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <AiOutlineCopy size={17} aria-hidden="true" />
                )}
              </button>
            </div>

            {/* WhatsApp Direct Chat Button */}
            <a
              href="https://wa.me/8801867781018?text=Hello%20Ratul,%20I%20am%20reaching%20out%20from%20your%20portfolio!"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl bg-emerald-700/30 hover:bg-emerald-700/45 border border-emerald-400/40 text-emerald-200 hover:text-white font-semibold text-sm transition-colors"
            >
              <BsWhatsapp size={18} aria-hidden="true" />
              <span>Message Directly on WhatsApp</span>
            </a>
          </div>

          <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-300">
            <div className="flex items-center gap-2">
              <BsGeoAlt className="text-[var(--color-primary)] shrink-0" size={15} aria-hidden="true" />
              <span>Dhaka, Bangladesh (Remote)</span>
            </div>
            <div className="flex items-center gap-2">
              <BsClockHistory className="text-[var(--color-primary)] shrink-0" size={15} aria-hidden="true" />
              <span>Response: &lt; 24 Hours</span>
            </div>
          </div>
        </div>

        {/* Interactive Mail Form */}
        <div className="lg:col-span-7 bg-white/[0.04] border border-white/10 rounded-2xl p-6 sm:p-7 shadow-xl">
          {/* Quick Topic Starters with clearly visible selected state */}
          {!isSuccess && (
            <div className="mb-6">
              <p className="text-xs text-gray-300 uppercase tracking-wider font-semibold mb-3">
                Quick Topic Starters (Select to pre-fill)
              </p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Quick topic starters">
                {quickTopics.map((topic) => {
                  const isSelected = selectedTopicId === topic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleTopicClick(topic)}
                      className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors inline-flex items-center gap-1.5 border ${
                        isSelected
                          ? 'bg-[var(--color-accent-solid)] text-white border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/40 font-semibold'
                          : 'bg-white/5 hover:bg-white/10 border-white/15 text-gray-200'
                      }`}
                    >
                      {isSelected && <AiOutlineCheck size={14} aria-hidden="true" />}
                      <span>{topic.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {isSuccess ? (
            <div className="py-10 px-4 text-center space-y-4 animate-fade-up" role="status">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center border border-emerald-500/40 text-3xl">
                <AiOutlineCheck aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-white">Thank You! Message Sent</h3>
              <p className="text-gray-200 text-sm sm:text-base max-w-md mx-auto">
                Thanks for reaching out, <strong className="text-white">{formData.name || 'Friend'}</strong>. I received your message and will reply to <strong className="text-white">{formData.email}</strong> within 24 hours.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[44px] px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-colors"
                >
                  Send Another Message
                </button>
                <a
                  href={`mailto:saef.ratul@gmail.com?subject=${encodeURIComponent(
                    formData.subject || 'Portfolio Inquiry'
                  )}&body=${encodeURIComponent(formData.message)}`}
                  className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 rounded-xl bg-[var(--color-accent-solid)] hover:bg-[var(--color-accent-solid-hover)] text-white font-semibold text-sm transition-colors"
                >
                  Open in Mail App
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label htmlFor="user_name" className="block text-xs text-gray-200 font-medium mb-1.5">
                    Your Name <span className="text-[var(--color-primary)]" aria-hidden="true">*</span>
                  </label>
                  <div className="relative">
                    <AiOutlineUser
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none"
                      size={18}
                      aria-hidden="true"
                    />
                    <input
                      ref={nameRef}
                      id="user_name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={() => handleBlur('name')}
                      aria-invalid={showNameError ? 'true' : 'false'}
                      aria-describedby={showNameError ? 'name-error' : undefined}
                      placeholder="John Doe"
                      className={`form-control w-full min-h-[48px] bg-white/5 border rounded-xl pl-10 pr-4 py-2.5 text-base sm:text-sm text-white placeholder-gray-400 transition-colors ${
                        showNameError
                          ? 'border-red-400 bg-red-500/10'
                          : 'border-white/15 focus:border-[var(--color-primary)]'
                      }`}
                    />
                  </div>
                  {showNameError && (
                    <p id="name-error" role="alert" className="text-xs text-red-300 mt-1.5">
                      {errors.name}
                    </p>
                  )}
                  <ValidationError prefix="Name" field="name" errors={state.errors} className="text-xs text-red-300 mt-1" />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="user_email" className="block text-xs text-gray-200 font-medium mb-1.5">
                    Your Email Address <span className="text-[var(--color-primary)]" aria-hidden="true">*</span>
                  </label>
                  <div className="relative">
                    <AiOutlineMail
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none"
                      size={18}
                      aria-hidden="true"
                    />
                    <input
                      ref={emailRef}
                      id="user_email"
                      name="email"
                      type="email"
                      inputMode="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={() => handleBlur('email')}
                      aria-invalid={showEmailError ? 'true' : 'false'}
                      aria-describedby={showEmailError ? 'email-error' : undefined}
                      placeholder="john@example.com"
                      className={`form-control w-full min-h-[48px] bg-white/5 border rounded-xl pl-10 pr-4 py-2.5 text-base sm:text-sm text-white placeholder-gray-400 transition-colors ${
                        showEmailError
                          ? 'border-red-400 bg-red-500/10'
                          : 'border-white/15 focus:border-[var(--color-primary)]'
                      }`}
                    />
                  </div>
                  {showEmailError && (
                    <p id="email-error" role="alert" className="text-xs text-red-300 mt-1.5">
                      {errors.email}
                    </p>
                  )}
                  <ValidationError prefix="Email" field="email" errors={state.errors} className="text-xs text-red-300 mt-1" />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="mail_subject" className="block text-xs text-gray-200 font-medium mb-1.5">
                  Subject
                </label>
                <input
                  id="mail_subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project Inquiry / Job Opportunity..."
                  className="w-full min-h-[48px] bg-white/5 border border-white/15 focus:border-[var(--color-primary)] rounded-xl px-4 py-2.5 text-base sm:text-sm text-white placeholder-gray-400 transition-colors"
                />
              </div>

              {/* Message Area with minimum 10-character counter */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label htmlFor="mail_message" className="text-xs text-gray-200 font-medium">
                    Your Message <span className="text-[var(--color-primary)]" aria-hidden="true">*</span>
                  </label>
                  <span
                    className={`text-xs font-medium ${
                      isMessageMinMet ? 'text-emerald-300' : 'text-gray-300'
                    }`}
                  >
                    {formData.message.trim().length} / {MIN_MESSAGE_LENGTH} min characters
                  </span>
                </div>
                <textarea
                  ref={messageRef}
                  id="mail_message"
                  name="message"
                  required
                  minLength={MIN_MESSAGE_LENGTH}
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={() => handleBlur('message')}
                  aria-invalid={showMessageError ? 'true' : 'false'}
                  aria-describedby={showMessageError ? 'message-error' : undefined}
                  placeholder="Write your project details, timeline, questions, or just say hi..."
                  className={`form-control w-full bg-white/5 border rounded-xl p-3.5 text-base sm:text-sm text-white placeholder-gray-400 transition-colors ${
                    showMessageError
                      ? 'border-red-400 bg-red-500/10'
                      : 'border-white/15 focus:border-[var(--color-primary)]'
                  }`}
                />
                {showMessageError && (
                  <p id="message-error" role="alert" className="text-xs text-red-300 mt-1.5">
                    {errors.message}
                  </p>
                )}
                <ValidationError prefix="Message" field="message" errors={state.errors} className="text-xs text-red-300 mt-1" />
              </div>

              {/* Submit Button — disabled until minimum character count is met */}
              <button
                type="submit"
                disabled={!isMessageMinMet || state.submitting}
                className="w-full min-h-[48px] flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-[var(--color-accent-solid)] hover:bg-[var(--color-accent-solid-hover)] text-white font-semibold text-sm sm:text-base transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {state.submitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Sending Mail...</span>
                  </>
                ) : (
                  <>
                    <AiOutlineSend size={17} aria-hidden="true" />
                    <span>Send Mail Now</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

MailBox.propTypes = {
  isStandalone: PropTypes.bool,
};

export default MailBox;
