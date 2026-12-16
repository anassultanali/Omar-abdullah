import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import Gallery from "../components/Gallery";


export const Projects = () => {
  return (
    <section id="projects" className="py-10 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            مشاريع 
            <span className=" italic font-normal text-white">
              {" "}
              تصنع الأثر
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            مختارات من أحدث أعمالي، بدءاً من الهويات البصرية المتكاملة وحتى الحملات الإعلانية المبتكرة التي تحقق نتائج ملموسة.
          </p>
        </div>

        {/* Projects Grid */}
       
        <Gallery />

        {/* View All CTA */}
        <div className="text-center animate-fade-in animation-delay-500">
          <AnimatedBorderButton>
            عرض جميع المشاريع
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>
    </section>
  );
};
