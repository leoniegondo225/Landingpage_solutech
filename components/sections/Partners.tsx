import { partners } from "@/lib/data/nav";

export default function Partners() {
  return (
    <div className="bg-background py-8">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
        {partners.map((partner) => (
          <span
            key={partner}
            className="text-xs uppercase tracking-wider text-muted font-medium"
          >
            {partner}
          </span>
        ))}
      </div>
    </div>
  );
}
