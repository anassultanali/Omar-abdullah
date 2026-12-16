import { Lightbulb, Brush, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Brush,
    title: "تصميم متقن",
    description: "صناعة هويات بصرية هادفة، تتسم بالوضوح وتصمد أمام اختبار الزمن."
  },
  {
    icon: Rocket,
    title: "أثر بصري خاطف",
    description: "التركيز على الوضوح وصناعة تجارب بصرية قوية تلفت الانتباه من اللحظة الأولى."
  },
  {
    icon: Users,
    title: "تناغم وإبداع مشترك",
    description: "العمل عن قرب مع الفرق والعملاء لتحويل الأفكار إلى واقع بصري حيوي.",
  },
  {
    icon: Lightbulb,
    title: "ابتكار متجدد",
    description:
      "مواكبة أحدث الاتجاهات والتقنيات البصرية لتقديم حلول خارجة عن المألوف.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-10 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              أرسم ما يعجز 
              <span className=" italic font-normal text-white">
                {" "}
                الكلام عن قوله.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                أنا مصمم جرافيك شغوف مع خبرة تتجاوز 5 سنوات في صناعة تجارب بصرية تصنع الفارق. بدأت رحلتي بشغف وشغف لاستكشاف كيف تتحدث التصاميم مع الجمهور، وتطورت إلى خبرة عميقة في بناء الهويات البصرية والحلول الرقمية الحديثة.
              </p>
              <p>
                أتخصص في تصميم الهويات التجارية (Branding)، واجهات المستخدم (UI)، وتصاميم التسويق الرقمي، حيث أبتكر كل شيء بدءاً من الشعارات المبتكرة وحتى الحملات البصرية المتكاملة للشركات. يجمع أسلوبي بين الإبداع الفني والفهم العميق لسلوك الجمهور لضمان تحقيق أعلى أثر.
              </p>
              <p>
                عندما لا أكون أمام شاشة التصميم، ستجدني أستكشف أحدث اتجاهات الفن، أو أطوّر مهاراتي في أدوات جديدة، أو أشارك المعرفة والنصائح مع مجتمع المصممين.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "مهمتي هي ابتكار تجارب بصرية لا تكتفي فقط بالإبهار الجمالي، بل تُحدث أثراً تجارياً حقيقياً — تصاميم تعشقها الجماهير وتفخر بها العلامات التجارية."
              </p>
            </div>
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                  
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
