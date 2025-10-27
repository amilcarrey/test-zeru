"use client";

import React from "react";
import { EarnWidget } from "@turtleclub/earn-widget";
import { TurtleDefaultProvider, useEarnDefaultAdapter } from "@turtleclub/earn-provider";
import type { WidgetStyleConfig } from "@turtleclub/earn-widget";

// Import the Turtle Earn widget styles so the widget renders correctly
import "@turtleclub/earn-widget/styles.css";

// Import our custom Turtle widget styling for light theme support
// import "./TurtleEarnWidget.css";

interface TurtleEarnWidgetProps {
  className?: string;
}

// Widget content component that uses the adapter
function EarnWidgetContent() {
  const adapter = useEarnDefaultAdapter();
  // const { theme } = useTheme();

  // Basic widget configuration
  const widgetConfig: WidgetStyleConfig = {
    theme: "light",
    showNavigation: true,
    padding: "default",
    rounding: "lg",
    logo: {
      light: "/logo.svg",
      dark: "/logo.svg",
      fallback: "zpass",
    },
  };

  // Your distributor ID
  const distributorId = "0Hm1kWBK";

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto h-screen">
        <div className="rounded-lg p-6 shadow-lg h-full">
          <div className="w-full md:max-w-lg max-h-[calc(100vh-2rem-env(safe-area-inset-top)-env(safe-area-inset-bottom))] md:max-h-[90%] h-full md:h-[90%] overflow-y-auto">
            <EarnWidget adapter={adapter} config={widgetConfig} distributorId={distributorId} />
          </div>
        </div>
      </div>
    </div>
  );
}

// Main widget component with provider
export function TurtleEarnWidget2({ className }: TurtleEarnWidgetProps) {
  return (
    <TurtleDefaultProvider>
      <EarnWidgetContent />
    </TurtleDefaultProvider>
  );
}
