import { CheckCircle, FileText, Calendar, Users } from 'lucide-react';

export default function Admissions() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-staa-green text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">Admissions</h1>
          <p className="text-xl mt-2">Join our community of learners and achievers</p>
        </div>
      </section>

      {/* Admissions Timeline */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-staa-dark-green mb-12 text-center">Admissions Timeline</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {[
              { month: 'November - December', event: 'Admissions open for the next school year' },
              { month: 'January - February', event: 'Entrance Examination and Interviews' },
              { month: 'March - April', event: 'Announcement of results and acceptances' },
              { month: 'April - May', event: 'Registration and enrollment' },
              { month: 'June - July', event: 'Orientation and preparation for school year' },
              { month: 'August', event: 'School year starts' },
            ].map((item, index) => (
              <div key={index} className="flex space-x-4">
                <div className="flex-shrink-0">
                  <Calendar className="text-staa-green" size={24} />
                </div>
                <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 flex-1">
                  <h3 className="font-bold text-staa-dark-green mb-1">{item.month}</h3>
                  <p className="text-gray-600">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12">Admission Requirements</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div>
              <h3 className="text-xl font-bold text-staa-green mb-6 flex items-center">
                <FileText className="mr-2" />
                Documents Required
              </h3>
              <ul className="space-y-3">
                {[
                  'Birth Certificate (PSA certified copy)',
                  'Report Card (previous school)',
                  'Medical Certificate',
                  'Immunization Record',
                  'NBI/Police Clearance (parents)',
                  'Passport-sized photos (4x6)',
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <CheckCircle className="text-staa-green flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-staa-green mb-6 flex items-center">
                <Users className="mr-2" />
                Selection Process
              </h3>
              <ul className="space-y-3">
                {[
                  'Application Form Submission',
                  'Entrance Examination',
                  'Interview with School Official',
                  'Review of Academic Records',
                  'Psychological Evaluation',
                  'Final Decision & Acceptance',
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <CheckCircle className="text-staa-green flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Grade Levels */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12">Open Admission by Level</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-staa-green mb-4">Preschool</h3>
              <p className="text-gray-600 mb-4">
                <span className="font-semibold">Ages:</span> 3-5 years old
              </p>
              <p className="text-gray-600">
                We offer Pre-K and Kindergarten programs with limited slots.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-staa-green mb-4">Elementary</h3>
              <p className="text-gray-600 mb-4">
                <span className="font-semibold">Grades:</span> 1-6
              </p>
              <p className="text-gray-600">
                Open admissions for selected grade levels with available slots.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-staa-green mb-4">Junior High</h3>
              <p className="text-gray-600 mb-4">
                <span className="font-semibold">Grades:</span> 7-10
              </p>
              <p className="text-gray-600">
                Competitive entrance examination required for admission.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Financial Information */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12">Financial Information</h2>
          <div className="max-w-3xl mx-auto card">
            <h3 className="text-xl font-bold text-staa-green mb-6">Tuition & Fees</h3>
            <p className="text-gray-700 mb-6">
              Tuition fees vary based on the level and are competitive with other schools offering quality education. Payment plans and scholarships are available for qualified students.
            </p>
            <div className="space-y-4">
              <div className="flex justify-between pb-4 border-b">
                <span className="text-gray-700 font-semibold">Payment Schedule</span>
                <span className="text-gray-600">Monthly or Semi-Annual</span>
              </div>
              <div className="flex justify-between pb-4 border-b">
                <span className="text-gray-700 font-semibold">Registration Fee</span>
                <span className="text-gray-600">Non-refundable</span>
              </div>
              <div className="flex justify-between pb-4 border-b">
                <span className="text-gray-700 font-semibold">Scholarship Programs</span>
                <span className="text-gray-600">Available for qualified students</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700 font-semibold">Financial Aid</span>
                <span className="text-gray-600">Contact admissions office</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-staa-dark-green mb-6">Ready to Apply?</h2>
          <p className="text-gray-700 mb-8 max-w-2xl mx-auto">
            Contact our admissions office for more information about our programs and to schedule a school tour.
          </p>
          <div className="space-y-4">
            <p className="text-lg">
              <span className="font-semibold">Email:</span> admissions@staa.edu
            </p>
            <p className="text-lg">
              <span className="font-semibold">Phone:</span> (123) 456-7890
            </p>
            <p className="text-lg">
              <span className="font-semibold">Office Hours:</span> Monday - Friday, 8:00 AM - 5:00 PM
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
