import Image from "next/image";
import type { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

/**
 * Shared two-column authentication shell with the healthcare hero section
 * on the left and the form container on the right.
 */
export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[linear-gradient(135deg,#29314F_0%,#222940_100%)] flex items-center justify-center p-4 sm:p-6 xl:p-6 font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif]">
      <div className="w-full max-w-[480px] sm:max-w-[520px] lg:w-[92.22vw] lg:max-w-[1328px] lg:min-h-[640px] xl:min-h-[min(710px,calc(100vh-48px))] rounded-[24px] lg:rounded-[28px] overflow-hidden shadow-[0_28px_70px_-15px_rgba(8,12,28,0.55)] flex flex-col lg:flex-row">
        {/* Left-side healthcare hero section (hidden on mobile and narrow tablets) */}
        <section
          aria-label="ABC Healthcare AI introduction"
          className="hidden lg:flex lg:w-[55.7%] relative shrink-0 overflow-hidden bg-[#102943] flex-col"
        >
          <Image
            src="/images/healthcare-hero.jpg"
            alt=""
            aria-hidden="true"
            fill
            preload
            sizes="(min-width: 1024px) 56vw, 0px"
            className="object-cover object-center select-none pointer-events-none"
          />

          {/* Dark navy gradient overlay toward the upper-left for text readability */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(135deg,rgba(16,41,67,0.92)_0%,rgba(16,41,67,0.65)_48%,rgba(33,71,121,0.16)_80%,rgba(16,41,67,0.22)_100%)] pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_24%_28%,rgba(16,41,67,0.78)_0%,rgba(16,41,67,0.38)_48%,transparent_74%)] pointer-events-none"
          />

          {/* Two subtle curved decorative lines in the upper-right */}
          <svg
            aria-hidden="true"
            viewBox="0 0 360 240"
            fill="none"
            className="absolute top-0 right-0 w-[260px] lg:w-[300px] xl:w-[360px] h-auto pointer-events-none"
          >
            <path
              d="M90 -20 C 175 45, 250 110, 375 155"
              stroke="rgba(255, 255, 255, 0.11)"
              strokeWidth="1.25"
            />
            <path
              d="M150 -25 C 225 32, 290 88, 380 118"
              stroke="rgba(146, 92, 255, 0.16)"
              strokeWidth="1.25"
            />
          </svg>

          {/* Hero branding and headline */}
          <div className="relative z-10 px-10 pt-10 xl:px-[62px] xl:pt-[50px]">
            <p className="text-[36px] xl:text-[44px] font-bold leading-none tracking-[-0.02em] text-white">
              ABC
            </p>

            <div className="mt-8 xl:mt-[45px] h-[5px] xl:h-[6px] w-[54px] xl:w-[62px] rounded-full bg-[#925CFF]" />

            <h2 className="mt-5 xl:mt-[24px] text-left text-[36px] xl:text-[44px] font-bold leading-[1.1] tracking-[-0.02em] text-white">
              Build the future
              <br />
              of healthcare <span className="text-[#925CFF]">with AI.</span>
            </h2>

            <p className="mt-3.5 xl:mt-[16px] text-left text-[17px] xl:text-[20px] font-normal leading-[1.45] text-[#D4DEEB]">
              Smart, accessible, and personalized
              <br />
              healthcare for everyone.
            </p>
          </div>
        </section>

        {/* Right-side authentication form container */}
        <section className="w-full min-w-0 lg:w-[44.3%] bg-[#F6F4FA] flex flex-col p-6 sm:px-9 sm:py-9 lg:px-10 lg:py-10 xl:px-[52px] xl:pt-[62px] xl:pb-[56px]">
          <div className="mx-auto w-full min-w-0 max-w-[488px] flex-1 flex flex-col">
            {children}
          </div>
        </section>
      </div>
    </main>
  );
}
