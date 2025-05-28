"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Eye, ShoppingCart } from "lucide-react";

// Product data
const categories = [
  { id: "all", name: "All Products" },
  { id: "electronics", name: "Electronics" },
  { id: "fashion", name: "Fashion" },
  { id: "home", name: "Home & Living" },
];

const products = [
  {
    id: 1,
    name: "Wireless Earbuds Pro",
    price: 129.99,
    category: "electronics",
    image: "https://images.pexels.com/photos/7173046/pexels-photo-7173046.jpeg",
  },
  {
    id: 2,
    name: "Smart Watch Ultra",
    price: 249.99,
    category: "electronics",
    image: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg",
  },
  {
    id: 3,
    name: "Designer Leather Jacket",
    price: 199.99,
    category: "fashion",
    image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg",
  },
  {
    id: 4,
    name: "Premium Sneakers",
    price: 89.99,
    category: "fashion",
    image: "https://images.pexels.com/photos/2529147/pexels-photo-2529147.jpeg",
  },
  {
    id: 5,
    name: "Minimalist Table Lamp",
    price: 79.99,
    category: "home",
    image: "https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg",
  },
  {
    id: 6,
    name: "Ergonomic Office Chair",
    price: 199.99,
    category: "home",
    image: "https://images.pexels.com/photos/1957478/pexels-photo-1957478.jpeg",
  },
  {
    id: 7,
    name: "Noise-Cancelling Headphones",
    price: 179.99,
    category: "electronics",
    image: "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg",
  },
  {
    id: 8,
    name: "Ceramic Coffee Set",
    price: 59.99,
    category: "home",
    image: "https://images.pexels.com/photos/1307344/pexels-photo-1307344.jpeg",
  },
];

export default function FeaturedProducts() {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Featured Products</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our curated collection of premium products designed to
            enhance your lifestyle.
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList>
              {categories.map((category) => (
                <TabsTrigger key={category.id} value={category.id}>
                  {category.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {categories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products
                  .filter(
                    (product) =>
                      category.id === "all" || product.category === category.id
                  )
                  .map((product) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Card
                        className="overflow-hidden h-full"
                        onMouseEnter={() => setHoveredProduct(product.id)}
                        onMouseLeave={() => setHoveredProduct(null)}
                      >
                        <div className="relative h-64 overflow-hidden">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover transform transition-transform duration-500 hover:scale-110"
                          />

                          {hoveredProduct === product.id && (
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-3 transition-opacity duration-300">
                              <Button
                                size="icon"
                                variant="secondary"
                                className="rounded-full"
                              >
                                <Eye className="h-5 w-5" />
                              </Button>
                              <Button size="icon" className="rounded-full">
                                <ShoppingCart className="h-5 w-5" />
                              </Button>
                            </div>
                          )}
                        </div>

                        <CardContent className="p-4">
                          <h3 className="font-medium">{product.name}</h3>
                          <p className="text-lg font-bold mt-1">
                            ${product.price}
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="text-center mt-12">
          <Button size="lg">View All Products</Button>
        </div>
      </div>
    </section>
  );
}
