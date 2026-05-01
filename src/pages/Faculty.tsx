import { Award, Users } from 'lucide-react';

export default function Faculty() {
  const facultyMembers = [
    {
      name: 'Dr. Maria Santos',
      position: 'School Principal',
      qualification: 'Ed.D. in Educational Management',
      experience: '15 years',
    },
    {
      name: 'Mr. John Cruz',
      position: 'Academic Director',
      qualification: 'M.A. in Curriculum and Instruction',
      experience: '12 years',
    },
    {
      name: 'Ms. Ana Reyes',
      position: 'Preschool Coordinator',
      qualification: 'B.A. in Early Childhood Education',
      experience: '10 years',
    },
    {
      name: 'Mr. Robert Lim',
      position: 'Mathematics Department Head',
      qualification: 'M.S. in Mathematics Education',
      experience: '14 years',
    },
    {
      name: 'Ms. Linda Fernandez',
      position: 'Science Department Head',
      qualification: 'M.S. in Science Education',
      experience: '13 years',
    },
    {
      name: 'Mr. David Gómez',
      position: 'Languages Department Head',
      qualification: 'M.A. in Linguistics',
      experience: '11 years',
    },
    {
      name: 'Ms. Christine Uy',
      position: 'Values Education Coordinator',
      qualification: 'B.A. in Religious Education',
      experience: '9 years',
    },
    {
      name: 'Mr. Albert Santos',
      position: 'Physical Education Director',
      qualification: 'B.P.Ed with Coaching Certification',
      experience: '8 years',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-staa-green text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">Our Faculty</h1>
          <p className="text-xl mt-2">Dedicated educators committed to student excellence</p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="section-title mb-6">Meet Our Educators</h2>
            <p className="text-gray-700 leading-relaxed">
              Our faculty consists of highly qualified and experienced educators who are passionate about teaching and dedicated to fostering an environment of academic excellence and personal growth. Each member brings unique expertise and a commitment to our school's mission.
            </p>
          </div>
        </div>
      </section>

      {/* Faculty Directory */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-staa-dark-green mb-12 text-center">Faculty Directory</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {facultyMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-staa-green rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="text-white" size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-staa-dark-green">{member.name}</h3>
                    <p className="text-staa-green font-semibold text-sm mb-2">{member.position}</p>
                    <p className="text-gray-600 text-sm mb-1">
                      <span className="font-semibold">Education:</span> {member.qualification}
                    </p>
                    <p className="text-gray-600 text-sm">
                      <span className="font-semibold">Experience:</span> {member.experience}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Development */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-staa-dark-green mb-12 text-center">Professional Development</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 text-center">
              <Award className="text-staa-green mx-auto mb-4" size={40} />
              <h3 className="text-lg font-bold text-staa-dark-green mb-3">Continuous Learning</h3>
              <p className="text-gray-600">Regular training and professional development programs</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 text-center">
              <Award className="text-staa-green mx-auto mb-4" size={40} />
              <h3 className="text-lg font-bold text-staa-dark-green mb-3">Certifications</h3>
              <p className="text-gray-600">Advanced qualifications and specialized training</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 text-center">
              <Award className="text-staa-green mx-auto mb-4" size={40} />
              <h3 className="text-lg font-bold text-staa-dark-green mb-3">Mentorship</h3>
              <p className="text-gray-600">Collaborative environment for professional growth</p>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-staa-dark-green mb-12 text-center">Our Teaching Philosophy</h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border-l-4 border-staa-green">
                <h3 className="font-bold text-staa-dark-green mb-2">Student-Centered Learning</h3>
                <p className="text-gray-600">
                  We focus on individualized learning paths that respect each student's unique abilities and learning styles.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border-l-4 border-staa-light-green">
                <h3 className="font-bold text-staa-dark-green mb-2">Holistic Development</h3>
                <p className="text-gray-600">
                  Education extends beyond academics to encompass social, emotional, and spiritual growth.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border-l-4 border-staa-green">
                <h3 className="font-bold text-staa-dark-green mb-2">Active Engagement</h3>
                <p className="text-gray-600">
                  We employ interactive teaching methods that encourage critical thinking and participation.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border-l-4 border-staa-light-green">
                <h3 className="font-bold text-staa-dark-green mb-2">Values-Based Education</h3>
                <p className="text-gray-600">
                  Character development and Christian values are integrated throughout the curriculum.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
