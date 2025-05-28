"use client";

import { useState } from "react";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    content:
      "EchoMerch transformed our online presence. Their AI assistant has significantly improved our customer support efficiency by 40%.",
    author: "Sarah Johnson",
    role: "CEO, FashionFusion",
    avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
  },
  {
    id: 2,
    content:
      "The team at EchoMerch understands e-commerce at a fundamental level. They've helped us increase our conversion rate by 25% in just three months.",
    author: "Michael Chen",
    role: "Marketing Director, TechNova",
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
  },
  {
    id: 3,
    content:
      "I'm impressed with how intuitive our new online store is. Our customers love the shopping experience, and our sales have increased dramatically.",
    author: "Emily Rodriguez",
    role: "Founder, HomeStyle",
    avatar:
      "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg",
  },
  {
    id: 4,
    content:
      "The AI support assistant is a game-changer. It's like having a 24/7 customer service team that never gets tired. Our customer satisfaction scores have never been higher.",
    author: "David Kim",
    role: "CTO, GadgetWorld",
    avatar:
      "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg",
  },
];

export default function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const visibleTestimonials = testimonials.slice(startIndex, startIndex + 3);

  const handlePrev = () => {
    setStartIndex(Math.max(0, startIndex - 1));
  };

  const handleNext = () => {
    setStartIndex(Math.min(testimonials.length - 3, startIndex + 1));
  };

  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">What Our Clients Say</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what some of our clients
            have to say about their experience with EchoMerch.
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleTestimonials.map((testimonial) => (
              <Card key={testimonial.id} className="h-full">
                <CardContent className="p-6 h-full flex flex-col">
                  <Quote className="h-10 w-10 text-primary/20 mb-4" />

                  <p className="flex-grow mb-6 text-muted-foreground">
                    "{testimonial.content}"
                  </p>

                  <div className="flex items-center">
                    <Avatar className="h-12 w-12 mr-4 border-2 border-primary/20">
                      <AvatarImage
                        src={testimonial.avatar}
                        alt={testimonial.author}
                      />
                      <AvatarFallback>
                        {testimonial.author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-medium">{testimonial.author}</h4>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center mt-8 gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={handlePrev}
              disabled={startIndex === 0}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={handleNext}
              disabled={startIndex >= testimonials.length - 3}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
