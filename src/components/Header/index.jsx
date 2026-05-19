import logo from '../../assets/logo.jpg';

const Header = () => {
  return (
    <header className="bg-white border-b-1 border-(--border-grey)">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/*Logo */}
          <div className="">
            <img src={logo} alt="Logo" className="w-[170px] object-contain" />
          </div>

          {/*Navigation */}
          <nav className="hidden md:flex space-x-10">
            <a href="#" className="text-text text-sm font-normal" title="Home">
              Home
            </a>
            <a
              href="#"
              className="text-text text-sm font-normal"
              title="Services"
            >
              Services
            </a>
            <a
              href="#"
              className="text-text text-sm font-normal"
              title="Hire Engineer"
            >
              Hire Engineer
            </a>
            <a
              href="#"
              className="text-text text-sm font-normal"
              title="Insights"
            >
              Insights
            </a>
            <a
              href="#"
              className="text-text text-sm font-normal"
              title="Contact Us"
            >
              Contact Us
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
