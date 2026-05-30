import { Lock } from "lucide-react";
import { SidebarSection } from "./sidebar-section";

export function SeoUpsellPanel() {
  return (
    <SidebarSection className="bg-slate-50/50">
      <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-700">
        <Lock className="size-4 text-slate-400" aria-hidden />
        SEO
      </div>
      <p className="mb-3 text-xs leading-relaxed text-slate-500">
        To use the SEO feature you need to upgrade to the WordPress.com Business
        plan
      </p>
      <div className="space-y-2 opacity-60">
        <input
          type="text"
          disabled
          placeholder="SEO title"
          className="w-full rounded border border-slate-200 bg-white px-2 py-1.5 text-sm"
        />
        <textarea
          disabled
          placeholder="Meta description"
          rows={2}
          className="w-full rounded border border-slate-200 bg-white px-2 py-1.5 text-sm resize-none"
        />
      </div>
    </SidebarSection>
  );
}
