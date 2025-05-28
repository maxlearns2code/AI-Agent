import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted/40">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">About EchoMerch</h2>
            <p className="text-muted-foreground mb-6">
              Founded in 2022, EchoMerch has been at the forefront of
              revolutionizing the e-commerce industry. We believe in creating
              exceptional online shopping experiences that drive conversions and
              build customer loyalty.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start">
                <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mr-3" />
                <div>
                  <h3 className="font-medium">Premium Quality</h3>
                  <p className="text-muted-foreground">
                    We source only the highest quality products that exceed
                    industry standards.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mr-3" />
                <div>
                  <h3 className="font-medium">Customer-Centric Approach</h3>
                  <p className="text-muted-foreground">
                    Our AI-powered customer support ensures you always get the
                    help you need.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mr-3" />
                <div>
                  <h3 className="font-medium">Innovative Solutions</h3>
                  <p className="text-muted-foreground">
                    We continuously develop new features to enhance your
                    shopping experience.
                  </p>
                </div>
              </div>
            </div>

            <Button size="lg">Learn More About Us</Button>
          </div>

          <div className="relative rounded-lg overflow-hidden">
            <div className="aspect-w-4 aspect-h-3 relative">
              <Image
                src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg"
                alt="Our team at work"
                width={600}
                height={450}
                className="object-cover rounded-lg shadow-xl"
              />
            </div>

            <div className="absolute bottom-0 right-0 -mb-10 -mr-10">
              <div className="bg-primary text-primary-foreground p-6 rounded-full shadow-lg">
                <span className="block text-4xl font-bold">100+</span>
                <span className="text-sm">Happy Clients</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
