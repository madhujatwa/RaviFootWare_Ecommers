const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-black text-white">

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <h2 className="text-xl font-bold">
              FootWare
            </h2>

            <p className="mt-4 max-w-xs text-sm leading-6 text-gray-400">
              A footwear marketplace connecting
              distributors and wholesalers.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-semibold">
              Shop
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white">
                  Men
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white">
                  Women
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white">
                  Kids
                </a>
              </li>
            </ul>
          </div>

          {/* Business */}
          <div>
            <h3 className="font-semibold">
              Business
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white">
                  Become a Wholesaler
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white">
                  Distributor
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold">
              Support
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-gray-400">
              <li>
                Help Center
              </li>

              <li>
                Privacy Policy
              </li>

              <li>
                Terms & Conditions
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-10 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} FootWare. All rights reserved.
        </div>

      </div>

    </footer>
  );
};

export default Footer;