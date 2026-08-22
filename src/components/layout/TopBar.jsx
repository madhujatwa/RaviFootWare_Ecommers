const TopBar = () => {
  return (
    <div className="w-full bg-[#171717] text-white">
      <div className="mx-auto flex h-8 max-w-[1200px] items-center justify-between px-4 text-[11px] sm:px-6">

        {/* Left */}
        <p className="font-medium">
          Welcome to FootWare!
        </p>

        {/* Right */}
        <div className="hidden items-center gap-4 sm:flex">
          <a
            href="#"
            className="transition-colors hover:text-[#e85d04]"
          >
            Wholesale Portal
          </a>

          <span className="text-gray-500">|</span>

          <a
            href="#"
            className="transition-colors hover:text-[#e85d04]"
          >
            Track Order
          </a>

          <span className="text-gray-500">|</span>

          <a
            href="#"
            className="transition-colors hover:text-[#e85d04]"
          >
            Store Locator
          </a>

          <span className="text-gray-500">|</span>

          <a
            href="#"
            className="transition-colors hover:text-[#e85d04]"
          >
            Help & Support
          </a>
        </div>

      </div>
    </div>
  );
};

export default TopBar;