import React from "react";

const SubscribeSection = () => {
  return (
    <section className="py-16 px-4 md:px-8 bg-gradient-to-r white black">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold mb-6 text-gray-800 dark:text-gray-100">
          Subscribe to our Newsletter
        </h2>
        <p className="mb-8 text-lg text-gray-600 dark:text-gray-300">
          Stay updated with the latest news and special offers.
        </p>
        <form className="flex flex-col sm:flex-row gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-5 py-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
          />
          <button
            type="submit"
            className="px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default SubscribeSection;
