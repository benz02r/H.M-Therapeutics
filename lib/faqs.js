export const faqs = [
    {
        question: "How long is each session?",
        answer: "All initial consultations are an hour. This gives us time to properly understand your history, assess you and begin treatment.",
    },
    {
        question: "How often should I book treatments?",
        answer: "This depends on your individual needs and goals. For maintenance and nervous system health, how often you should have treatment is discussed with your therapist so your plan fits you and your lifestyle.",
    },
    {
        question: "Will it hurt?",
        answer: "We work with you, not just on you, so your comfort is our main priority. Pressure is always adjusted to what feels right for you and you can give feedback at any point during your session.",
    },
    {
        question: "How do I book?",
        answer: "We would love to get you seen as soon as we can! Let's start with a free, no obligation discovery call with your therapist, and then get you booked in for your initial consultation.",
    },
    {
        question: "Do I need to pay a deposit?",
        answer: "Yes. All bookings require a deposit, which will be deducted from your final total.",
    },
    {
        question: "Can I change my appointment?",
        answer: "Yes, you can reschedule your appointment as long as you provide at least 24 hours notice. Please contact us via phone or email to arrange a new time.",
    },
    {
        question: "What should I bring to my appointment?",
        answer: "Just yourself! We provide everything needed for your treatment. Please wear or bring comfortable clothing and make sure your consultation form is completed before arrival.",
    },
];

export const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
};
