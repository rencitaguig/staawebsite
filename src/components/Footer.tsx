import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-staa-dark-green text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4">St. Teresa of Avila Academy</h3>
            <p className="text-gray-200">
              Committed to providing directed training to develop basic skills, knowledge and values.
            </p>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <div className="space-y-3 text-gray-200">
              <div className="flex items-center space-x-2">
                <Phone size={18} />
                <span>(123) 456-7890</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={18} />
                <span>info@staa.edu</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={18} />
                <span>123 Academy Street, City, State</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-200">
              <li><a href="/admissions" className="hover:text-staa-light-green transition">Admissions</a></li>
              <li><a href="/academics" className="hover:text-staa-light-green transition">Academics</a></li>
              <li><a href="/about" className="hover:text-staa-light-green transition">About Us</a></li>
              <li><a href="/contact" className="hover:text-staa-light-green transition">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-staa-light-green pt-8 text-center text-gray-300">
          <p>&copy; {currentYear} St. Teresa of Avila Academy Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
