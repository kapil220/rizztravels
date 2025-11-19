// components/sections/AboutUs.jsx
import Image from 'next/image';

export default function AboutUs() {
  return (
    <section id="about" className="py-20 bg-gray-700">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">About Our Travel Agency</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="flex flex-col md:flex-row items-center">
          <div className="w-full md:w-1/2 mb-10 md:mb-0 md:pr-10">
            <h3 className="text-2xl font-semibold mb-4 text-gray-800">Creating Unforgettable Travel Experiences Since 2007</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              At Rizz Tours and Travels, we believe travel is essential. It's how we grow, connect, and recharge. Since 2007, we've been your expert partner in this pursuit, leveraging over 15 years of industry insight to deliver more than just a vacation—we deliver peace of mind.
            </p>
            <div className="text-gray-600 mb-8 leading-relaxed">
              <p className="font-semibold mb-4">Why Choose Us?</p>

              <div className="mb-4">
                <strong>Expertise You Can Rely On:</strong><br />
                Founded in 2007, our deep industry knowledge helps us navigate the complexities of travel so you don't have to.
              </div>

              <div className="mb-4">
                <strong>Tailored Itineraries:</strong><br />
                Your interests, your pace, your budget. We design trips that are uniquely yours.
              </div>

              <div className="mb-4">
                <strong>Strong Partnerships:</strong><br />
                Our long-standing relationships with airlines, hotels, and local guides mean better deals and exclusive access for you.
              </div>

              <div className="mb-4">
                <strong>End-to-End Support:</strong><br />
                From the first inquiry to your return, our dedicated team is available to ensure a smooth and memorable journey.
              </div>
            </div>

            <div className="flex flex-wrap gap-8">
              <div className="flex items-start">
                <div className="bg-blue-600 p-2 rounded-md text-white mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg mb-1">Expert Guides</h4>
                  <p className="text-gray-600">Local knowledge & passion</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-blue-600 p-2 rounded-md text-white mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-gray-800  mb-1">Personalized Service</h4>
                  <p className="text-gray-600">Tailored to your needs</p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2 relative">
            <div className="relative h-110 md:h-[650px] rounded-lg overflow-hidden">
              <Image
                src="/31.jpg"
                alt="Our travel team exploring destinations"
                fill
                className="object-cover"
              />
            </div>

            {/* <div className="absolute bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg md:max-w-xs">
              <p className="font-semibold text-gray-800">
                We dont just sell destinations, we create meaningful connections with places and people.
              </p>
              <p className="mt-2 text-blue-600 font-medium">— Sarah Johnson, Founder</p>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}