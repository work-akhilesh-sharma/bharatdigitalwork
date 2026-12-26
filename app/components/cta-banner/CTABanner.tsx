import { contactHref } from "@/data/content";
import { Button, wrap } from "../ui/UI";

export default function CTABanner() {
  return (
    <div className={`${wrap} pb-10`}>
      <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-line bg-[#f3e9dc] p-6 sm:flex-row sm:items-center">
        <h2 className="text-xl font-bold">Ready to Build Your Growth System?</h2>
        <Button href={contactHref}>Start a Project</Button>
      </div>
    </div>
  );
}
