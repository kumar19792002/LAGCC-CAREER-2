import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

interface ProcessStepProps {
  number: number;
  title: string;
  description: string;
  icon?: React.ReactNode;
}

const ProcessStep = ({
  number,
  title,
  description,
  icon,
}: ProcessStepProps) => {
  return (
    <Card className="bg-white shadow-md h-full">
      <CardContent className="p-6 flex flex-col items-center text-center">
        <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xl mb-4">
          {number}
        </div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </CardContent>
    </Card>
  );
};

const ProcessSection = () => {
  const steps = [
    {
      number: 1,
      title: "Upload Resume",
      description: "Simply upload your current resume.",
    },
    {
      number: 2,
      title: "Answer a Few Questions",
      description: "Tell us about your career goals and interests.",
    },
    {
      number: 3,
      title: "Receive Your PDF",
      description:
        "Get a downloadable resume review and roadmap to bring to your advisor.",
    },
  ];

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our simple three-step process helps you prepare for your career
            advisor meeting
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, index) => (
            <React.Fragment key={step.number}>
              <ProcessStep
                number={step.number}
                title={step.title}
                description={step.description}
              />
              {index < steps.length - 1 && (
                <div
                  className="hidden md:flex absolute items-center"
                  style={{
                    top: "25%",
                    left: `${(100 / 3) * (index + 1) - 4}%`,
                    transform: "translateY(-50%)",
                  }}
                >
                  <ArrowRight className="text-primary" size={24} />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
