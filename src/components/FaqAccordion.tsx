import React from 'react';
import { ChevronDown } from 'lucide-react';

export interface AccordionItem {
  id?: string;
  question: string;
  answer: string;
}

export function FaqAccordion({
  items,
  labelId,
  ariaLabel,
}: {
  items: AccordionItem[];
  labelId?: string;
  ariaLabel?: string;
}) {
  return (
    <div
      className="faq-list"
      role="region"
      aria-labelledby={labelId}
      aria-label={labelId ? undefined : ariaLabel || 'Frequently asked questions'}
    >
      {items.map((item, idx) => (
        <details key={item.id || `faq-${idx}`} className="faq-item">
          <summary className="faq-summary">
            <ChevronDown className="faq-chevron" aria-hidden="true" />
            <span>{item.question}</span>
          </summary>
          <div className="faq-answer">
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
