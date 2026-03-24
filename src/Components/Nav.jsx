import { useEffect, useRef, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import logo from "../assets/s2c_logo3.jpg"
import { Link, useLocation } from "react-router-dom";
import { servicesData } from "../data/servicesData";


function Nav() {
  const [open, setOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setDesktopServicesOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Function to check if a link is active
  const isActive = (path) => {
    return location.pathname === path;
  };

  // Function to check if services dropdown should be highlighted
  const isServicesActive = () => {
    return location.pathname.startsWith('/services/');
  };

  // Function to get link class with active state
  const getLinkClass = (path, additionalClasses = "") => {
    const baseClasses = "hover:text-yellow-400";
    const activeClasses = isActive(path) ? "text-yellow-500 font-semibold" : "";
    return `${baseClasses} ${activeClasses} ${additionalClasses}`.trim();
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/">
            <div>
              <img className="h-14 w-auto" src={logo} alt="" loading="eager"
                fetchpriority="high"
                decoding="async" />
            </div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-8 font-medium" aria-label="Main navigation">
            <Link 
              to='/' 
              className={getLinkClass('/')}
            >
              Home
            </Link>
            
            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setDesktopServicesOpen(prev => !prev)}
                className={`flex items-center gap-1 hover:text-yellow-400 font-medium ${
                  isServicesActive() ? "text-yellow-500 font-semibold" : ""
                }`}
              >
                Services
                <ChevronDown
                  size={18}
                  className={`transition-transform ${desktopServicesOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              {desktopServicesOpen && (
                <div className="absolute top-full left-0 mt-3 w-56 bg-white  rounded-lg shadow-lg z-50">
                  <ul>
                    {servicesData.map(service => (
                      <li key={service.id}>
                        <Link
                          to={`/services/${service.id}`}
                          className={`block px-4 py-3 text-sm hover:bg-gray-50 ${
                            location.pathname === `/services/${service.id}` 
                              ? "bg-yellow-50 text-yellow-600 font-medium" 
                              : ""
                          }`}
                          onClick={() => setDesktopServicesOpen(false)}
                        >
                          {service.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* <Link to='/' className="hover:text-yellow-400">Blog</Link> */}
            <Link 
              to='/aboutus' 
              className={getLinkClass('/aboutus')}
            >
              About Us
            </Link>
            
            <Link 
              to='/internship' 
              className={getLinkClass('/internship')}
            >
              Internships
            </Link>
            
            <Link 
              to='/contactus' 
              className={getLinkClass('/contactus')}
            >
              Contact
            </Link>
            
            <Link 
              to='/s2c' 
              className="hover:text-yellow-400 hidden"
            >
              Learn about S2C (Systems2Cloud)
            </Link>

          </nav>



          {/* CTA */}
          <div className="hidden md:block">
            <Link to="/contactus">
              <button className="rounded bg-yellow-500 px-5 py-2 text-white font-semibold hover:bg-yellow-400">
                Enquire Now !
              </button> 
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-slate-700"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${open ? "max-h-screen" : "max-h-0"
          }`}
      >
        <nav className="px-6 pb-6 pt-4 space-y-4 bg-white font-medium">

          <Link
            to="/"
            onClick={() => setOpen(false)}
            className={`block hover:text-yellow-400 ${
              isActive('/') ? "text-yellow-500 font-semibold" : ""
            }`}
          >
            Home
          </Link>

          {/* Mobile Services Dropdown */}
          <div className="space-y-2">
            <button
              onClick={() => setMobileServicesOpen(prev => !prev)}
              className={`flex items-center justify-between w-full hover:text-yellow-400 ${
                isServicesActive() ? "text-yellow-500 font-semibold" : ""
              }`}
            >
              Services
              <ChevronDown
                size={18}
                className={`transition-transform ${mobileServicesOpen ? "rotate-180" : ""
                  }`}
              />
            </button>

            {mobileServicesOpen && (
              <div className="pl-4 space-y-4">
                {servicesData.map(service => (
                  <Link
                    key={service.id}
                    to={`/services/${service.id}`}
                    onClick={() => {
                      setMobileServicesOpen(false);
                      setOpen(false);
                    }}
                    className={`block text-sm hover:text-yellow-400 ${
                      location.pathname === `/services/${service.id}` 
                        ? "text-yellow-600 font-medium" 
                        : "text-gray-600"
                    }`}
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            )}
          </div>


          <Link
            to="/internship"
            onClick={() => setOpen(false)}
            className={`block hover:text-yellow-400 ${
              isActive('/internship') ? "text-yellow-500 font-semibold" : ""
            }`}
          >
            Internships
          </Link>

          <Link
            to="/aboutus"
            onClick={() => setOpen(false)}
            className={`block hover:text-yellow-400 ${
              isActive('/aboutus') ? "text-yellow-500 font-semibold" : ""
            }`}
          >
            About Us
          </Link>

          <Link
            to="/contactus"
            onClick={() => setOpen(false)}
            className={`block hover:text-yellow-400 ${
              isActive('/contactus') ? "text-yellow-500 font-semibold" : ""
            }`}
          >
            Contact
          </Link>

          {/* CTA */}
          <Link to="/contactus" onClick={() => setOpen(false)}>
            <button className="mt-4 w-full rounded-xl bg-yellow-500 py-3 text-white font-semibold hover:bg-yellow-400">
              Enquire Now!
            </button>
          </Link>
        </nav>
      </div>


    </header>
  )
}

export default Nav