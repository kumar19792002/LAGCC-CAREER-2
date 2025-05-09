import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, Map, MessageSquare, Calendar } from "lucide-react";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description = "" }: FeatureCardProps) => {
  return (
    <Card className="h-full bg-white">
      <CardContent className="flex flex-col items-center p-6 text-center">
        <div className="mb-4 rounded-full bg-blue-100 p-3">{icon}</div>
        <h3 className="mb-2 text-xl font-semibold">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
};

const FeaturesSection = () => {
  const features = [
    {
      icon: <FileText className="h-6 w-6 text-blue-600" />,
      title: "Instant Resume Review",
      description:
        "Upload your resume and receive tailored feedback in minutes.",
    },
    {
      icon: <Map className="h-6 w-6 text-blue-600" />,
      title: "Personalized Career Roadmap",
      description:
        "Define your goals and get a step-by-step plan to land your dream internship.",
    },
    {
      icon: <MessageSquare className="h-6 w-6 text-blue-600" />,
      title: "Interview Practice",
      description:
        "Rehearse with AI and receive actionable feedback to ace your interviews.",
    },
    {
      icon: <Calendar className="h-6 w-6 text-blue-600" />,
      title: "Appointment Prep",
      description:
        "Bring a comprehensive summary to your advisor meeting for a more productive session.",
    },
  ];

  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Key Features
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Tools designed to help you prepare for your career journey before
            meeting with advisors.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
