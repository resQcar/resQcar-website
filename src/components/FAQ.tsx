import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    question: "How quickly can I get help?",
    answer: "Our average response time is under 15 minutes in major cities. Once you submit a request, nearby mechanics are instantly notified, and the closest available one will accept your request within minutes.",
  },
  {
    question: "Are the mechanics verified and trustworthy?",
    answer: "Yes! All mechanics on our platform undergo thorough background checks, certification verification, and skill assessments. We also maintain a rating system where customers review each service, ensuring quality standards are maintained.",
  },
  {
    question: "What areas do you cover in Sri Lanka?",
    answer: "We currently cover all major cities including Colombo, Kandy, Galle, Jaffna, and surrounding suburbs. We're continuously expanding to rural areas and plan to offer nationwide coverage by the end of the year.",
  },
  {
    question: "How much does the service cost?",
    answer: "Pricing varies based on the service type and location. You'll see transparent pricing before confirming any service. There are no hidden charges, and you can view the cost breakdown in the app. Emergency services and towing have standard rates that are clearly displayed.",
  },
  {
    question: "What payment methods are accepted?",
    answer: "We accept cash, mobile payments (iPay, eZ Cash, mCash), credit/debit cards, and digital wallet payments. All transactions are secure and you'll receive a digital receipt after each service.",
  },
  {
    question: "Can I request specific spare parts?",
    answer: "Absolutely! Through the app, you can request specific spare parts, and we'll connect you with suppliers who can deliver them. You can also ask the mechanic to bring commonly needed parts when they come to assist you.",
  },
  {
    question: "What if I'm not satisfied with the service?",
    answer: "Customer satisfaction is our priority. If you're not happy with the service, you can report it through the app. Our support team will investigate and take appropriate action. We also have a money-back guarantee for verified service quality issues.",
  },
  {
    question: "Is the app available 24/7?",
    answer: "Yes! Our platform operates 24 hours a day, 7 days a week. Whether it's a weekday morning or a weekend night, you can request assistance anytime. We have mechanics available round the clock for emergency situations.",
  },
];

const FAQ = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Everything you need to know about our service
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card rounded-2xl px-8 shadow-card hover:shadow-hover transition-all duration-300 border-none"
            >
              <AccordionTrigger className="text-left text-lg font-semibold text-foreground hover:text-primary transition-colors py-6 hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Still have questions CTA */}
        <div className="mt-12 text-center p-8 bg-muted/50 rounded-2xl">
          <h3 className="text-2xl font-bold mb-2 text-foreground">Still have questions?</h3>
          <p className="text-muted-foreground mb-6">
            Our support team is here to help you 24/7
          </p>
          <Button size="lg" className="shadow-lg hover:shadow-xl">
            Contact Support
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
