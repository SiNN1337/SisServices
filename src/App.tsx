/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Network, 
  Monitor, 
  Settings, 
  MessageSquare, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Smartphone,
  Gamepad2,
  Cpu,
  Mail,
  Phone,
  LayoutGrid,
  Sun,
  Moon,
  Languages,
  Globe,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } }
};

interface Service {
  id: string;
  title: Record<'de' | 'en', string>;
  description: Record<'de' | 'en', string>;
  icon: React.ReactNode;
  tags: string[];
}

const services: Service[] = [
  {
    id: 'networking',
    title: { de: 'Heim- & Firmennetzwerk', en: 'Home & Office Networking' },
    description: { de: 'Einrichtung und Optimierung von einfachen Heim- und Firmennetzwerken inkl. Telefonie', en: 'Setup and optimization of simple home and office networks including telephony' },
    icon: <Network className="w-8 h-8 text-indigo-600" />,
    tags: ['WLAN', 'LAN', 'Telefonie', 'Router']
  },
  {
    id: 'pc-support',
    title: { de: 'Windows & PC Support', en: 'Windows & PC Support' },
    description: { de: 'Neuinstallation von Betriebssystemen, Fehlerdiagnose, Hard- und Software Upgrades für ihren (Gaming-)Rechner, inkl. Peripherie', en: 'New OS installation, fault diagnosis, hardware and software upgrades for your (gaming) computer, including peripherals' },
    icon: <Monitor className="w-8 h-8 text-indigo-600" />,
    tags: ['Windows', 'Gaming', 'Hardware', 'Software']
  },
  {
    id: 'consoles',
    title: { de: 'Konsolen Spiele und weiteres', en: 'Consoles, Games & More' },
    description: { de: 'Reinigung, Reparatur, Batteriewechsel uvm. für deine Konsole, Spiele und sonstige elektronische Geräte', en: 'Cleaning, repair, battery replacement and more for your console, games or other electronic devices' },
    icon: <Gamepad2 className="w-8 h-8 text-indigo-600" />,
    tags: ['Konsole', 'Spiele', 'Reparatur', 'Reinigung']
  }
];

