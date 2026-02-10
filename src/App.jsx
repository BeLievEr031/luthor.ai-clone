import React from 'react'
import LutherHeroSection from './components/LutherHeroSection'
import ComplianceHeadlineSection from './components/ComplianceHeadlineSection'
import ComplianceDashboard from './components/FullComplianceDashboard'
import CatchViolations from './components/CatchViolations'
import PoliceDisclosuresSection from './components/PoliciesDisclosuresSection'
import ComplianceStats from './components/StatsMetricsStrip'
import EnterpriseSecuritySection from './components/EnterpriseSecuritySection'
import TestimonialCalloutSection from './components/TestimonialCalloutSection'
import FinalCTAFooter from './components/FinalCTAFooter'

const App = () => {
  return (
    <div>
      <LutherHeroSection />
      <ComplianceHeadlineSection />
      <ComplianceDashboard />
      <CatchViolations />
      <PoliceDisclosuresSection />
      <ComplianceStats />
      <EnterpriseSecuritySection />
      <TestimonialCalloutSection /> 
      <FinalCTAFooter />
    </div>
  )
}

export default App