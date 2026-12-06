
import React, { useState } from 'react';
import { CONTACT_INFO } from '../constants';
import QuoteWizard from '../components/QuoteWizard';

/**
 * Booking Component
 *
 * Step-by-step quote wizard (residential / commercial first) and lead capture via Calendly.
 * Estimate maths lives in components/QuoteWizard.tsx.
 */
const Booking: React.FC = () => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <div className="bg-[#F88913] text-white pt-12 pb-20 md:pt-16 md:pb-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl md:text-6xl font-bold oswald uppercase leading-tight">Quick Quote Calculator</h1>
          <p className="mt-2 text-lg md:text-xl font-light opacity-90">Reliable • Clean Work • No hidden Surprises</p>
          <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold">
            <span>✓ 60-second estimate</span>
            <span>✓ No obligation</span>
            <span>✓ Same-day call back</span>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 -mt-12 md:-mt-14 pb-16 md:pb-24">
        <QuoteWizard onBookCall={() => setIsBookingModalOpen(true)} />
        <p className="mt-4 text-center text-xs text-gray-400">
          Estimates use average m² rates. Final fixed price issued after site inspection. All work to NZS 3604.
        </p>
      </div>

      {/* Booking Modal */}
      {isBookingModalOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden relative wiz-in">
            <button
              onClick={() => setIsBookingModalOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 z-50 p-2"
              aria-label="Close booking form"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <div className="p-6 md:p-8 pt-12 md:pt-14 overflow-y-auto">
              <h2 id="booking-modal-title" className="text-xl md:text-2xl font-bold oswald mb-6 uppercase">Book a Call</h2>
              <div className="w-full" style={{ minHeight: '600px' }}>
                <iframe
                  src="https://calendly.com/bronxweb/bronxweb-discovery-call"
                  width="100%"
                  height="600px"
                  frameBorder="0"
                  title="Select a Date & Time"
                  className="rounded-md"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Service Area Section */}
      <div className="bg-white py-16 md:py-24 border-t">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold oswald mb-8 uppercase tracking-wide">Serving the Greater Canterbury Region</h2>
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12">
            {CONTACT_INFO.areas.map(area => (
              <span key={area} className="bg-gray-50 px-4 py-2 rounded-full text-xs md:text-sm font-semibold text-gray-600 border border-gray-200">{area}</span>
            ))}
          </div>
          <div className="h-64 md:h-[450px] w-full rounded-xl md:rounded-3xl overflow-hidden shadow-2xl bg-gray-100 ring-4 ring-gray-50">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d27523.607555608025!2d172.66798389128635!3d-43.52188175116992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2snz!4v1766292956812!5m2!1sen!2snz"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Service Map"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
