"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { KnowledgeItem } from "@/lib/types";

interface KnowledgeCardProps {
  item: KnowledgeItem;
  onShare: () => void;
}

export function KnowledgeCard({ item, onShare }: KnowledgeCardProps) {
  return (
    <Card className="mb-4">
      <CardContent className="p-4">
        {item.type === "product" ? (
          <>
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <Badge variant="outline">${item.price}</Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              {item.brand} • {item.category}
            </p>
            <p className="mt-2 text-sm">{item.description}</p>
            {item.available_sizes && (
              <div className="mt-2">
                <p className="text-sm">
                  Available sizes: {item.available_sizes.join(", ")}
                </p>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <Badge variant="outline">{item.category}</Badge>
            </div>
            <p className="mt-2 text-sm">{item.content}</p>
          </>
        )}
      </CardContent>
      <CardFooter className="px-4 py-3 flex justify-between">
        <Button variant="outline" size="sm">
          More Details
        </Button>
        <Button size="sm" onClick={onShare}>
          Share with Customer
        </Button>
      </CardFooter>
    </Card>
  );
}
