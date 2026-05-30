import { ROLES } from "@/components/landing/content";
import { FadeIn } from "@/components/landing/fade-in";
import { SectionHeading } from "@/components/landing/section-heading";
import { Wrap } from "@/components/landing/wrap";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function Roles() {
  return (
    <section
      id="roles"
      className="border-t border-border bg-muted/20 py-20 sm:py-24 lg:py-28"
      aria-labelledby="roles-title"
    >
      <Wrap>
        <FadeIn>
          <SectionHeading
            id="roles-title"
            label="Access control"
            title="Role-based permissions per site"
            description="Every team member gets the right level of access — from read-only API consumers to full site owners."
          />
        </FadeIn>

        <FadeIn delay={60}>
          <div className="mt-12 hidden overflow-hidden rounded-xl border border-border bg-card shadow-sm md:block">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-44 font-semibold">Role</TableHead>
                  <TableHead className="font-semibold">Capabilities</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ROLES.map((role) => (
                  <TableRow key={role.name}>
                    <TableCell>
                      <span className="inline-flex rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                        {role.name}
                      </span>
                    </TableCell>
                    <TableCell className="whitespace-normal text-muted-foreground">
                      {role.text}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </FadeIn>

        <ul className="mt-12 space-y-3 md:hidden">
          {ROLES.map((role) => (
            <li key={role.name}>
              <article className="rounded-xl border border-border bg-card p-5 shadow-sm">
                <span className="inline-flex rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                  {role.name}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {role.text}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}