const translations = {
  de: {
    navServices: 'Leistungen',
    navProcess: 'Ablauf',
    navContact: 'Kontakt',
    navRequest: 'Anfrage',
    heroBadge: 'Fachinformatiker Systemintegration',
    heroTitle: 'Ihre <span class="text-indigo-600">IT</span>. Einfach, <span class="text-indigo-600">professionell</span> <br/>und schnell <span class="text-indigo-600">integriert.</span>',
    heroSubtitle: 'Professionelle Systemintegration für Privatpersonen und kleine Unternehmen. Von kleinen Supportanfragen bis hin zu großen Projekten.',
    heroBtnRequest: 'Anfrage stellen',
    heroBtnServices: 'Leistungen',
    servicesBadge: 'LEISTUNGEN',
    servicesTitle: 'Systemintegration',
    processBadge: 'ABLAUF',
    processTitle: 'So einfach funktioniert es',
    processSteps: [
      { step: '1', title: 'Anfrage', desc: 'Beschreiben Sie mir Ihr Anliegen, Problem, oder Projekt über das Kontaktformular.' },
      { step: '2', title: 'Planung', desc: 'Wir besprechen die Details um eine passende Lösung für Sie zu erörtern.' },
      { step: '3', title: 'Umsetzung', desc: 'Ich integriere die Lösungen je nach Wunsch vor Ort oder via Fernwartung.' },
      { step: '4', title: 'Support', desc: 'Ich unterstütze Sie auch nach der Umsetzung zuverlässig bei Fragen und technischen Problemen.' }
    ],
    contactBadge: 'Kontakt',
    contactTitle: 'Gemeinsam Lösungen entwickeln.',
    contactSubtitle: 'Ob konkrete Fragen oder Unterstützung bei IT-Projekten – ich stehe Ihnen gerne zur Seite. Teilen Sie mir einfach Ihr Anliegen mit.',
    contactEmail: 'Email',
    contactAvailability: 'Verfügbarkeit',
    contactAvailTime: 'Mo - Fr: 08:00 - 18:00 Uhr',
    formName: 'Name',
    formNamePlaceholder: 'Ihr Name / Firmenname',
    formEmail: 'Ihre E-Mail-Adresse',
    formEmailPlaceholder: 'E-Mail-Adresse',
    formPhone: 'Telefonnummer (Optional)',
    formPhonePlaceholder: 'Ihre Telefonnummer',
    formType: 'Anfragetyp',
    formPrivate: 'Privat',
    formBusiness: 'Business',
    formMessage: 'Nachricht',
    formMessagePlaceholder: 'Wobei kann ich Ihnen behilflich sein?',
    formSubmit: 'Anfrage abschicken',
    formSubmitting: 'Wird gesendet...',
    formSuccess: 'Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet.',
    formError: 'Hoppla! Etwas ist schief gelaufen. Bitte versuchen Sie es später noch einmal.',
    footerDescription: 'Gelernter Fachinformatiker für Systemintegration mit Fokus auf Heimnetzwerke und professionelle IT-Betreuung.',
    footerCopyright: '© 2026 Si\'s Services',
    footerRole: 'Fachinformatiker Systemintegration',
    footerImprint: 'Impressum',
    footerPrivacy: 'Datenschutz',
    legalClose: 'Schließen',
    imprintTitle: 'Impressum',
    imprintText: `
      <h3 class="font-bold mb-2">Angaben gemäß § 5 Telemediengesetz (TMG)</h3>
      <p class="mb-4">
        Simon Dorn (derzeit privat / in Vorbereitung auf gewerbliche Tätigkeit)<br />
        Werner-Diedrich-Str. 12<br />
        88045 Friedrichshafen<br />
        Deutschland
      </p>

      <h3 class="font-bold mb-2">Kontakt</h3>
      <p class="mb-4">
        E-Mail: SimonDorn@gmx.net
      </p>

      <h3 class="font-bold mb-2">Status der Tätigkeit</h3>
      <p class="mb-4">
        Diese Website befindet sich derzeit im Aufbau und dient ausschließlich privaten bzw. vorbereitenden Zwecken. Eine gewerbliche Tätigkeit ist aktuell nicht aufgenommen.
      </p>

      <h3 class="font-bold mb-2">Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h3>
      <p class="mb-4">
        Simon Dorn<br />
        Werner-Diedrich-Str. 12<br />
        88045 Friedrichshafen<br />
        Deutschland
      </p>

      <h3 class="font-bold mb-2">Haftung für Inhalte</h3>
      <p class="mb-4">
        Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt.
      </p>

      <h3 class="font-bold mb-2">Haftung für Links</h3>
      <p class="mb-4">
        Unser Angebot enthält ggf. Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber verantwortlich. Zum Zeitpunkt der Verlinkung wurden die Seiten auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zu diesem Zeitpunkt nicht erkennbar.
      </p>
    `,
    privacyTitle: 'Datenschutz',
    privacyText: `
      <h3 class="font-bold mb-2">1. Allgemeine Hinweise</h3>
      <p class="mb-4">Der Schutz Ihrer personenbezogenen Daten ist mir wichtig. Ich behandle Ihre Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.</p>
      <p class="mb-4">Rechtsgrundlage ist die Datenschutz-Grundverordnung (DSGVO).</p>

      <h3 class="font-bold mb-2">2. Verantwortlicher</h3>
      <p class="mb-4">
        Simon Dorn<br />
        Werner-Diedrich-Str. 12<br />
        88045 Friedrichshafen<br />
        Deutschland
      </p>
      <p class="mb-4">E-Mail: SimonDorn@gmx.net</p>

      <h3 class="font-bold mb-2">3. Erhebung und Speicherung personenbezogener Daten</h3>
      <p class="mb-4">Beim aktuellen Stand dieser Website werden keine personenbezogenen Daten automatisch verarbeitet, gespeichert oder an Dritte weitergegeben.</p>
      <p class="mb-4">Die Website befindet sich derzeit in der Entwicklungs- und Aufbauphase.</p>

      <h3 class="font-bold mb-2">4. Kontaktformular</h3>
      <p class="mb-4">Sofern ein Kontaktformular genutzt wird, werden die von Ihnen eingegebenen Daten (Name, E-Mail-Adresse, Nachricht sowie optional Auswahl „Privat/Business“) ausschließlich zur Bearbeitung der Anfrage verwendet und per E-Mail an den Betreiber übermittelt.</p>
      <p class="mb-4">Eine Weitergabe an Dritte erfolgt nicht.</p>

      <h3 class="font-bold mb-2">5. Cookies und Tracking</h3>
      <p class="mb-4">Derzeit werden keine Cookies oder Tracking-Technologien eingesetzt.</p>
      <p class="mb-4">Sollten zukünftig Analyse- oder Tracking-Tools verwendet werden, wird diese Datenschutzerklärung entsprechend aktualisiert und ggf. eine Einwilligung eingeholt.</p>

      <h3 class="font-bold mb-2">6. Rechte der betroffenen Personen</h3>
      <p class="mb-4">Sie haben jederzeit das Recht auf:</p>
      <ul class="list-disc pl-5 mb-4">
        <li>Auskunft über Ihre gespeicherten Daten</li>
        <li>Berichtigung unrichtiger Daten</li>
        <li>Löschung Ihrer Daten</li>
        <li>Einschränkung der Verarbeitung</li>
        <li>Widerspruch gegen die Verarbeitung</li>
      </ul>

      <h3 class="font-bold mb-2">7. Änderung dieser Datenschutzerklärung</h3>
      <p class="mb-4">Diese Datenschutzerklärung kann angepasst werden, sobald neue Funktionen (z. B. Hosting, Tracking oder externe Dienste) auf der Website eingesetzt werden.</p>
    `
  },
  en: {
    navServices: 'Services',
    navProcess: 'Process',
    navContact: 'Contact',
    navRequest: 'Inquiry',
    heroBadge: 'IT Systems Engineer',
    heroTitle: 'Your <span class="text-indigo-600">IT</span>. Simple, <span class="text-indigo-600">professional</span> <br/>and quickly <span class="text-indigo-600">integrated.</span>',
    heroSubtitle: 'Professional system integration for individuals and small businesses. From small support requests to large projects.',
    heroBtnRequest: 'Make Inquiry',
    heroBtnServices: 'Services',
    servicesBadge: 'SERVICES',
    servicesTitle: 'System Integration',
    processBadge: 'PROCESS',
    processTitle: 'How it works',
    processSteps: [
      { step: '1', title: 'Inquiry', desc: 'Describe your request, problem, or project via the contact form' },
      { step: '2', title: 'Planning', desc: 'We discuss the details to find the best solution for your needs.' },
      { step: '3', title: 'Implementation', desc: 'I integrate the systems directly on-site or via remote maintenance.' },
      { step: '4', title: 'Support', desc: 'I will continue to support you reliably with questions and technical issues after implementation.' }
    ],
    contactBadge: 'Contact',
    contactTitle: 'Let\'s develop solutions together.',
    contactSubtitle: 'Whether it\'s concrete questions or support for IT projects – I\'m here to help. Just let me know what you need.',
    contactEmail: 'Email',
    contactAvailability: 'Availability',
    contactAvailTime: 'Mon - Fri: 08:00 AM - 06:00 PM',
    formName: 'Name',
    formNamePlaceholder: 'Your Name / Company',
    formEmail: 'Your Email Address',
    formEmailPlaceholder: 'Email Address',
    formPhone: 'Phone Number (Optional)',
    formPhonePlaceholder: 'Your phone number',
    formType: 'Inquiry Type',
    formPrivate: 'Private',
    formBusiness: 'Business',
    formMessage: 'Message',
    formMessagePlaceholder: 'How can I help you?',
    formSubmit: 'Send Inquiry',
    formSubmitting: 'Sending...',
    formSuccess: 'Thank you! Your message has been sent successfully.',
    formError: 'Oops! Something went wrong. Please try again later.',
    footerDescription: 'Trained system integration specialist focusing on home networks and professional IT support.',
    footerCopyright: '© 2026 Si\'s Services',
    footerRole: 'System Integration Specialist',
    footerImprint: 'Imprint',
    footerPrivacy: 'Privacy',
    legalClose: 'Close',
    imprintTitle: 'Legal Notice',
    imprintText: `
      <h3 class="font-bold mb-2">Information according to § 5 Telemediengesetz (TMG)</h3>
      <p class="mb-4">
        Simon Dorn (currently private / in preparation for commercial activity)<br />
        Werner-Diedrich-Str. 12<br />
        88045 Friedrichshafen<br />
        Germany
      </p>

      <h3 class="font-bold mb-2">Contact</h3>
      <p class="mb-4">
        Email: SimonDorn@gmx.net
      </p>

      <h3 class="font-bold mb-2">Activity Status</h3>
      <p class="mb-4">
        This website is currently under construction and serves exclusively private or preparatory purposes. A commercial activity is currently not started.
      </p>

      <h3 class="font-bold mb-2">Responsible for content according to § 18 Abs. 2 MStV</h3>
      <p class="mb-4">
        Simon Dorn<br />
        Werner-Diedrich-Str. 12<br />
        88045 Friedrichshafen<br />
        Germany
      </p>

      <h3 class="font-bold mb-2">Liability for Content</h3>
      <p class="mb-4">
        As a service provider, we are responsible for our own content on these pages in accordance with general laws according to § 7 para. 1 TMG. According to §§ 8 to 10 TMG, we are not obligated to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity.
      </p>

      <h3 class="font-bold mb-2">Liability for Links</h3>
      <p class="mb-4">
        Our offer may contain links to external websites of third parties, on whose contents we have no influence. Therefore, we cannot assume any liability for these external contents. The respective provider or operator of the pages is always responsible for the contents of the linked pages.
      </p>
    `,
    privacyTitle: 'Privacy Policy',
    privacyText: `
      <h3 class="font-bold mb-2">1. General Information</h3>
      <p class="mb-4">The protection of your personal data is important to me. I treat your data confidentially and in accordance with the statutory data protection regulations and this privacy policy.</p>
      <p class="mb-4">The legal basis is the General Data Protection Regulation (GDPR).</p>

      <h3 class="font-bold mb-2">2. Controller</h3>
      <p class="mb-4">
        Simon Dorn<br />
        Werner-Diedrich-Str. 12<br />
        88045 Friedrichshafen<br />
        Germany
      </p>
      <p class="mb-4">Email: SimonDorn@gmx.net</p>

      <h3 class="font-bold mb-2">3. Collection and Storage of Personal Data</h3>
      <p class="mb-4">At the current state of this website, no personal data is automatically processed, stored, or passed on to third parties.</p>
      <p class="mb-4">The website is currently in the development and construction phase.</p>

      <h3 class="font-bold mb-2">4. Contact Form</h3>
      <p class="mb-4">If a contact form is used, the data you enter (name, email address, message, and optional selection "Private/Business") will be used exclusively for processing the inquiry and transmitted to the operator by email.</p>
      <p class="mb-4">There is no disclosure to third parties.</p>

      <h3 class="font-bold mb-2">5. Cookies and Tracking</h3>
      <p class="mb-4">Currently, no cookies or tracking technologies are used.</p>
      <p class="mb-4">If analysis or tracking tools are used in the future, this privacy policy will be updated accordingly and consent will be obtained if necessary.</p>

      <h3 class="font-bold mb-2">6. Rights of Data Subjects</h3>
      <p class="mb-4">You have the right at any time to:</p>
      <ul class="list-disc pl-5 mb-4">
        <li>Information about your stored data</li>
        <li>Correction of incorrect data</li>
        <li>Deletion of your data</li>
        <li>Restriction of processing</li>
        <li>Objection to processing</li>
      </ul>

      <h3 class="font-bold mb-2">7. Changes to this Privacy Policy</h3>
      <p class="mb-4">This privacy policy can be adjusted as soon as new functions (e.g., hosting, tracking, or external services) are used on the website.</p>
    `
  }
};

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [lang, setLang] = useState<'de' | 'en'>('de');
  const [activeLegal, setActiveLegal] = useState<'imprint' | 'privacy' | null>(null);
  const t = translations[lang];

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'private',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: 'a32a8d31-74ba-452b-a5cd-20dc1aa1ee6a',
          name: formState.name,
          email: formState.email,
          phone: formState.phone,
          category: formState.category,
          message: formState.message,
          subject: `Neue Kontaktanfrage von ${formState.name} (${formState.category})`,
          from_name: "Si's Services Kontaktformular"
        })
      });

      const result = await response.json();
      
      if (result.success) {
        setSubmitStatus('success');
        setFormState({
          name: '',
          email: '',
          phone: '',
          category: 'private',
          message: ''
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  const toggleLang = () => setLang(lang === 'de' ? 'en' : 'de');

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} selection:bg-indigo-100 selection:text-indigo-900`}>
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 backdrop-blur-md border-b transition-colors duration-300 ${isDarkMode ? 'bg-slate-950/90 border-slate-800' : 'bg-white/90 border-slate-200/60'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg shadow-indigo-200 dark:shadow-none">
                  <Cpu className="w-6 h-6 text-white" />
                </div>
                <span className={`font-bold text-xl tracking-tight uppercase ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>Si's Services</span>
              </div>

              <a 
                href="#contact" 
                className="hidden sm:block bg-slate-950 dark:bg-indigo-600 text-white px-5 py-2 rounded-full hover:bg-indigo-600 dark:hover:bg-indigo-500 transition-all uppercase-tracking text-[10px]"
              >
                {t.navRequest}
              </a>
            </div>
            
            <div className="hidden md:flex items-center gap-6">
              <div className={`flex gap-6 uppercase-tracking ${isDarkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                <a href="#services" className="hover:text-indigo-600 transition-colors uppercase-tracking">{t.navServices}</a>
                <a href="#process" className="hover:text-indigo-600 transition-colors">{t.navProcess}</a>
                <a href="#contact" className="hover:text-indigo-600 transition-colors">{t.navContact}</a>
                <button onClick={() => setActiveLegal('imprint')} className="hover:text-indigo-600 transition-colors uppercase-tracking">{t.footerImprint}</button>
                <button onClick={() => setActiveLegal('privacy')} className="hover:text-indigo-600 transition-colors uppercase-tracking">{t.footerPrivacy}</button>
              </div>
              
              <div className="h-6 w-px bg-slate-200 dark:bg-slate-800"></div>
              
              <div className="flex items-center gap-2">
                <button 
                  onClick={toggleLang}
                  className={`p-2 rounded-full transition-colors ${isDarkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-500'}`}
                  title={lang === 'de' ? 'Switch to English' : 'Auf Deutsch umstellen'}
                >
                  <Globe className="w-5 h-5" />
                  <span className="ml-1 text-[10px] font-bold uppercase">{lang === 'de' ? 'EN' : 'DE'}</span>
                </button>
                <button 
                  onClick={toggleTheme}
                  className={`p-2 rounded-full transition-colors ${isDarkMode ? 'hover:bg-slate-800 text-indigo-400' : 'hover:bg-slate-100 text-slate-500'}`}
                >
                  {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
              </div>
            </div>
            <div className="flex items-center gap-2 md:hidden">
              <button 
                onClick={toggleTheme}
                className={`p-2 rounded-full transition-colors ${isDarkMode ? 'text-indigo-400' : 'text-slate-500'}`}
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`p-2 rounded-xl transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`md:hidden overflow-hidden border-b transition-colors duration-300 ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}
            >
              <div className="px-4 py-8 space-y-6">
                <div className="grid grid-cols-1 gap-4">
                  <a href="#services" onClick={closeMenu} className={`text-2xl font-black uppercase-tracking ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>{t.navServices}</a>
                  <a href="#process" onClick={closeMenu} className={`text-2xl font-black uppercase-tracking ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>{t.navProcess}</a>
                  <a href="#contact" onClick={closeMenu} className={`text-2xl font-black uppercase-tracking ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>{t.navContact}</a>
                </div>
                
                <div className="flex flex-col gap-4 pt-6 border-t border-slate-800/10 dark:border-slate-800">
                  <button 
                    onClick={() => { setActiveLegal('imprint'); closeMenu(); }} 
                    className="text-left text-sm uppercase-tracking text-slate-500"
                  >
                    {t.footerImprint}
                  </button>
                  <button 
                    onClick={() => { setActiveLegal('privacy'); closeMenu(); }} 
                    className="text-left text-sm uppercase-tracking text-slate-500"
                  >
                    {t.footerPrivacy}
                  </button>
                </div>

                <div className="pt-6 flex items-center justify-between">
                  <button 
                    onClick={toggleLang}
                    className={`flex items-center gap-2 font-bold transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}
                  >
                    <Globe className="w-5 h-5" />
                    <span>{lang === 'de' ? 'ENGLISH' : 'DEUTSCH'}</span>
                  </button>
                  
                  <a 
                    href="#contact" 
                    onClick={closeMenu}
                    className="bg-indigo-600 text-white px-6 py-3 rounded-full font-bold text-sm uppercase-tracking"
                  >
                    {t.navRequest}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="pt-32 md:pt-48 pb-20 md:pb-32 px-4 relative overflow-hidden technical-grid">
          <div className="max-w-7xl mx-auto relative z-10">
            <motion.div 
              {...fadeIn}
              className="max-w-4xl mx-auto text-center"
            >
              <h1 
                className={`text-5xl md:text-8xl font-black mb-8 leading-[0.95] tracking-tighter ${isDarkMode ? 'text-white' : 'text-slate-950'}`}
                dangerouslySetInnerHTML={{ __html: t.heroTitle }}
              />
              <p className={`text-xl max-w-xl leading-relaxed mx-auto ${isDarkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                {t.heroSubtitle}
              </p>
            </motion.div>
          </div>
          
          <div className="absolute top-1/2 -right-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl opacity-30 -z-10" />
        </section>

        {/* Services Section */}
        <section id="services" className={`py-32 transition-colors duration-300 ${isDarkMode ? 'bg-slate-900/50' : 'bg-white'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-20 flex flex-col items-center text-center">
              <span className="uppercase-tracking text-indigo-600 mb-4">{t.servicesBadge}</span>
              <h2 className={`text-4xl font-black ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>{t.servicesTitle}</h2>
            </div>

            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
            >
              {services.map((service) => (
                <motion.div 
                  key={service.id}
                  variants={fadeIn}
                  className={`p-8 rounded-2xl border transition-all duration-300 hover:shadow-md flex flex-col items-center text-center ${
                    isDarkMode 
                      ? 'bg-slate-900 border-slate-800 hover:border-indigo-500/50' 
                      : 'bg-white border-slate-200 hover:border-indigo-200 shadow-sm'
                  } group`}
                >
                  <div className="mb-8 text-indigo-600 group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <h3 className={`text-xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>{service.title[lang]}</h3>
                  <p className={`text-sm leading-relaxed mb-8 ${isDarkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                    {service.description[lang]}
                  </p>
                  <div className={`flex flex-wrap justify-center gap-2 pt-4 border-t w-full ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
                    {service.tags.map(tag => (
                      <span key={tag} className={`uppercase-tracking !text-[8px] ${isDarkMode ? 'text-slate-300' : 'text-slate-400'}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className={`py-32 transition-colors duration-300 ${isDarkMode ? 'bg-slate-950' : 'bg-slate-50'} relative overflow-hidden`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col items-center text-center mb-20">
              <span className="uppercase-tracking text-indigo-600 mb-4">{t.processBadge}</span>
              <h2 className={`text-4xl font-black ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>{t.processTitle}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
              {t.processSteps.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex flex-col items-center text-center group"
                >
                  <div className={`w-16 h-16 rounded-full border flex items-center justify-center font-bold text-xl mb-8 transition-colors shadow-sm ${
                    isDarkMode ? 'bg-slate-900 border-slate-700 text-white hover:border-indigo-500' : 'bg-white border-slate-200 text-slate-900 hover:border-indigo-600'
                  }`}>
                    {item.step}
                  </div>
                  <h3 className={`text-xl font-bold mb-4 tracking-tight uppercase-tracking !text-xs ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{item.title}</h3>
                  <p className={`text-sm leading-relaxed max-w-[240px] ${isDarkMode ? 'text-slate-300' : 'text-slate-500'}`}>{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact/Inquiry Section */}
        <section id="contact" className={`py-32 transition-colors duration-300 ${isDarkMode ? 'bg-slate-900/50' : 'bg-white'} relative`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
              <div className="lg:col-span-5">
                <span className="uppercase-tracking text-indigo-600 mb-6 block">{t.contactBadge}</span>
                <h2 className={`text-5xl font-black mb-8 tracking-tighter leading-tight ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>{t.contactTitle}</h2>
                <p className={`text-xl mb-12 leading-relaxed font-medium ${isDarkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                  {t.contactSubtitle}
                </p>
                
                <div className="space-y-10">
                  <div className="flex items-center gap-6">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-colors ${
                      isDarkMode ? 'bg-slate-900 text-white border-slate-800' : 'bg-slate-50 text-slate-900 border-slate-200'
                    }`}>
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className={`uppercase-tracking !text-[8.5px] mb-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-400'}`}>{t.contactEmail}</p>
                      <p className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>SimonDorn@gmx.net</p>
                    </div>
                  </div>
                </div>
              </div>

              <motion.div 
                {...fadeIn}
                className={`lg:col-span-7 p-10 md:p-12 rounded-[2.5rem] border transition-colors ${
                  isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className={`uppercase-tracking mb-3 block ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{t.formName}</label>
                      <input 
                        type="text" 
                        required
                        className={`w-full px-6 py-4 rounded-2xl border outline-none transition-all placeholder:text-slate-400 font-medium ${
                          isDarkMode 
                            ? 'bg-slate-900 border-slate-800 text-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-900/50' 
                            : 'bg-white border-slate-200 text-slate-900 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100'
                        }`}
                        placeholder={t.formNamePlaceholder}
                        value={formState.name}
                        onChange={(e) => setFormState({...formState, name: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className={`uppercase-tracking mb-3 block ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{t.formEmail}</label>
                      <input 
                        type="email" 
                        required
                        className={`w-full px-6 py-4 rounded-2xl border outline-none transition-all placeholder:text-slate-400 font-medium ${
                          isDarkMode 
                            ? 'bg-slate-900 border-slate-800 text-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-900/50' 
                            : 'bg-white border-slate-200 text-slate-900 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100'
                        }`}
                        placeholder={t.formEmailPlaceholder}
                        value={formState.email}
                        onChange={(e) => setFormState({...formState, email: e.target.value})}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={`uppercase-tracking mb-3 block ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{t.formPhone}</label>
                    <input 
                      type="tel" 
                      className={`w-full px-6 py-4 rounded-2xl border outline-none transition-all placeholder:text-slate-400 font-medium ${
                        isDarkMode 
                          ? 'bg-slate-900 border-slate-800 text-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-900/50' 
                          : 'bg-white border-slate-200 text-slate-900 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100'
                      }`}
                      placeholder={t.formPhonePlaceholder}
                      value={formState.phone}
                      onChange={(e) => setFormState({...formState, phone: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className={`uppercase-tracking mb-3 block ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{t.formType}</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button 
                        type="button"
                        onClick={() => setFormState({...formState, category: 'private'})}
                        className={`px-6 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 border-2 transition-all uppercase-tracking !text-[9px] ${
                          formState.category === 'private' 
                            ? (isDarkMode ? 'border-indigo-500 bg-indigo-600 text-white' : 'border-slate-950 bg-slate-950 text-white')
                            : (isDarkMode ? 'border-slate-800 bg-slate-900 text-slate-500 hover:border-slate-700' : 'border-slate-200 bg-white text-slate-400 hover:border-slate-300')
                        }`}
                      >
                        <Smartphone className="w-4 h-4" /> {t.formPrivate}
                      </button>
                      <button 
                        type="button"
                        onClick={() => setFormState({...formState, category: 'business'})}
                        className={`px-6 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 border-2 transition-all uppercase-tracking !text-[9px] ${
                          formState.category === 'business' 
                            ? (isDarkMode ? 'border-indigo-500 bg-indigo-600 text-white' : 'border-slate-950 bg-slate-950 text-white')
                            : (isDarkMode ? 'border-slate-800 bg-slate-900 text-slate-500 hover:border-slate-700' : 'border-slate-200 bg-white text-slate-400 hover:border-slate-300')
                        }`}
                      >
                        <LayoutGrid className="w-4 h-4" /> {t.formBusiness}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className={`uppercase-tracking mb-3 block ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{t.formMessage}</label>
                    <textarea 
                      required
                      rows={4}
                      className={`w-full px-6 py-4 rounded-2xl border outline-none transition-all placeholder:text-slate-400 font-medium resize-none ${
                        isDarkMode 
                          ? 'bg-slate-900 border-slate-800 text-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-900/50' 
                          : 'bg-white border-slate-200 text-slate-900 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100'
                      }`}
                      placeholder={t.formMessagePlaceholder}
                      value={formState.message}
                      onChange={(e) => setFormState({...formState, message: e.target.value})}
                    />
                  </div>

                  <AnimatePresence>
                    {submitStatus === 'success' && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-sm font-medium flex items-center gap-3"
                      >
                        <CheckCircle2 className="w-5 h-5 shrink-0" />
                        {t.formSuccess}
                      </motion.div>
                    )}
                    {submitStatus === 'error' && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-sm font-medium"
                      >
                        {t.formError}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button 
                    disabled={isSubmitting}
                    className={`w-full py-5 rounded-full font-bold transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed uppercase-tracking !text-xs relative overflow-hidden group ${
                      isDarkMode ? 'bg-indigo-600 hover:bg-indigo-500 text-white' : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                    }`}
                  >
                    <span className={`flex items-center justify-center gap-2 transition-opacity ${isSubmitting ? 'opacity-0' : 'opacity-100'}`}>
                      {t.formSubmit}
                    </span>
                    
                    {isSubmitting && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      </div>
                    )}
                  </button>
                </form>
              </motion.div>
            </div>

            <div className="mt-20 flex justify-center">
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className={`flex flex-col items-center gap-2 uppercase-tracking !text-[9px] transition-colors ${isDarkMode ? 'text-slate-400 hover:text-white' : 'text-slate-400 hover:text-indigo-600'} group`}
              >
                <motion.div 
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  className={`p-3 rounded-full border mb-2 transition-colors ${isDarkMode ? 'border-slate-800 bg-slate-900 group-hover:border-slate-700' : 'border-slate-200 bg-white shadow-sm group-hover:border-indigo-100'}`}
                >
                  <ArrowRight className="w-4 h-4 -rotate-90" />
                </motion.div>
                {lang === 'de' ? 'Nach oben' : 'Back to top'}
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={`py-12 transition-colors duration-300 border-t ${isDarkMode ? 'bg-black text-slate-400 border-slate-900' : 'bg-slate-50 text-slate-400 border-slate-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3 grayscale opacity-70 hover:opacity-100 transition-opacity cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="w-8 h-8 bg-slate-600 rounded-lg flex items-center justify-center">
                <Cpu className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-sm tracking-tight uppercase">Si's Services</span>
            </div>
            
            <div className="flex gap-1 uppercase-tracking !text-[7.5px] opacity-80">
              <span>{t.footerCopyright}</span>
              <span>-</span>
              <span>{t.footerRole}</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Modal Overlay */}
      <AnimatePresence>
        {activeLegal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/20 backdrop-blur-sm"
            onClick={() => setActiveLegal(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className={`max-w-2xl w-full max-h-[90vh] md:max-h-[80vh] overflow-y-auto p-6 md:p-12 rounded-3xl md:rounded-[2.5rem] shadow-2xl border transition-colors ${
                 isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-700'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className={`text-2xl font-black ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>
                  {activeLegal === 'imprint' ? t.imprintTitle : t.privacyTitle}
                </h2>
                <button 
                  onClick={() => setActiveLegal(null)}
                  className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors uppercase-tracking !text-[10px]"
                >
                  {t.legalClose}
                </button>
              </div>
              <div 
                className="text-sm leading-relaxed prose prose-slate dark:prose-invert"
                dangerouslySetInnerHTML={{ 
                  __html: activeLegal === 'imprint' ? t.imprintText : t.privacyText 
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
