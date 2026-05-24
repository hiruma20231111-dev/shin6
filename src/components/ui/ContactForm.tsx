'use client';

import { useState, type FormEvent } from 'react';

type ContactFormProps = {
  /** 送信成功メッセージ等で士業名を出すために使用 */
  professionLabel: string;
};

/**
 * 問い合わせフォーム（モック）。
 * 送信処理のバックエンドは仕様外のため、コンソール出力と画面上の
 * サンクスメッセージ表示にとどめる。
 */
export function ContactForm({ professionLabel }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    // モック仕様：実送信はせずコンソール出力のみ
    // eslint-disable-next-line no-console
    console.log('[mock submit]', { profession: professionLabel, ...payload });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-lg border border-primary-light/40 bg-primary-soft px-6 py-10 text-center">
        <p className="font-serif text-xl text-primary">お問い合わせありがとうございました</p>
        <p className="mt-3 text-sm text-ink-soft">
          {professionLabel}担当より、2営業日以内にご返信いたします。
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm text-primary underline-offset-4 hover:underline"
        >
          別のお問い合わせを送信する
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <FormField label="お名前" name="name" required>
        <input
          type="text"
          name="name"
          required
          autoComplete="name"
          placeholder="例：山田 太郎"
          className="form-input"
        />
      </FormField>
      <FormField label="会社名・屋号" name="company">
        <input
          type="text"
          name="company"
          autoComplete="organization"
          placeholder="例：株式会社サンプル"
          className="form-input"
        />
      </FormField>
      <div className="grid gap-5 md:grid-cols-2">
        <FormField label="メールアドレス" name="email" required>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="example@mail.com"
            className="form-input"
          />
        </FormField>
        <FormField label="電話番号" name="tel">
          <input
            type="tel"
            name="tel"
            autoComplete="tel"
            placeholder="03-0000-0000"
            className="form-input"
          />
        </FormField>
      </div>
      <FormField label="ご相談内容" name="message" required>
        <textarea
          name="message"
          required
          rows={6}
          placeholder="ご相談の概要をお書きください。"
          className="form-input resize-none"
        />
      </FormField>
      <label className="flex items-start gap-3 text-sm text-ink-soft">
        <input type="checkbox" name="agreement" required className="mt-1 h-4 w-4 accent-[var(--color-primary)]" />
        <span>個人情報保護方針に同意のうえ送信します。</span>
      </label>
      <button
        type="submit"
        className="w-full rounded-md bg-primary px-6 py-4 text-base font-medium text-white shadow-sm transition-colors hover:bg-primary-dark"
      >
        この内容で送信する
      </button>
    </form>
  );
}

function FormField({
  label,
  name,
  required = false,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="flex items-center gap-2 text-sm font-medium text-ink">
        {label}
        {required && (
          <span className="rounded-sm bg-accent/10 px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-accent">
            必須
          </span>
        )}
      </label>
      {children}
    </div>
  );
}
