import { AccordionDemo } from "@/components/accordion-demo";
import { DialogDemo } from "@/components/dialog-demo";
import GradientCard from "@/components/gradient-card";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center max-w-2xl mx-auto p-4">
      <GradientCard />
    </div>
  );
}
