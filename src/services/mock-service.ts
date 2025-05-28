import { WebSocketMessage } from "@/lib/types";

interface MockWebSocket {
  onopen: (() => void) | null;
  onmessage: ((event: { data: string }) => void) | null;
  onclose: (() => void) | null;
  onerror: ((error: any) => void) | null;
  send: (data: string) => void;
  close: () => void;
}

export function createMockWebSocket(sessionId: string): MockWebSocket {
  // Create a mock WebSocket that simulates the backend
  const mockSocket: MockWebSocket = {
    onopen: null,
    onmessage: null,
    onclose: null,
    onerror: null,

    // Mock send method
    send: (data: string) => {
      try {
        const message = JSON.parse(data);
        handleMockMessage(message, mockSocket);
      } catch (err) {
        console.error("Error parsing mock message:", err);
      }
    },

    // Mock close method
    close: () => {
      if (mockSocket.onclose) {
        mockSocket.onclose();
      }
    },
  };

  // Simulate connection
  setTimeout(() => {
    if (mockSocket.onopen) {
      mockSocket.onopen();
    }
  }, 500);

  return mockSocket;
}

// Handle mock messages
function handleMockMessage(message: WebSocketMessage, socket: MockWebSocket) {
  switch (message.type) {
    case "customer_message":
      // Simulate analysis result
      setTimeout(() => {
        sendMockAnalysis(message.content, socket);
      }, 800);

      // Simulate knowledge update
      setTimeout(() => {
        sendMockKnowledge(message.content, socket);
      }, 1200);

      // Simulate action recommendations
      setTimeout(() => {
        sendMockActions(message.content, socket);
      }, 1500);
      break;

    case "agent_message":
      // Just acknowledge receipt for agent messages
      setTimeout(() => {
        sendMockResponse(
          {
            type: "message_received",
            message_id: message.id,
          },
          socket
        );
      }, 300);
      break;

    case "action_request":
      // Simulate action execution
      setTimeout(() => {
        sendMockActionResult(message.action_id, socket);
      }, 1000);
      break;

    default:
      console.log("Unknown mock message type:", message.type);
  }
}

// Send mock response
function sendMockResponse(data: WebSocketMessage, socket: MockWebSocket) {
  if (socket.onmessage) {
    socket.onmessage({ data: JSON.stringify(data) });
  }
}

