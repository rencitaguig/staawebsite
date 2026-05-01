import { BookOpen, Users, Award } from 'lucide-react';

export default function Academics() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-staa-green text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">Our Academics</h1>
          <p className="text-xl mt-2">Comprehensive curriculum designed for student success</p>
        </div>
      </section>

      {/* Academic Levels */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-staa-dark-green mb-12 text-center">Academic Levels</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="bg-staa-green text-white w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <BookOpen size={24} />
              </div>
              <h3 className="text-xl font-bold text-staa-dark-green mb-3">Preschool</h3>
              <p className="text-gray-600 mb-4">
                Early childhood development focusing on basic literacy and numeracy with emphasis on play-based learning.
              </p>
              <ul className="text-gray-600 text-sm space-y-2">
                <li>• Pre-K (Age 3-4)</li>
                <li>• Kinder (Age 4-5)</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="bg-staa-green text-white w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold text-staa-dark-green mb-3">Elementary</h3>
              <p className="text-gray-600 mb-4">
                Comprehensive foundation building strong fundamentals in all subjects including values education.
              </p>
              <ul className="text-gray-600 text-sm space-y-2">
                <li>• Grades 1-6</li>
                <li>• Age 6-12</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="bg-staa-green text-white w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <Award size={24} />
              </div>
              <h3 className="text-xl font-bold text-staa-dark-green mb-3">Junior High School</h3>
              <p className="text-gray-600 mb-4">
                Advanced academic program with specialized subjects and enrichment activities.
              </p>
              <ul className="text-gray-600 text-sm space-y-2">
                <li>• Grades 7-10</li>
                <li>• Age 13-16</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Subjects */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-staa-dark-green mb-12 text-center">Core Subjects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              'English Language Arts',
              'Mathematics',
              'Science',
              'Social Studies',
              'Filipino',
              'Physical Education',
              'Music & Arts',
              'Information Technology',
              'Values Education',
              'Mandarin Chinese',
              'Araling Panlipunan',
              'MAPEH (Music, Arts, PE, Health)',
            ].map((subject, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow flex items-center">
                <div className="w-3 h-3 bg-staa-green rounded-full mr-3"></div>
                <span className="text-gray-700 font-semibold">{subject}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extracurricular */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-staa-dark-green mb-12 text-center">Extracurricular Activities</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-lg font-bold text-staa-green mb-4">Sports</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Basketball</li>
                <li>• Volleyball</li>
                <li>• Badminton</li>
                <li>• Chess</li>
                <li>• Table Tennis</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-lg font-bold text-staa-green mb-4">Arts & Culture</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Drama Club</li>
                <li>• Music Ensemble</li>
                <li>• Visual Arts</li>
                <li>• Dance</li>
                <li>• Choir</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-lg font-bold text-staa-green mb-4">Academic Clubs</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Math Club</li>
                <li>• Science Club</li>
                <li>• Debate Society</li>
                <li>• Robotics Club</li>
                <li>• Computer Club</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-lg font-bold text-staa-green mb-4">Service</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Student Council</li>
                <li>• Community Service</li>
                <li>• Scouts of the Philippines</li>
                <li>• Social Action Programs</li>
                <li>• Environmental Club</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-staa-dark-green mb-12 text-center">Special Programs</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border-l-4 border-staa-green">
              <h3 className="text-lg font-bold text-staa-dark-green mb-3">Advanced Placement</h3>
              <p className="text-gray-600">
                Accelerated programs for academically gifted students with specialized curriculum and mentorship.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border-l-4 border-staa-light-green">
              <h3 className="text-lg font-bold text-staa-dark-green mb-3">Tutorial Support</h3>
              <p className="text-gray-600">
                Individualized assistance for students who need additional support in academics.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border-l-4 border-staa-green">
              <h3 className="text-lg font-bold text-staa-dark-green mb-3">Language Programs</h3>
              <p className="text-gray-600">
                Comprehensive English and Mandarin Chinese programs to develop multilingual proficiency.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border-l-4 border-staa-light-green">
              <h3 className="text-lg font-bold text-staa-dark-green mb-3">Technology Integration</h3>
              <p className="text-gray-600">
                Modern ICT programs preparing students for the digital age and future careers.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
