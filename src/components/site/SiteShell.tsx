import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { ActionBar } from './ActionBar';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { TiltLayer } from '@/components/motion/TiltLayer';

/** Chrome shared by every public page. Server component. */
export function SiteShell({ children, callHref }: { children: React.ReactNode; /** Where the phone bar’s “Free call” goes. */ callHref?: string }) {
  return (
    <div className="site">
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <ActionBar callHref={callHref} />
      <SmoothScroll />
      <TiltLayer />
    </div>
  );
}
