"use client";

import React from "react";
import { EarnWidget } from "@turtleclub/earn-widget";
import {
  TurtleDefaultProvider,
  useEarnDefaultAdapter,
} from "@turtleclub/earn-provider";
import type { WidgetStyleConfig } from "@turtleclub/earn-widget";

// You need this line as well to import all the widget styles
import "@turtleclub/earn-widget/styles.css";

interface TurtleEarnWidgetProps {
  className?: string;
}

// Widget content component that uses the adapter
function EarnWidgetContent() {
  const adapter = useEarnDefaultAdapter();

  const widgetConfig: WidgetStyleConfig = {
    theme: "dark",
    widgetWidth: "default",
    showNavigation: true,
    padding: "default",
    rounding: "lg",
    // This was the line missing in the configuration
    campaigns: ["2c86d3a1-cfe8-486d-915d-1b9ff5e924e9"],
    //
    logo: {
      light: "/images/logo.svg", // I faked your logo with nextjs logo
      dark: "/images/logo.svg", // I faked your logo with nextjs logo
      fallback: "zpass",
    },
  };

  // Your distributor ID
  const distributorId = "0Hm1kWBK";

  return (
    <div className="min-h-screen bg-background p-4">
      {/* I also add an h-screen here, the widget fits inside the whole height of its parent component */}
      <div className="max-w-4xl mx-auto h-screen">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-primary mb-2">
            Earn with zClaim
          </h1>
          <p className="text-secondary">
            Discover and participate in earning opportunities
          </p>
        </div>

        <div className="bg-card rounded-lg p-6 shadow-lg h-full">
          {/* I also add some restrictions for mobile and other screens but you can handle this however it's best for you */}
          <div className="w-full md:max-w-lg max-h-[calc(100vh-2rem-env(safe-area-inset-top)-env(safe-area-inset-bottom))] md:max-h-[90%] h-full md:h-[90%] overflow-y-auto">
            <EarnWidget
              adapter={adapter}
              config={widgetConfig}
              distributorId={distributorId}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// Main widget component with provider
export function TurtleEarnWidget({ className }: TurtleEarnWidgetProps) {
  return (
    <TurtleDefaultProvider>
      <EarnWidgetContent />
    </TurtleDefaultProvider>
  );
}
