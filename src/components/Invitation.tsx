import { useState, type FormEvent } from 'react';
import { INVITATION_CONTENT } from '../data/content';

interface FormValues {
  readonly name: string;
  readonly business: string;
  readonly budget: string;
  readonly message: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  business: '',
  budget: INVITATION_CONTENT.form.budgetOptions[1] ?? INVITATION_CONTENT.form.budgetOptions[0],
  message: '',
};

export function Invitation() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [error, setError] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    if (!values.name.trim() || !values.business.trim() || !values.message.trim()) {
      setError(INVITATION_CONTENT.form.validationError);
      return;
    }

    setError('');
    setIsSubmitted(true);
  };

  const handleReset = (): void => {
    setValues(INITIAL_VALUES);
    setError('');
    setIsSubmitted(false);
  };

  return (
    <section
      id="invitation"
      className="relative border-t border-[#F2EDE4]/10 bg-[#0A0A0A] py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-16">
          {/* Editorial CTA & Direct Channels */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex items-center gap-3 text-xs text-[#C8A96A]">
                <span className="h-px w-8 bg-[#C8A96A]/60" aria-hidden="true" />
                <span>{INVITATION_CONTENT.kicker}</span>
              </div>

              <h2 className="mt-5 text-balance text-4xl font-light leading-[1.18] tracking-tight text-[#F2EDE4] sm:text-5xl md:text-6xl">
                {INVITATION_CONTENT.heading}
              </h2>

              <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-[#8A857C] md:text-lg">
                {INVITATION_CONTENT.description}
              </p>
            </div>

            <div className="mt-12 border-t border-[#F2EDE4]/10 pt-8">
              <span className="block text-xs font-light text-[#8A857C]">
                {INVITATION_CONTENT.channelsLabel}
              </span>

              <div className="mt-5 flex flex-wrap gap-4">
                {INVITATION_CONTENT.channels.map((channel) => (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target={channel.id === 'email' ? undefined : '_blank'}
                    rel={channel.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="group flex min-h-[44px] items-center gap-4 border border-[#F2EDE4]/15 px-5 py-3 transition-colors duration-200 hover:border-[#C8A96A] focus-visible:outline-1 focus-visible:outline-[#C8A96A]"
                  >
                    <span className="text-sm font-light text-[#F2EDE4] transition-colors group-hover:text-[#C8A96A]">
                      {channel.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-3 w-px bg-[#F2EDE4]/15 transition-colors group-hover:bg-[#C8A96A]/50"
                    />
                    <span className="font-latin text-xs tracking-wide text-[#8A857C] transition-colors group-hover:text-[#F2EDE4]">
                      {channel.handle}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Minimal UI-only Inquiry Form */}
          <div className="border border-[#F2EDE4]/12 bg-[#111110]/60 p-6 sm:p-8 md:p-10 lg:col-span-6">
            {isSubmitted ? (
              <div className="flex min-h-[380px] flex-col items-start justify-center gap-6">
                <span className="h-px w-12 bg-[#C8A96A]" aria-hidden="true" />
                <h3 className="text-2xl font-light text-[#F2EDE4] md:text-3xl">
                  {INVITATION_CONTENT.form.successTitle}
                </h3>
                <p className="max-w-md text-sm font-light leading-relaxed text-[#8A857C] md:text-base">
                  {INVITATION_CONTENT.form.successMessage}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-2 min-h-[44px] border border-[#C8A96A]/60 px-6 py-2.5 text-sm font-light text-[#F2EDE4] transition-colors duration-200 hover:bg-[#C8A96A] hover:text-[#0A0A0A]"
                >
                  {INVITATION_CONTENT.form.resetLabel}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                <div className="border-b border-[#F2EDE4]/10 pb-4">
                  <h3 className="text-lg font-light text-[#F2EDE4]">
                    {INVITATION_CONTENT.form.title}
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <label className="flex flex-col gap-2">
                    <span className="text-xs font-light text-[#8A857C]">
                      {INVITATION_CONTENT.form.nameLabel}
                    </span>
                    <input
                      type="text"
                      value={values.name}
                      onChange={(event) =>
                        setValues((prev) => ({ ...prev, name: event.target.value }))
                      }
                      placeholder={INVITATION_CONTENT.form.namePlaceholder}
                      className="min-h-[44px] border-b border-[#F2EDE4]/20 bg-transparent px-1 py-2 text-sm font-light text-[#F2EDE4] placeholder:text-[#8A857C]/50 focus:border-[#C8A96A] focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="text-xs font-light text-[#8A857C]">
                      {INVITATION_CONTENT.form.businessLabel}
                    </span>
                    <input
                      type="text"
                      value={values.business}
                      onChange={(event) =>
                        setValues((prev) => ({ ...prev, business: event.target.value }))
                      }
                      placeholder={INVITATION_CONTENT.form.businessPlaceholder}
                      className="min-h-[44px] border-b border-[#F2EDE4]/20 bg-transparent px-1 py-2 text-sm font-light text-[#F2EDE4] placeholder:text-[#8A857C]/50 focus:border-[#C8A96A] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="text-xs font-light text-[#8A857C]">
                    {INVITATION_CONTENT.form.budgetLabel}
                  </span>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {INVITATION_CONTENT.form.budgetOptions.map((option) => {
                      const isSelected = values.budget === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setValues((prev) => ({ ...prev, budget: option }))}
                          aria-pressed={isSelected}
                          className={`min-h-[42px] border px-4 py-2 text-right text-xs font-light transition-colors duration-200 ${
                            isSelected
                              ? 'border-[#C8A96A] bg-[#C8A96A]/10 text-[#F2EDE4]'
                              : 'border-[#F2EDE4]/12 text-[#8A857C] hover:border-[#F2EDE4]/30 hover:text-[#F2EDE4]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="text-xs font-light text-[#8A857C]">
                    {INVITATION_CONTENT.form.messageLabel}
                  </span>
                  <textarea
                    rows={3}
                    value={values.message}
                    onChange={(event) =>
                      setValues((prev) => ({ ...prev, message: event.target.value }))
                    }
                    placeholder={INVITATION_CONTENT.form.messagePlaceholder}
                    className="resize-none border-b border-[#F2EDE4]/20 bg-transparent px-1 py-2 text-sm font-light leading-relaxed text-[#F2EDE4] placeholder:text-[#8A857C]/50 focus:border-[#C8A96A] focus:outline-none"
                  />
                </label>

                {error && (
                  <p role="alert" className="text-xs font-light text-[#C8A96A]">
                    {error}
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="min-h-[46px] w-full border border-[#C8A96A] bg-[#C8A96A] px-8 py-3 text-sm font-medium text-[#0A0A0A] transition-colors duration-200 hover:bg-transparent hover:text-[#C8A96A] sm:w-auto"
                  >
                    {INVITATION_CONTENT.form.submitLabel}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
