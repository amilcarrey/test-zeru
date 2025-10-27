"use client";
import dynamic from "next/dynamic";

// New versions of next, no matter what try to pre-render the pages (even if they are marked as 'use client'). 
const TurtleEarnWidget2 = dynamic(
  () => import("@/components/TurtleEarnWidget2").then((mod) => mod.TurtleEarnWidget2),
  { ssr: false }
);

export default function Home() {
  return (
    <div className="flex justify-center items-center h-screen">
      <TurtleEarnWidget2 />
    </div>
  );
}