// Send mock analysis
function sendMockAnalysis(content: string, socket: MockWebSocket) {
  // Simple intent detection based on keywords
  let intent = "unknown";
  const entities: Record<string, any> = {};
  let sentiment: "positive" | "negative" | "neutral" = "neutral";
  let urgency: "low" | "medium" | "high" = "medium";
  const topics: string[] = [];

  // Very basic keyword matching for demo purposes
  const lowerContent = content.toLowerCase();

  if (lowerContent.includes("return") || lowerContent.includes("exchange")) {
    intent = "return_request";
    topics.push("returns");

    // Extract order ID if present (simple regex for demo)
    const orderMatch = content.match(/#([A-Z0-9]+)/);
    if (orderMatch) {
      entities.order_id = orderMatch[1];
    }

    // Extract reason if present
    if (lowerContent.includes("too small")) {
      entities.return_reason = "too small";
    } else if (lowerContent.includes("too big")) {
      entities.return_reason = "too big";
    } else if (lowerContent.includes("damaged")) {
      entities.return_reason = "damaged";
      sentiment = "negative";
      urgency = "high";
    }
  } else if (
    lowerContent.includes("order") &&
    (lowerContent.includes("status") || lowerContent.includes("where"))
  ) {
    intent = "order_status";
    topics.push("orders");

    // Extract order ID if present
    const orderMatch = content.match(/#([A-Z0-9]+)/);
    if (orderMatch) {
      entities.order_id = orderMatch[1];
    }

    if (lowerContent.includes("urgent") || lowerContent.includes("need it")) {
      urgency = "high";
    }
  } else if (
    lowerContent.includes("shoe") ||
    lowerContent.includes("sneaker") ||
    lowerContent.includes("boot")
  ) {
    intent = "product_inquiry";
    topics.push("products");

    if (lowerContent.includes("nike")) {
      entities.brand = "Nike";
    } else if (lowerContent.includes("adidas")) {
      entities.brand = "Adidas";
    }

    if (lowerContent.includes("running")) {
      entities.product_type = "running shoes";
    } else if (lowerContent.includes("boot")) {
      entities.product_type = "boots";
    }
  }

  // Detect sentiment
  if (
    lowerContent.includes("happy") ||
    lowerContent.includes("great") ||
    lowerContent.includes("love")
  ) {
    sentiment = "positive";
  } else if (
    lowerContent.includes("angry") ||
    lowerContent.includes("upset") ||
    lowerContent.includes("terrible")
  ) {
    sentiment = "negative";
    urgency = "high";
  }

  sendMockResponse(
    {
      type: "analysis_result",
      analysis: {
        intent,
        entities,
        sentiment,
        urgency,
        topics,
        timestamp: Date.now(),
      },
    },
    socket
  );
}

// Send mock knowledge
function sendMockKnowledge(content: string, socket: MockWebSocket) {
  const lowerContent = content.toLowerCase();

  // Default empty results
  const results = {
    primary: { category: "", items: [] },
    secondary: { category: "", items: [] },
    other: [],
  };

  // Product inquiry
  if (
    lowerContent.includes("shoe") ||
    lowerContent.includes("sneaker") ||
    lowerContent.includes("boot")
  ) {
    results.primary.category = "products";

    // Add sample products
    if (lowerContent.includes("running")) {
      results.primary.items.push({
        id: "p1001",
        name: "Nike Air Zoom Pegasus 38",
        brand: "Nike",
        category: "Running Shoes",
        description:
          "The Nike Air Zoom Pegasus 38 continues to put a spring in your step with the same responsive foam as its predecessor. Mesh in the upper combines comfort and durability with a wider fit at the toes.",
        price: 120.0,
        available_sizes: ["38", "39", "40", "41", "42", "43", "44"],
        colors: ["Black/White", "White/Black", "Blue/White"],
        rating: 4.5,
        type: "product",
      });

      results.primary.items.push({
        id: "p1002",
        name: "Adidas Ultraboost 22",
        brand: "Adidas",
        category: "Running Shoes",
        description:
          "The Adidas Ultraboost 22 is designed to give you the energy return you need to power your run. The responsive Boost midsole delivers incredible energy return, while the Primeknit upper adapts to your foot for a comfortable fit.",
        price: 180.0,
        available_sizes: ["39", "40", "41", "42", "43", "44", "45"],
        colors: ["Core Black", "Cloud White", "Grey"],
        rating: 4.7,
        type: "product",
      });
    } else if (lowerContent.includes("boot")) {
      results.primary.items.push({
        id: "p2001",
        name: "Timberland Premium 6-Inch Waterproof Boots",
        brand: "Timberland",
        category: "Boots",
        description:
          "The original Timberland boot, made with premium waterproof leather with seam-sealed construction to keep your feet dry, whatever the weather. Featuring a padded collar for a comfortable fit around the ankle and a rubber lug outsole for traction.",
        price: 190.0,
        available_sizes: ["40", "41", "42", "43", "44", "45", "46"],
        colors: ["Wheat Nubuck", "Black", "Brown"],
        rating: 4.8,
        type: "product",
      });
    }

    // Add related policies
    results.secondary.category = "policies";
    results.secondary.items.push({
      id: "pol001",
      title: "Return Policy",
      content:
        "Footway offers a 30-day return policy for all unworn items in original packaging. Returns are free of charge. To initiate a return, log into your account and select the order you wish to return. Select the items and reason for return, then print the return label.",
      category: "Returns",
      type: "policy",
    });
  }
  // Return request
  else if (
    lowerContent.includes("return") ||
    lowerContent.includes("exchange")
  ) {
    results.primary.category = "policies";

    results.primary.items.push({
      id: "pol001",
      title: "Return Policy",
      content:
        "Footway offers a 30-day return policy for all unworn items in original packaging. Returns are free of charge. To initiate a return, log into your account and select the order you wish to return. Select the items and reason for return, then print the return label.",
      category: "Returns",
      type: "policy",
    });

    results.primary.items.push({
      id: "pol002",
      title: "Exchange Process",
      content:
        "To exchange an item for a different size or color, process a return and place a new order for the desired item. If the new item is more expensive, you will be charged the difference. If it is less expensive, you will be refunded the difference.",
      category: "Returns",
      type: "policy",
    });

    // Add order info if order ID is present
    const orderMatch = content.match(/#([A-Z0-9]+)/);
    if (orderMatch) {
      results.secondary.category = "orders";
      results.secondary.items.push({
        id: "o1001",
        order_id: orderMatch[1],
        date: "2023-05-15",
        status: "Delivered",
        items: [
          {
            id: "p1001",
            name: "Nike Air Zoom Pegasus 38",
            size: "42",
            color: "Black/White",
            price: 120.0,
          },
        ],
        type: "order",
      });
    }
  }
  // Order status
  else if (
    lowerContent.includes("order") &&
    (lowerContent.includes("status") || lowerContent.includes("where"))
  ) {
    results.primary.category = "orders";

    // Add order info if order ID is present
    const orderMatch = content.match(/#([A-Z0-9]+)/);
    if (orderMatch) {
      results.primary.items.push({
        id: "o1001",
        order_id: orderMatch[1],
        date: "2023-05-15",
        status: "In Transit",
        tracking_number: "TN123456789",
        estimated_delivery: "2023-05-22",
        items: [
          {
            id: "p1001",
            name: "Nike Air Zoom Pegasus 38",
            size: "42",
            color: "Black/White",
            price: 120.0,
          },
        ],
        type: "order",
      });
    }

    results.secondary.category = "policies";
    results.secondary.items.push({
      id: "pol003",
      title: "Shipping Policy",
      content:
        "Footway offers free standard shipping on all orders. Standard shipping takes 3-5 business days. Express shipping is available for an additional fee and delivers within 1-2 business days. Orders placed before 2 PM on business days are processed the same day.",
      category: "Shipping",
      type: "policy",
    });
  }

  sendMockResponse(
    {
      type: "knowledge_update",
      knowledge: {
        query: content,
        enhanced_query: content,
        results,
        timestamp: Date.now(),
      },
    },
    socket
  );
}

// Send mock actions
function sendMockActions(content: string, socket: MockWebSocket) {
  const lowerContent = content.toLowerCase();
  const actions = [];

  // Return request
  if (lowerContent.includes("return") || lowerContent.includes("exchange")) {
    // Extract order ID if present
    const orderMatch = content.match(/#([A-Z0-9]+)/);
    const orderId = orderMatch ? orderMatch[1] : "unknown";

    // Extract reason if present
    let reason = "unknown";
    if (lowerContent.includes("too small")) {
      reason = "too small";
    } else if (lowerContent.includes("too big")) {
      reason = "too big";
    } else if (lowerContent.includes("damaged")) {
      reason = "damaged";
    }

    actions.push({
      id: `action-${Date.now()}-1`,
      name: "Process Return",
      description: "Process a return request",
      parameters: {
        order_id: {
          type: "string",
          description: "Order ID",
          required: true,
        },
        items: {
          type: "array",
          description: "Items to return",
          required: true,
        },
        reason: {
          type: "string",
          description: "Reason for return",
          required: true,
        },
      },
      extracted_parameters: {
        order_id: orderId,
        items: ["Nike Air Zoom Pegasus 38"],
        reason: reason,
      },
      confidence: 85,
      completeness: 100,
    });
  }
  // Order status
  else if (
    lowerContent.includes("order") &&
    (lowerContent.includes("status") || lowerContent.includes("where"))
  ) {
    // Extract order ID if present
    const orderMatch = content.match(/#([A-Z0-9]+)/);
    const orderId = orderMatch ? orderMatch[1] : "unknown";

    actions.push({
      id: `action-${Date.now()}-2`,
      name: "Check Order Status",
      description: "Check the status of a customer order",
      parameters: {
        order_id: {
          type: "string",
          description: "Order ID",
          required: true,
        },
      },
      extracted_parameters: {
        order_id: orderId,
      },
      confidence: 95,
      completeness: 100,
    });
  }
  // Product inquiry
  else if (
    lowerContent.includes("shoe") ||
    lowerContent.includes("sneaker") ||
    lowerContent.includes("boot")
  ) {
    let productId = "unknown";

    if (lowerContent.includes("nike air")) {
      productId = "p1001";
    } else if (lowerContent.includes("ultraboost")) {
      productId = "p1002";
    } else if (lowerContent.includes("timberland")) {
      productId = "p2001";
    }

    actions.push({
      id: `action-${Date.now()}-3`,
      name: "Find Similar Products",
      description: "Find products similar to a specified product",
      parameters: {
        product_id: {
          type: "string",
          description: "Product ID",
          required: true,
        },
        limit: {
          type: "number",
          description: "Maximum number of results",
          required: false,
          default: 5,
        },
      },
      extracted_parameters: {
        product_id: productId,
        limit: 5,
      },
      confidence: 75,
      completeness: 100,
    });
  }

  sendMockResponse(
    {
      type: "action_recommendations",
      actions,
    },
    socket
  );
}

// Send mock action result
function sendMockActionResult(actionId: string, socket: MockWebSocket) {
  sendMockResponse(
    {
      type: "action_result",
      action_id: actionId,
      result: {
        status: "success",
        timestamp: Date.now(),
        result: {
          message: "Action executed successfully",
          details: {},
        },
      },
    },
    socket
  );
}
