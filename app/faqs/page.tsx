import { Metadata } from 'next';
import { Accordion } from '@/components/ui/Accordion';
import { FAQItem } from '@/types';

export const metadata: Metadata = {
  title: 'FAQs',
  description: 'Frequently asked questions about ordering, delivery, and custom kit from PSW.',
};

const faqs: FAQItem[] = [
  {
    question: 'How do I place an order for my club?',
    answer: 'Contact Us on our provided whatsApp number.',
  },
  {
    question: 'Can I order custom kit with our club logo?',
    answer: 'Absolutely! You can contact us with your Logo and other requirements.',
  },
  {
    question: 'What is the minimum order quantity?',
    answer: 'There are no minimum order quantities for stocked items. For custom/bespoke orders, the minimum is typically 10 units per design.',
  },
  {
    question: 'What sizes are available?',
    answer: 'Most items are available from XS to XXL. Junior sizes are also available for many products. Check individual product pages for specific size availability and refer to our Size Guide for measurements.',
  },
  {
    question: 'Can I set up a shop for my club?',
    answer: 'Yes we are working on it, It will be available in future',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'Westurn Union Pay and other secure payment methods.',
  },
];

export default function FAQsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="font-[var(--font-heading)] text-4xl md:text-5xl font-bold text-primary uppercase">FAQs</h1>
        <p className="text-muted mt-3">Everything you need to know about ordering with PSW.</p>
      </div>
      <Accordion items={faqs} />
    </div>
  );
}
