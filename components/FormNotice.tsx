import React from 'react';
import Button from './Button';
import { Check } from 'lucide-react';

interface FormNoticeProps {
  title: string;
  text: string;
  actionLabel: string;
  onAction: () => void;
}

/** Shown in place of a form once it has been sent. */
export default function FormNotice({ title, text, actionLabel, onAction }: FormNoticeProps) {
  return (
    <div role="status" className="relative flex flex-col items-center py-14 text-center">
      <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-white text-black">
        <Check size={26} strokeWidth={2.4} />
      </span>
      <h3 className="mb-3 font-display text-2xl font-semibold tracking-tight text-white">{title}</h3>
      <p className="mb-8 max-w-md text-base leading-relaxed text-text-2">{text}</p>
      <Button onClick={onAction} variant="secondary">
        {actionLabel}
      </Button>
    </div>
  );
}
