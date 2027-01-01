import { useState } from "react";
import { Card, SectionHeading, UiKitPageShell } from "./shared";
import { Accordion } from "../../components/ui-kit/navigation/Accordion/Accordion";
import { DisclosureGroup } from "../../components/ui-kit/navigation/DisclosureGroup/DisclosureGroup";
import { Disclosure } from "../../components/ui-kit/navigation/Disclosure/Disclosure";
import { Breadcrumbs } from "../../components/ui-kit/navigation/Breadcrumbs/Breadcrumbs";
import { Link } from "../../components/ui-kit/navigation/Link/Link";
import { Pagination } from "../../components/ui-kit/navigation/Pagination/Pagination";
import { Tabs } from "../../components/ui-kit/navigation/Tabs/Tabs";

export function NavigationCategoryPage() {
  const [page, setPage] = useState(4);
  const [tab, setTab] = useState("overview");

  return (
    <UiKitPageShell>
      <SectionHeading title="Navigation" description="Accordion, Disclosure, Breadcrumbs, Link, Pagination, Tabs." />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Card name="Accordion" description="Data-driven, single-open by default.">
          <Accordion
            className="w-full"
            items={[
              { id: "a", title: "What is pause-ui?", content: "A component library built for real products, not just marketing pages." },
              { id: "b", title: "Can I use these without the rest of the kit?", content: "Yes — every component only depends on this kit's own tokens." },
            ]}
          />
        </Card>
        <Card name="DisclosureGroup / Disclosure" description="The composable primitive Accordion is built on.">
          <DisclosureGroup className="w-full" allowsMultipleExpanded>
            <Disclosure title="Section one">Expands independently of section two.</Disclosure>
            <Disclosure title="Section two">Both can be open at once here.</Disclosure>
          </DisclosureGroup>
        </Card>
        <Card name="Breadcrumbs" description="Current page last, no href, aria-current.">
          <Breadcrumbs items={[{ label: "Library", href: "/library" }, { label: "Navigation" }]} />
        </Card>
        <Card name="Link" description="For external/plain anchors — use the router's Link for in-app routes.">
          <Link href="https://reactrouter.com" target="_blank" rel="noreferrer">
            Visit an external site
          </Link>
        </Card>
        <Card name="Pagination" description="Collapses to an ellipsis past 7 pages.">
          <Pagination page={page} totalPages={20} onChange={setPage} />
        </Card>
        <Card name="Tabs" description="Arrow Left/Right moves and selects.">
          <Tabs
            className="w-full"
            selected={tab}
            onChange={setTab}
            items={[
              { id: "overview", label: "Overview", content: <p className="text-sm text-[var(--color-muted)]">Overview panel.</p> },
              { id: "details", label: "Details", content: <p className="text-sm text-[var(--color-muted)]">Details panel.</p> },
            ]}
          />
        </Card>
      </div>
    </UiKitPageShell>
  );
}
