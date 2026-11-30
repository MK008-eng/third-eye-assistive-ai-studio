import React, { useEffect, useState } from 'react';
import { AccessibilityProvider, useAccessibility } from './context/AccessibilityContext';
import { Navbar } from './components/Navbar';
import { AccessibilityToolbar } from './components/AccessibilityToolbar';
import { HomePage } from './components/HomePage';
import { UserDashboard } from './components/UserDashboard';
import { VoiceAssistant } from './components/VoiceAssistant';
import { VisionAssistant } from './components/VisionAssistant';
import { NavigationAssistance } from './components/NavigationAssistance';
import { AssistiveCommunication } from './components/AssistiveCommunication';
import { SettingsAndAccessibility } from './components/SettingsAndAccessibility';
import { AboutAndSupport } from './components/AboutAndSupport';
import { Footer } from './components/Footer';

const AppShell: React.FC = () => {
const { activeSection } = useAccessibility();
const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

useEffect(() => {
const onQuotaExceeded = () => setMapsQuotaExceeded(true);
window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
}, []);

return (
<div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#090D16] text-slate-900 dark:text-slate-100">
{mapsQuotaExceeded && (
<div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
<span>
Google Maps Platform quota reached. If you are the app owner, visit{' '}
<a  
href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"  
target="_blank"  
rel="noopener noreferrer"  
className="underline font-semibold text-amber-950 hover:text-amber-800"  
>
maps developer site
</a>{' '}
for instructions to update your account.
</span>
</div>
)}

<Navbar />  
  <AccessibilityToolbar />  

  <main id="main-content" className="flex-1" tabIndex={-1}>  
    {activeSection === 'home' && <HomePage />}  
    {activeSection === 'dashboard' && <UserDashboard />}  
    {activeSection === 'voice' && <VoiceAssistant />}  
    {activeSection === 'vision' && <VisionAssistant />}  
    {activeSection === 'navigation' && <NavigationAssistance />}  
    {activeSection === 'communication' && <AssistiveCommunication />}  
    {activeSection === 'settings' && <SettingsAndAccessibility />}  
    {activeSection === 'about' && <AboutAndSupport />}  
  </main>  

  <Footer />  
</div>

);
};

export default function App() {
return (
<AccessibilityProvider>
<AppShell />
</AccessibilityProvider>
);
}