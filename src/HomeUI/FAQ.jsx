import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import "../Homestyle/FAQ.css";

const FAQS = [
  {
    q: "Do you charge any processing fee for student counselling?",
    a: "No! We offer zero processing fee counselling and personalized university shortlisting so students and families can explore their options with complete transparency.",
  },
  {
    q: "Which countries can I apply to through It's Time to Fly Overseas?",
    a: "We guide students and professionals for top international destinations including the USA, UK, Canada, Australia, Germany, Ireland, New Zealand, and France.",
  },
  {
    q: "What documents are needed to start my study abroad application?",
    a: "Typically you need your academic transcripts, passport copy, English proficiency test score (IELTS/PTE/TOEFL if available), updated resume, and a Statement of Purpose. We share a complete customized checklist during your free counselling session.",
  },
  {
    q: "Do you help with IELTS preparation and education loans?",
    a: "Yes. We assist with test preparation guidance for IELTS, PTE, and TOEFL, as well as documentation checklists and coordination for education loans.",
  },
  {
    q: "How can I book a free counselling session?",
    a: "You can visit our office in Macherla, call or WhatsApp us on +91 9642018657 or +91 9866289853, email itstimetoflyoverseas02@gmail.com, or submit the form on our Contact page.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        <div className="faq-header">
          <span className="faq-eyebrow">
            <HelpCircle size={14} strokeWidth={2.3} />
            <span>Got Questions?</span>
          </span>
          <h2 className="faq-title">
            Frequently Asked{" "}
            <span className="faq-title-accent">Questions</span>
          </h2>
          <p className="faq-subtitle">
            Quick answers to common questions from students and parents before
            beginning their overseas journey.
          </p>
        </div>

        <div className="faq-list">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                className={`faq-item ${isOpen ? "is-open" : ""}`}
                key={item.q}
              >
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <span className="faq-chevron" aria-hidden="true">
                    <ChevronDown size={20} strokeWidth={2.3} />
                  </span>
                </button>
                <div className="faq-answer-wrap">
                  <p className="faq-answer">{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
