import { Lock } from "lucide-react";
import { SidebarSection } from "./sidebar-section";

export function NewsletterUpsellPanel() {
  return (
    <SidebarSection className="bg-slate-50/50">
      <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
        <Lock className="size-4 text-slate-400" aria-hidden />
        Newsletter
      </div>
      <p className="text-xs leading-relaxed text-slate-500">
        You will be able to send newsletters once the site is published
      </p>
    </SidebarSection>
  );
}
