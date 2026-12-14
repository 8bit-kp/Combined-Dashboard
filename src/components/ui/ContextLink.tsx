"use client";

import Link from "next/link";
import { Suspense, type ComponentProps } from "react";
import { useGlobalQuery } from "@/hooks/useGlobalQuery";
import { withQuery } from "@/lib/search-params";

export type ContextLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  /** Internal path without a query string. */
  href: string;
};

/** next/link that carries ?customer & ?month, so drill-downs keep the reporting context. */
export function ContextLink(props: ContextLinkProps) {
  return (
    <Suspense fallback={<Link {...props} />}>
      <WithQuery {...props} />
    </Suspense>
  );
}

function WithQuery({ href, ...rest }: ContextLinkProps) {
  return <Link href={withQuery(href, useGlobalQuery())} {...rest} />;
}
