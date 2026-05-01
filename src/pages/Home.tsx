import { Link } from 'react-router-dom';
import { Award, Users, BookOpen, Heart } from 'lucide-react';

// 1. Import the image. 
// Assuming Home.jsx is in src/pages/ or src/components/, use "../assets/..."
import heroImage from '../assets/hero2_image.jpg';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative text-white py-40 bg-cover bg-center"
        style={{
          // 2. Use the imported variable here
          backgroundImage: `url(${heroImage})`,
        }}
      >
        {/* Green to White Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-staa-green to-black opacity-75"></div>
        
        {/* Content */}
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Welcome to St. Teresa of Avila Academy
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Nurturing excellence, developing character, inspiring futures
          </p>
          <Link to="/admissions" className="inline-block px-6 py-3 bg-white hover:bg-gray-100 text-staa-green rounded-lg transition-colors duration-300 font-semibold">
            Apply Now
          </Link>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border-l-4 border-staa-green">
              <h2 className="text-3xl font-bold text-staa-green mb-4">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed">
                St. Teresa of Avila Academy Inc. commits to itself to provide directed training to the young at this early stage in developing basic skills, knowledge and values to become independent, self-sufficient and truly Christian Filipinos.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border-l-4 border-staa-light-green">
              <h2 className="text-3xl font-bold text-staa-green mb-4">Our Vision</h2>
              <p className="text-gray-700 leading-relaxed">
                St. Teresa of Avila Academy strives for excellence, enabling our students to achieve their highest potential in all areas of the curriculum who will succeed and contribute responsibly in a global community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-staa-dark-green mb-12 text-center">Why Choose STAA?</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 text-center">
              <div className="bg-staa-green text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen size={32} />
              </div>
              <h3 className="text-xl font-bold text-staa-dark-green mb-3">Quality Education</h3>
              <p className="text-gray-600">Comprehensive curriculum designed for academic excellence</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 text-center">
              <div className="bg-staa-green text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={32} />
              </div>
              <h3 className="text-xl font-bold text-staa-dark-green mb-3">Expert Faculty</h3>
              <p className="text-gray-600">Dedicated teachers committed to student growth</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 text-center">
              <div className="bg-staa-green text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-bold text-staa-dark-green mb-3">Achievement</h3>
              <p className="text-gray-600">Strong track record of student success</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 text-center">
              <div className="bg-staa-green text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart size={32} />
              </div>
              <h3 className="text-xl font-bold text-staa-dark-green mb-3">Character Building</h3>
              <p className="text-gray-600">Developing values and Christian principles</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-staa-green text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Join Our Community?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Take the first step towards an exceptional educational experience
          </p>
          <Link to="/contact" className="inline-block px-6 py-3 bg-white hover:bg-gray-100 text-staa-green border-2 border-staa-green rounded-lg transition-colors duration-300 font-semibold">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}