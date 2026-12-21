import { useEffect } from "react";
import { initGA, logPageView } from "../utils/analytics";
import Head from "next/head";
import Navbar from "../layouts/Navbar";
import Footer from "../layouts/Footer";
import Script from "next/script";

const SITE_URL = "https://cameronclifford.com";
const DEFAULT_SHARE_IMAGE = "/og/og-default.png";

// Facebook and friends need a full URL for og:image. Sanity images already
// have one; our own files in public/ are site paths.
const absoluteUrl = (image) => {
  const path = image || DEFAULT_SHARE_IMAGE;
  return path.startsWith("http") ? path : `${SITE_URL}${path}`;
};

export default function Layout({ meta, children }) {
  // GA3 - will be depricated in July 2023
  // useEffect(() => {
  //   if (!window.GA_INITIALIZED) {
  //     initGA();
  //     window.GA_INITIALIZED = true;
  //   }
  //   logPageView();
  // }, []);

  return (
    <div>
      <Head>
        <title>{`${meta.title} | Cameron Clifford`}</title>
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link
          rel="icon"
          href="/favicon-32x32.png"
          type="image/png"
          sizes="32x32"
        />
        <link
          rel="icon"
          href="/favicon-16x16.png"
          type="image/png"
          sizes="16x16"
        />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#284B63" />
        <meta property="og:title" content={meta.title} />
        <meta property="og:type" content={meta.type} />
        <meta property="og:image" content={absoluteUrl(meta.image)} />
        <meta property="og:url" content={`${SITE_URL}${meta.url}`} />
        <meta property="og:site_name" content="Cameron Clifford" />
        <meta name="description" content={meta.desc} />
      </Head>
      {/* Google Tag Manager  */}
      <Script
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-KKB5V23');
      `,
        }}
      />
      {/* End Google Tag Manager */}
      <noscript
        dangerouslySetInnerHTML={{
          __html: `<iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-KKB5V23"
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        ></iframe>`,
        }}
      />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
