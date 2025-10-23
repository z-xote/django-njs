import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="font-sans min-h-screen p-8 bg-white dark:bg-black">
      {/* Nicourt Logo - Top Left */}
      <div className="mb-8">
        <Link href="/">
          <Image
            className="dark:invert"
            src="/nicourt.svg"
            alt="Nicourt logo"
            width={140}
            height={35}
            priority
          />
        </Link>
      </div>

      {/* Centered Content */}
      <div className="flex flex-col items-center justify-center" style={{ minHeight: 'calc(100vh - 120px)' }}>
        <div className="max-w-md w-full text-center space-y-6">
          {/* 404 Display */}
          <div className="space-y-2">
            <h1 className="text-[64px] font-medium leading-none tracking-tight text-black dark:text-white">
              404
            </h1>
            <h2 className="text-lg font-medium text-black dark:text-white">
              Page Not Found
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              The page you&apos;re looking for doesn&apos;t exist or has been moved.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 items-center justify-center flex-col sm:flex-row pt-4">
            <Link
              href="/"
              className="rounded-full transition-colors flex items-center justify-center bg-black dark:bg-white text-white dark:text-black gap-2 hover:bg-gray-800 dark:hover:bg-gray-200 text-sm h-10 px-5 w-full sm:w-auto"
            >
              Back to Home
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-900 text-sm h-10 px-5 w-full sm:w-auto"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}