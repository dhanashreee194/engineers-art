import { Helmet } from 'react-helmet-async'

/**
 * Loads Google Analytics only when VITE_GA_MEASUREMENT_ID is set.
 * Search Console verification uses VITE_GSC_VERIFICATION.
 * Neither ID is in the repo — add them in the Vercel project env when ready.
 */
export function Analytics() {
  const ga = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined
  const gsc = import.meta.env.VITE_GSC_VERIFICATION as string | undefined

  if (!ga && !gsc) return null

  return (
    <Helmet>
      {gsc ? <meta name="google-site-verification" content={gsc} /> : null}
      {ga ? (
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} />
      ) : null}
      {ga ? (
        <script>
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga}');`}
        </script>
      ) : null}
    </Helmet>
  )
}
