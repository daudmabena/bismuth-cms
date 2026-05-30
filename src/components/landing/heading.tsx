import { Stamp } from "@/components/landing/stamp";
import { cn } from "@/lib/utils";

type HeadingProps = {
  label?: string;
  title: string;
  description?: string;
  id?: string;
  className?: string;
};

export function Heading({ label, title, description, id, className }: HeadingProps) {
  return (
    <header className={cn("wabi-heading-block", className)}>
      {label && (
        <>
          <hr className="wabi-brush-rule" aria-hidden />
          <Stamp className="mb-5">{label}</Stamp>
        </>
      )}
      <h2 id={id} className="wabi-title">
        {title}
      </h2>
      {description && <p className="wabi-lead mt-5">{description}</p>}
    </header>
  );
}
