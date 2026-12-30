import Script from "next/script";

const DEFAULT_GTM_ID = "GTM-5BF74BWF";

/**
 * Loads Google Tag Manager (GTM-5BF74BWF by default, overridable via NEXT_PUBLIC_GTM_ID)
 * and initializes dataLayer / gtag across the site. Optionally loads GA4 when
 * NEXT_PUBLIC_GA_MEASUREMENT_ID is configured.
 */
export function AnalyticsScripts() {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  const gtmId = (
    process.env.NEXT_PUBLIC_GTM_ID?.trim() || DEFAULT_GTM_ID
  ).replace(/[^A-Za-z0-9-]/g, "");

  if (!gaId && !gtmId) {
    return null;
  }

  return (
    <>
      {gtmId && (
        <>
          <Script
            id="gtm-datalayer-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});gtag('js',new Date());`,
            }}
          />
          <Script
            id="gtm-script"
            src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`}
            strategy="afterInteractive"
          />
        </>
      )}

      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
            strategy="afterInteractive"
          />
          <Script
            id="ga4-config"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId.replace(/[^A-Za-z0-9-]/g, "")}',{anonymize_ip:true});`,
            }}
          />
        </>
      )}
    </>
  );
}
