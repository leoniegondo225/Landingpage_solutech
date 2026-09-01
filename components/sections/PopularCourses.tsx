import CourseCard from "@/components/ui/CourseCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { courses } from "@/lib/data/courses";

export default function PopularCourses() {
  return (
    <section
      id="courses"
      className="py-section-padding px-margin-mobile md:px-gutter bg-surface-dim scroll-mt-20"
    >
      <div className="max-w-container-max mx-auto">
        <SectionHeading
          index="02"
          eyebrow="Catalogue"
          title="Nos cours populaires"
          description="Découvrez nos modules les plus consultés, conçus par des experts de l'industrie."
        />

        {/* Grille sur desktop, scroll horizontal avec snap sur mobile */}
        <div className="flex overflow-x-auto gap-px pb-4 -mx-margin-mobile px-margin-mobile snap-x md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 md:overflow-visible md:mx-0 md:px-0 md:pb-0 md:snap-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {courses.map((course) => (
            <div key={course.slug} className="min-w-[280px] md:min-w-0 snap-start">
              <CourseCard course={course} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
