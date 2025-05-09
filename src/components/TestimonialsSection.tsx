import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface TestimonialProps {
  quote: string;
  name: string;
  role: string;
  avatarUrl?: string;
  initials: string;
}

const Testimonial = ({
  quote,
  name,
  role,
  avatarUrl,
  initials,
}: TestimonialProps) => {
  return (
    <Card className="h-full bg-white">
      <CardContent className="pt-6 flex flex-col h-full">
        <div className="flex-grow">
          <p className="text-gray-700 italic mb-4">"{quote}"</p>
        </div>
        <div className="flex items-center mt-4">
          <Avatar className="h-10 w-10 mr-3">
            {avatarUrl ? (
              <AvatarImage src={avatarUrl} alt={name} />
            ) : (
              <AvatarFallback className="bg-primary text-primary-foreground">
                {initials}
              </AvatarFallback>
            )}
          </Avatar>
          <div>
            <p className="font-medium text-sm">{name}</p>
            <p className="text-xs text-gray-500">{role}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

interface StatProps {
  value: string;
  label: string;
}

const Stat = ({ value, label }: StatProps) => {
  return (
    <div className="text-center">
      <p className="text-3xl font-bold text-primary mb-1">{value}</p>
      <p className="text-sm text-gray-600">{label}</p>
    </div>
  );
};

interface BenefitProps {
  title: string;
  description: string;
}

const Benefit = ({ title, description }: BenefitProps) => {
  return (
    <div className="flex flex-col items-center text-center p-4">
      <Badge className="mb-2 bg-primary/10 text-primary hover:bg-primary/20 border-none">
        {title}
      </Badge>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
};

interface TestimonialsSectionProps {
  className?: string;
}

const TestimonialsSection = ({ className = "" }: TestimonialsSectionProps) => {
  // Default testimonials data
  const testimonials = [
    {
      quote:
        "TAPCareer helped me prepare for my advisor meeting and I landed an internship at Google the following month!",
      name: "Alex Johnson",
      role: "Computer Science Major",
      initials: "AJ",
    },
    {
      quote:
        "The resume feedback was incredibly detailed and helped me highlight skills I didn't know were valuable.",
      name: "Samantha Lee",
      role: "Business Administration Student",
      initials: "SL",
    },
    {
      quote:
        "I was able to create a clear career roadmap that my advisor was impressed with. Saved so much time!",
      name: "Marcus Williams",
      role: "Engineering Student",
      initials: "MW",
    },
  ];

  // Default stats data
  const stats = [
    { value: "94%", label: "Student Satisfaction" },
    { value: "78%", label: "Improved Interview Success" },
    { value: "3.5x", label: "More Productive Advisor Meetings" },
  ];

  // Default benefits data
  const benefits = [
    {
      title: "Saves Time",
      description:
        "Skip the long wait and get personalized guidance instantly.",
    },
    {
      title: "Tailored Advice",
      description: "Our AI adapts to your unique needs and goals.",
    },
    {
      title: "Proven Success",
      description:
        "Join a community of students who have landed top internships with our help.",
    },
  ];

  return (
    <section className={`py-16 bg-gray-50 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why TAPCareer</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Join thousands of students who have accelerated their career journey
            with our platform.
          </p>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <Benefit
              key={index}
              title={benefit.title}
              description={benefit.description}
            />
          ))}
        </div>

        {/* Stats */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <Stat key={index} value={stat.value} label={stat.label} />
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <h3 className="text-2xl font-semibold text-center mb-8">
          What Our Students Say
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <Testimonial
              key={index}
              quote={testimonial.quote}
              name={testimonial.name}
              role={testimonial.role}
              initials={testimonial.initials}
              avatarUrl={
                testimonial.avatarUrl ||
                `https://api.dicebear.com/7.x/avataaars/svg?seed=${testimonial.name.replace(" ", "")}`
              }
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white px-8 py-6 h-auto text-lg"
          >
            Get Started Now
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
