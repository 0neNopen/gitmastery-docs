import type { ReactNode } from "react";

import { Navbar } from "@/components/layouts/Navbar";
import { Footer } from "@/components/layouts/Footer";
import { Sidebar } from "@/components/layouts/sidebar/Sidebar";
import { SidebarProvider } from "@/components/layouts/sidebar/SidebarContext";
import { TableOfContents } from "@/components/docs/TableOfContents";
import { siteConfig } from "@/config/site";
import { getSidebarGroups } from "@/lib/docs/get-sidebar-groups";
import { cn } from "@/lib/utils/cn";
import type { Heading, NavGroup, NavLink } from "@/types/navigation";

export interface DocsLayoutProps {
  children: ReactNode;
  primaryNavLinks: NavLink[];
  footerColumns: NavGroup[];
  headings?: Heading[];
  /** Expands the center column for wide table-based pages such as the Command Directory. */
  wideContent?: boolean;
}

export function DocsLayout({
  children,
  primaryNavLinks,
  footerColumns,
  headings = [],
  wideContent = false,
}: DocsLayoutProps) {
  const sidebarGroups = getSidebarGroups();

  return (
    <SidebarProvider>
      <Navbar
        primaryLinks={primaryNavLinks}
        githubHref={siteConfig.githubUrl}
        fullWidth
      />

      <div className="flex w-full">
        <Sidebar groups={sidebarGroups} primaryLinks={primaryNavLinks} />

        <main
          id="main-content"
          className="min-w-0 flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-10 xl:px-12"
        >
          <div className="flex w-full items-start gap-8 xl:gap-12">
            <article
              className={cn(
                "prose mx-auto min-w-0 flex-1 prose-headings:scroll-mt-24",
                wideContent ? "max-w-5xl" : "max-w-[72ch]"
              )}
            >
              {children}
            </article>

            <TableOfContents headings={headings} />
          </div>
        </main>
      </div>

      <Footer
        columns={footerColumns}
        tagline="Dokumentasi Git dan GitHub berbahasa Indonesia untuk membantu kamu menguasai kontrol versi secara bertahap."
        fullWidth
      />
    </SidebarProvider>
  );
}
