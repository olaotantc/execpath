import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import femaleExec from "@assets/generated_images/Female_executive_portrait_bcae0517.png";
import maleExec from "@assets/generated_images/Male_executive_portrait_c11920a7.png";

export default function Testimonials() {
  //todo: remove mock functionality
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "VP of Product, TechCorp",
      image: femaleExec,
      quote: "ExecPath transformed how I approach professional development. The automatic scheduling means I actually follow through on learning goals."
    },
    {
      name: "Michael Rodriguez",
      role: "Chief Strategy Officer",
      image: maleExec,
      quote: "Finally, a learning platform that respects my time. The AI recommendations are spot-on, and calendar integration is seamless."
    }
  ];

  return (
    <section className="w-full py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-[1440px]">
        <div className="text-center mb-12">
          <h2 className="text-[22px] leading-[30px] font-semibold mb-3">
            Trusted by Executives Worldwide
          </h2>
          <p className="text-base text-muted-foreground">
            See how leaders are achieving their learning goals
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-[1000px] mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover-elevate transition-all duration-200" data-testid={`card-testimonial-${index}`}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={testimonial.image} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-sm">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
                <p className="text-sm text-foreground leading-relaxed">
                  "{testimonial.quote}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
