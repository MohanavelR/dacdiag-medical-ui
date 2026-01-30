import React from "react";
import PropTypes from "prop-types";

/**
 * Common Authentication Layout Component
 * 
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - The form/content to display on the right side
 * @param {string} props.leftTitle - Title text for left panel
 * @param {string} props.leftSubtitle - Subtitle text for left panel
 * @param {React.ReactNode} props.leftIcon - Optional icon/svg component for left panel
 * @param {string} props.leftGradient - Optional custom gradient classes (default: purple gradient)
 * @param {string} props.rightBg - Optional custom background for right panel (default: gray-50)
 * @param {boolean} props.showAnimations - Whether to show animated decorative elements (default: false)
 * @param {string} props.maxWidth - Max width for right content container (default: 'max-w-md')
 */
export default function AuthBase({
  children,
  leftTitle = "Welcome to DACDIAG",
  leftSubtitle = "Join our healthcare network and provide exceptional medical services",
  leftIcon,
  leftGradient = "from-purple-600 via-purple-700 to-purple-900",
  rightBg = "bg-gray-50",
  showAnimations = false,
  maxWidth = "max-w-md",
  formtitle,
  formsubtitle,
}) {
  return (
     <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      <div className="hidden lg:block bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />

        {/* Animated Decorative Elements */}
        <div className="absolute top-20 left-20 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-20 w-60 h-60 bg-purple-400/20 rounded-full blur-3xl animate-pulse-slow animation-delay-2s" />
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-purple-300/10 rounded-full blur-2xl animate-float" />

        {/* Content with fade-in animation */}
        <div className="relative h-full flex items-center justify-center p-12">
          <div className="text-white text-center space-y-4 animate-fade-in">
            <div className="mb-8 animate-bounce-slow">
              <div className="w-20 h-20 mx-auto bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <svg
                  className="w-10 h-10 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
            </div>
            <h1 className="text-5xl font-bold mb-4 animate-slide-in-left">
              Welcome to DACDIAG
            </h1>
            <p className="text-xl text-white/90 animate-slide-in-right">
              Join our healthcare network and provide exceptional medical
              services
            </p>
            <div className="flex justify-center gap-3 pt-4 animate-fade-in-up">
              <div className="w-16 h-1 bg-white/60 rounded-full" />
              <div className="w-16 h-1 bg-white/40 rounded-full" />
              <div className="w-16 h-1 bg-white/20 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* ========== RIGHT CONTENT PANEL ========== */}
       <div className="bg-gradient-to-br from-gray-50 to-white overflow-y-auto">
        <div className="max-w-2xl mx-auto p-6 sm:p-8 lg:p-12">
          {/* Header with slide-in animation */}
          <div className="mb-8 animate-fade-in-down">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4 text-center mt-0">
              {formtitle}
            </h2>
            <p className="text-gray-600 text-center mb-4">
              {formsubtitle}
            
            </p>
          </div>

         {children}
        </div>
      </div>
    </div>
  );
}

// PropTypes for type checking
AuthBase.propTypes = {
  children: PropTypes.node.isRequired,
  leftTitle: PropTypes.string,
  leftSubtitle: PropTypes.string,
  leftIcon: PropTypes.node,
  leftGradient: PropTypes.string,
  rightBg: PropTypes.string,
  showAnimations: PropTypes.bool,
  maxWidth: PropTypes.string,
};

// Default icon component (Shield icon used in OTP page)
export const DefaultAuthIcon = () => (
  <div className="w-20 h-20 mx-auto bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
    <svg
      className="w-10 h-10 text-white"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
      />
    </svg>
  </div>
);
