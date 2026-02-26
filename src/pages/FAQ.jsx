import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, MessageCircle, Phone, Mail, Clock, Star } from 'lucide-react';

const faqData = [
  {
    id: 1,
    category: "General Questions",
    questions: [
      {
        q: "What is Houzez?",
        a: "Houzez is a premium real estate platform that connects buyers, sellers, and agents with cutting-edge technology and comprehensive property management tools."
      },
      {
        q: "How do I create an account?",
        a: "Creating an account is simple! Click the 'Sign Up' button, fill in your details, and verify your email. You'll be ready to browse and list properties in minutes."
      },
      {
        q: "Is Houzez free to use?",
        a: "Houzez offers both free and premium plans. Free users can browse properties, while premium features include advanced analytics, priority listings, and dedicated support."
      }
    ]
  },
  {
    id: 2,
    category: "For Buyers",
    questions: [
      {
        q: "How do I search for properties?",
        a: "Use our advanced search filters to narrow down properties by location, price range, property type, number of bedrooms, and other specific criteria. Save your searches for quick access later."
      },
      {
        q: "Can I schedule property viewings?",
        a: "Yes! Once you find a property you're interested in, click 'Schedule Tour' to book a viewing. You'll coordinate directly with the listing agent."
      },
      {
        q: "How do I make an offer?",
        a: "Found your dream property? Click 'Make Offer' to submit your proposal. Our secure system handles negotiations and documentation seamlessly."
      }
    ]
  },
  {
    id: 3,
    category: "For Sellers",
    questions: [
      {
        q: "How do I list my property?",
        a: "List your property in minutes! Upload photos, add details, set your price, and publish. Our platform reaches thousands of potential buyers instantly."
      },
      {
        q: "What are the listing fees?",
        a: "We offer competitive listing fees starting at just $99 for basic listings. Premium packages include featured placement, professional photography, and marketing support."
      },
      {
        q: "How do I manage offers?",
        a: "Receive and review all offers through your dashboard. Compare offers, negotiate terms, and accept the best deal - all within our secure platform."
      }
    ]
  },
  {
    id: 4,
    category: "Technical Support",
    questions: [
      {
        q: "What browsers are supported?",
        a: "Houzez works best on Chrome, Firefox, Safari, and Edge. For mobile experience, we recommend using the latest versions of iOS Safari or Chrome for Android."
      },
      {
        q: "Is there a mobile app?",
        a: "Yes! Download the Houzez mobile app from App Store or Google Play. Access all features on the go with push notifications for new listings and messages."
      },
      {
        q: "How secure is my data?",
        a: "We use bank-level encryption, secure servers, and comply with all real estate data protection regulations. Your information is always safe with Houzez."
      }
    ]
  }
];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  const toggleCategory = (categoryId) => {
    setActiveCategory(activeCategory === categoryId ? null : categoryId);
  };

  const toggleQuestion = (questionId) => {
    setExpandedQuestion(expandedQuestion === questionId ? null : questionId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full mb-6">
            <HelpCircle className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about Houzez real estate platform
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <Phone className="w-6 h-6 text-blue-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Call Us</h3>
            <p className="text-gray-600">1-800-HOUZEZ</p>
            <p className="text-sm text-gray-500">Mon-Fri 9AM-6PM EST</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <Mail className="w-6 h-6 text-green-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Email Support</h3>
            <p className="text-gray-600">support@houzez.com</p>
            <p className="text-sm text-gray-500">24/7 Response Time</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <MessageCircle className="w-6 h-6 text-purple-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Live Chat</h3>
            <p className="text-gray-600">Available on website</p>
            <p className="text-sm text-gray-500">Instant Response</p>
          </div>
        </div>
      </div>

      {/* FAQ Categories */}
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {faqData.map((category) => (
            <div key={category.id} className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
              {/* Category Header */}
              <button
                onClick={() => toggleCategory(category.id)}
                className="w-full px-6 py-4 bg-gradient-to-r from-blue-50 to-purple-50 border-b border-gray-200 flex items-center justify-between hover:from-blue-100 hover:to-purple-100 transition-colors"
              >
                <h3 className="text-lg font-semibold text-gray-900">{category.category}</h3>
                {activeCategory === category.id ? (
                  <ChevronUp className="w-5 h-5 text-blue-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-blue-600" />
                )}
              </button>

              {/* Questions */}
              {activeCategory === category.id && (
                <div className="px-6 pb-6">
                  {category.questions.map((item, index) => (
                    <div key={index} className="border-b border-gray-100 last:border-b-0">
                      <button
                        onClick={() => toggleQuestion(`${category.id}-${index}`)}
                        className="w-full text-left py-4 flex items-start justify-between hover:bg-gray-50 transition-colors"
                      >
                        <span className="flex-1 pr-4 text-gray-700 font-medium">{item.q}</span>
                        {expandedQuestion === `${category.id}-${index}` ? (
                          <ChevronUp className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        )}
                      </button>
                      
                      {expandedQuestion === `${category.id}-${index}` && (
                        <div className="px-4 pb-4 text-gray-600 leading-relaxed animate-in">
                          {item.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Still Need Help Section */}
      <div className="max-w-4xl mx-auto mt-16">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-blue-100 mb-6">Our support team is here to help you succeed</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              <Phone className="w-4 h-4 mr-2" />
              Call Support
            </button>
            <button className="bg-white/20 backdrop-blur text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/30 transition-colors border border-white/30">
              <Mail className="w-4 h-4 mr-2" />
              Email Us
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes animate-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-in {
          animation: animate-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
