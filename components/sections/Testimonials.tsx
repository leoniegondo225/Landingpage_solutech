import SectionHeading from "@/components/ui/SectionHeading";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { testimonials } from "@/lib/data/testimonials";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-section-padding px-margin-mobile md:px-gutter bg-background scroll-mt-20"
    >
      <div className="max-w-container-max mx-auto">
        <SectionHeading
          index="04"
          eyebrow="Témoignages"
          title="Ce que disent nos étudiants"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
