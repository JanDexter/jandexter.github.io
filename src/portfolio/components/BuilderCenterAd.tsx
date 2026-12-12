import { ExternalLink } from "lucide-react";
import { AwsLogo } from "./AwsLogo";
import {
  BUILDER_CENTER_ANCHOR_ID,
  BUILDER_CENTER_INVITE_URL,
  builderCenterPromo,
} from "../data/builder-center-promo";

/**
 * AWS Builder Center mini-ad placed first inside `#articles`.
 * Retains the portfolio's sharp neo-brutalist card geometry while using flat
 * AWS Builder Center colors and verbatim SVG brand/mosaic assets from builder.aws.com.
 */
export function BuilderCenterAd() {
  return (
    <a
      id={BUILDER_CENTER_ANCHOR_ID}
      href={BUILDER_CENTER_INVITE_URL}
      target="_blank"
      rel="noopener"
      aria-labelledby="free-skill-builder-premium-heading"
      className="block no-underline scroll-mt-8 mb-6 bg-card text-card-foreground border-3 border-primary shadow-[6px_6px_0px_0px_#FF6200] hover:shadow-[3px_3px_0px_0px_#FF6200] hover:translate-x-[3px] hover:translate-y-[3px] transition-all group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {/* Top Builder Center identity bar — flat #16191f surface + verbatim _kernel-identity lockup */}
      <div className="border-b-3 border-primary bg-[#16191f] text-white px-5 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <AwsLogo size={20} className="mx-1 text-white flex-shrink-0" smileColor="#FF6200" />
          {/* Verbatim Builder Center 5x5 pixel-weave identifier */}
          <img
            src="/logos/builder-center.svg"
            alt=""
            width={28}
            height={28}
            className="w-7 h-7 flex-shrink-0"
            aria-hidden="true"
          />
          <span
            className="text-xs sm:text-sm font-bold tracking-wide"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            Builder Center
          </span>
        </div>

        <span
          className="bg-[#FF9900] text-[#16191f] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider"
          style={{ fontFamily: "'Space Mono', monospace" }}
        >
          {builderCenterPromo.badge}
        </span>
      </div>

      {/* Card body */}
      <div className="p-6 grid md:grid-cols-[1fr_auto] gap-6 items-center">
        <div>
          <p
            className="text-xs uppercase tracking-[0.14em] text-[#A6360D] dark:text-[#FF9900] font-bold"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            {builderCenterPromo.eyebrow}
          </p>
          <h3
            id="free-skill-builder-premium-heading"
            className="mt-1.5 text-xl md:text-2xl font-bold leading-snug"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {builderCenterPromo.headline}
          </h3>
          <p
            className="mt-2 text-sm text-muted-foreground max-w-2xl leading-relaxed"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {builderCenterPromo.summary}
          </p>
          <span
            className="mt-4 inline-flex items-center gap-2 bg-[#FF9900] group-hover:bg-[#FA6F00] text-[#16191f] border-3 border-primary px-4 py-2 text-xs font-bold shadow-[4px_4px_0px_0px_#1a1a1a] transition-colors"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            {builderCenterPromo.ctaLabel} <ExternalLink size={14} aria-hidden="true" />
          </span>
        </div>

        {/* Verbatim 4x4 GlyphTile composition from builder.aws.com/student-rewards */}
        <div
          aria-hidden="true"
          className="hidden md:grid grid-cols-4 grid-rows-4 w-[144px] h-[144px] flex-shrink-0"
        >
          <span className="col-start-4 row-start-1 bg-[#b052ff] text-black block w-9 h-9">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="w-full h-full block">
              <path
                fill="currentColor"
                d="M16.2834 44.8381C17.2914 29.6393 29.4819 17.4489 44.6817 16.4398C45.7884 16.3663 46.7218 17.2546 46.7218 18.3634V28.3479C46.7218 29.3359 45.9732 30.1612 44.9904 30.2631C37.1584 31.0726 30.9162 37.3159 30.1056 45.1479C30.0037 46.1306 29.1784 46.8793 28.1904 46.8793H18.2059C17.0971 46.8793 16.2099 45.9448 16.2823 44.8391L16.2834 44.8381Z"
              />
            </svg>
          </span>

          <span className="col-start-1 row-start-2 bg-[#6ee750] text-black block w-9 h-9">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="w-full h-full block">
              <path
                fill="currentColor"
                d="M10.7332 32.7688C21.3433 33.4725 29.8547 41.9828 30.5583 52.593C30.6092 53.3648 29.9893 54.0178 29.2156 54.0178H22.2458C21.5557 54.0177 20.98 53.4952 20.9089 52.8088C20.3435 47.3415 15.9846 42.9827 10.5173 42.4172C9.83099 42.3461 9.30835 41.7705 9.30835 41.0803V34.1106C9.30835 33.3369 9.96045 32.7171 10.7332 32.7688ZM52.7283 32.7043C53.5317 32.6487 54.2164 33.2847 54.2166 34.0901V40.9661C54.2165 41.6716 53.6878 42.272 52.9861 42.3459C47.5408 42.92 43.2008 47.2591 42.6267 52.7053C42.5527 53.407 41.9524 53.9358 41.2468 53.9358H34.3708C33.5655 53.9356 32.9294 53.2519 32.9851 52.4475C33.7178 41.8953 42.176 33.4371 52.7283 32.7043ZM41.2761 8.98267C41.9664 8.98267 42.543 9.50523 42.614 10.1917C43.1795 15.6589 47.5383 20.0178 53.0056 20.5833C53.6918 20.6545 54.2136 21.2301 54.2136 21.9202V28.8899C54.2136 29.6637 53.5616 30.2835 52.7888 30.2317C42.1788 29.5278 33.6683 21.0175 32.9646 10.4075C32.9137 9.63576 33.5328 8.9829 34.3064 8.98267H41.2761ZM29.0623 8.9895C29.8677 8.98951 30.5047 9.67329 30.449 10.4778C29.7164 21.0302 21.2573 29.4884 10.7048 30.2209C9.90132 30.2766 9.21659 29.6406 9.21655 28.8352V21.9592C9.21666 21.2538 9.74551 20.6544 10.447 20.5803C15.8923 20.0062 20.2333 15.6662 20.8074 10.22C20.8814 9.51845 21.4809 8.98963 22.1863 8.9895H29.0623Z"
              />
            </svg>
          </span>

          <span className="col-start-3 row-start-2 bg-[#ff6200] text-black block w-9 h-9">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="w-full h-full block">
              <path
                fill="currentColor"
                d="M31.5788 46.7365C39.9502 46.7365 46.7366 39.9501 46.7366 31.5787C46.7366 23.2073 39.9502 16.4209 31.5788 16.4209C23.2073 16.4209 16.421 23.2073 16.421 31.5787C16.421 39.9501 23.2073 46.7365 31.5788 46.7365Z"
              />
            </svg>
          </span>

          <span className="col-start-4 row-start-2 bg-[#0578ff] text-black block w-9 h-9">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="w-full h-full block">
              <path
                fill="currentColor"
                d="M51.3725 47.4283C51.3725 48.4487 50.4797 49.2381 49.4576 49.1301C40.4982 48.1813 33.5194 40.6501 33.5205 31.5005C33.5216 22.3509 40.4982 14.8186 49.4576 13.8699C50.4797 13.7619 51.3725 14.5512 51.3725 15.5717L51.3725 47.4283Z"
              />
              <path
                fill="currentColor"
                d="M12.0606 15.5717C12.0606 14.5512 12.9534 13.7619 13.9755 13.8699C22.9349 14.8186 29.9137 22.3499 29.9126 31.4995C29.9126 40.649 22.9338 48.1803 13.9744 49.129C12.9534 49.2381 12.0606 48.4487 12.0606 47.4283L12.0606 15.5717Z"
              />
            </svg>
          </span>

          <span className="col-start-2 row-start-3 bg-[#ff4d8b] text-black block w-9 h-9">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="w-full h-full block">
              <path
                fill="currentColor"
                d="M31.5788 46.7365C39.9502 46.7365 46.7366 39.9501 46.7366 31.5787C46.7366 23.2073 39.9502 16.4209 31.5788 16.4209C23.2073 16.4209 16.421 23.2073 16.421 31.5787C16.421 39.9501 23.2073 46.7365 31.5788 46.7365Z"
              />
            </svg>
          </span>

          <span className="col-start-4 row-start-3 bg-[#6ee750] text-black block w-9 h-9">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="w-full h-full block">
              <path
                fill="currentColor"
                d="M39.7183 11.1371C38.7079 26.3673 26.4917 38.5834 11.2616 39.5939C10.1533 39.6675 9.21655 38.7779 9.21655 37.6662V27.662C9.21655 26.6723 9.9669 25.8448 10.9509 25.7424C18.7984 24.9311 25.0544 18.6751 25.8668 10.8276C25.9693 9.84246 26.7956 9.09326 27.7864 9.09326H37.7907C38.9012 9.09326 39.7908 10.0289 39.7183 11.1383V11.1371Z"
              />
              <path
                fill="currentColor"
                d="M23.7148 51.8628C24.7253 36.6327 36.9414 24.4166 52.1715 23.4061C53.2798 23.3325 54.2166 24.2221 54.2166 25.3338V35.338C54.2166 36.3277 53.4662 37.1552 52.4823 37.2576C44.6347 38.0689 38.3788 44.3249 37.5663 52.1724C37.4639 53.1575 36.6376 53.9067 35.6467 53.9067H25.6425C24.5319 53.9067 23.6423 52.9711 23.7148 51.8617V51.8628Z"
              />
            </svg>
          </span>
        </div>
      </div>
    </a>
  );
}
