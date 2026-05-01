import { CheckCircle } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-staa-green text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">About STAA</h1>
          <p className="text-xl mt-2">Discover our heritage, mission, and commitment to excellence</p>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-staa-dark-green mb-4">Our History</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              St. Teresa of Avila Academy Inc. was established in 2005 with a vision to provide quality education rooted in Christian values. Over the years, we have grown into a premier educational institution known for academic excellence and character development.
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Our school has consistently maintained high standards in both academics and extracurricular activities, producing graduates who excel in their chosen fields and contribute meaningfully to society.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-staa-dark-green mb-12 text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {[
              { title: 'Excellence', description: 'Striving for the highest standards in all endeavors' },
              { title: 'Integrity', description: 'Upholding honesty and moral principles' },
              { title: 'Compassion', description: 'Showing care and concern for others' },
              { title: 'Responsibility', description: 'Accountable for our actions and community' },
              { title: 'Faith', description: 'Rooted in Christian values and teachings' },
              { title: 'Innovation', description: 'Embracing new ideas and continuous improvement' },
            ].map((value, index) => (
              <div key={index} className="flex space-x-4">
                <div className="flex-shrink-0">
                  <CheckCircle className="text-staa-green" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-staa-dark-green mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-staa-dark-green mb-12 text-center">Our Facilities</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Modern Classrooms', description: 'Equipped with interactive technology for enhanced learning' },
              { name: 'Library', description: 'Comprehensive collection of educational resources' },
              { name: 'Science Labs', description: 'State-of-the-art facilities for practical learning' },
              { name: 'Computer Labs', description: 'Advanced technology for digital literacy' },
              { name: 'Sports Facilities', description: 'Complete facilities for physical education' },
              { name: 'Cafeteria', description: 'Nutritious meals in a welcoming environment' },
            ].map((facility, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <h3 className="text-xl font-bold text-staa-green mb-3">{facility.name}</h3>
                <p className="text-gray-600">{facility.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-staa-dark-green mb-12 text-center">Accreditations & Recognition</h2>
          <div className="max-w-2xl mx-auto grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 text-center">
              <p className="text-gray-700 font-semibold">DepEd Registered</p>
              <p className="text-gray-600 text-sm mt-2">Licensed and accredited by Department of Education</p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 text-center">
              <p className="text-gray-700 font-semibold">ISO Certified</p>
              <p className="text-gray-600 text-sm mt-2">Meeting international quality standards</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
