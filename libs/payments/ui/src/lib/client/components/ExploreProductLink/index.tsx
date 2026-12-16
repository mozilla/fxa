/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

'use client';

import type { ExploreProduct } from '@fxa/payments/metrics/client';
import { LinkExternal } from '@fxa/shared/react';
import { useGleanMetrics } from '../../hooks/useGleanMetrics';

interface ExploreProductLinkProps {
  children: React.ReactNode;
  className?: string;
  hasActiveSubscription: boolean;
  href: string;
  metricsEnabled: boolean;
  product: ExploreProduct;
}

export function ExploreProductLink({
  children,
  className,
  hasActiveSubscription,
  href,
  metricsEnabled,
  product,
}: ExploreProductLinkProps) {
  const glean = useGleanMetrics(metricsEnabled);

  return (
    <LinkExternal
      className={className}
      href={href}
      onClick={() =>
        glean.recordExploreProductEngage({ product, hasActiveSubscription })
      }
    >
      {children}
    </LinkExternal>
  );
}
