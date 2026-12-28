import '@/styles/globals.css';
import '@/styles/cnsousatec-cro.css';
import '@/styles/virtual-assistant.css';
import type { AppProps } from 'next/app';
import dynamic from 'next/dynamic';
import { WhatsAppFloatingButton } from '../components/cro/WhatsAppFloatingButton';
import { ThemeProvider } from 'next-themes';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { initGA, logPageView } from '../lib/analytics';
import Script from 'next/script';
import AssistantLauncher from '../components/AssistantLauncher';

const DeferredAnalytics = dynamic(() => import('@vercel/analytics/react').then((module) => module.Analytics), {
  ssr: false,
});
const DeferredSpeedInsights = dynamic(() => import('@vercel/speed-insights/next').then((module) => module.SpeedInsights), {
  ssr: false,
});

const GOOGLE_ADS_ID = 'AW-18231540361';

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const [observabilityReady, setObservabilityReady] = useState(false);

  useEffect(() => {
    const loadAnalytics = () => initGA();
    const analyticsHandle = window.setTimeout(loadAnalytics, 8000);

    return () => {
      window.clearTimeout(analyticsHandle);
    };
  }, []);

  useEffect(() => {
    const handleRouteChange = (url: string) => {
      logPageView(url);
    };

    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router.events]);

  useEffect(() => {
    const enableObservability = () => setObservabilityReady(true);
    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    const usesIdleCallback = typeof idleWindow.requestIdleCallback === 'function';
    const idleHandle = idleWindow.requestIdleCallback
      ? idleWindow.requestIdleCallback(enableObservability)
      : window.setTimeout(enableObservability, 3500);

    return () => {
      if (usesIdleCallback && idleWindow.cancelIdleCallback) {
        idleWindow.cancelIdleCallback(idleHandle);
      } else {
        window.clearTimeout(idleHandle);
      }
    };
  }, []);

  return (
    <ThemeProvider 
      attribute="class" 
      defaultTheme="system" 
      enableSystem={true}
      storageKey="Cnsousatec-theme"
    >
      <div className="cns-global-particles" aria-hidden="true">
        {Array.from({ length: 20 }, (_, index) => <span key={index} />)}
      </div>
      <div className="cns-site-shell">
        <Component {...pageProps} />
      </div>
      <WhatsAppFloatingButton />
      <AssistantLauncher />
      <Script id="google-ads-gtag" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GOOGLE_ADS_ID}');
        `}
      </Script>
      <Script
        id="google-ads-script"
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
        strategy="lazyOnload"
      />
      {observabilityReady && <DeferredAnalytics />}
      {observabilityReady && <DeferredSpeedInsights />}
    </ThemeProvider>
  );
}
