import React from 'react';
import Link from 'next/link';

const FooterSection = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Top area: Brand and Navigation */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-8 md:mb-0">
            <Link
              href="/"
              className="text-2xl font-bold text-gray-800 dark:text-gray-100"
            >
             FRESH MARKET
            </Link>
          </div>
          <div className="flex space-x-6">
            <Link
              href="/about"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100"
            >
              Contact
            </Link>
            <Link
              href="/terms"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100"
            >
              Terms
            </Link>
            <Link
              href="/privacy"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100"
            >
              Privacy
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-8 text-center">
          <p className="text-base text-gray-600 dark:text-gray-400">
            &copy; 2025 FRESH MARKET. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
