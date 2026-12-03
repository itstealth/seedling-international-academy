"use client";

import { motion } from "framer-motion";
import HeroWrapper from "@/components/layout/HeroWrapper";
import { Shield, Mail, Globe, FileText, Lock, Users, AlertCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const sections: { title: string; icon: LucideIcon; content: string; isLast?: boolean }[] = [
  {
    title: "Privacy Policy of Seedling School",
    icon: Shield,
    content: "Thank you for visiting the Seedling School website and reviewing our privacy policy. Our policy is simple: we collect no personal information about you unless you choose to provide that information to us. We strictly do not sell, rent, trade or give away your personal information to any third party. Where a trusted service provider helps us run our services, it receives only what it needs for that task, as described in this policy.\n\nThis page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data. Our Privacy Policy is managed with the help of standard privacy policy frameworks.\n\nWe use your data to provide and improve the Service. By using the Service, you agree to the collection and use of information in accordance with this policy. Unless otherwise defined in this Privacy Policy, the terms used in this Privacy Policy have the same meanings as in our Terms and Conditions.\n\nThis Privacy Policy applies to the Seedling School websites (seedlingschools.com, sps.seedlingschools.com, smhs.seedlingschools.com and cambridge.seedlingschools.com), the school mobile application, and other digital services operated by Seedling School.\n\nIf you want to know how we record non-personal information when you visit our websites, or how we use the information that you voluntarily submit, read further.",
  },
  {
    title: "Non-Personal Information that we Record",
    icon: FileText,
    content: "If you visit our website just to browse, read or download information, our web server automatically records some general information about your visit.\n\nDuring your visit, the web server records:\n\n• The Internet domain of your internet service provider, such as \"xyz.net\" or \"xyz.com\", or of your school, college or organisation if you connect from its network\n• The type of browser you are using (such as Chrome, Safari, Firefox or Edge)\n• The operating system you are using (such as Windows, macOS, Android or iOS)\n• The date and time of your visit, and the web pages you visit on our site\n• The address of the previous website you were visiting, if you reached us through a link on another website\n\nWe record this information for statistical analysis, to help make our website more useful to parents, students and other visitors. This tracking is not used to identify individual visitors.",
  },
  {
    title: "Usage Device ID for Mobile App",
    icon: AlertCircle,
    content: "Our app may collect device IDs for the following purposes:\n\n• Analytics: To understand app usage and improve performance\n• App Functionality: To ensure smooth operation of core features\n• Security: To prevent misuse, fraud, and illegal activities\n\nWe may share this data with trusted third-party partners only for the purposes mentioned above. All data is encrypted in transit to ensure user privacy and security.\n\nUsers can request deletion of their data by contacting us at the email provided below.",
  },
  {
    title: "Usage of Location",
    icon: Users,
    content: "Our school ERP solutions may include real-time location tracking, particularly for school transportation services. By enabling background location services, the app provides accurate updates of school bus locations, helping enhance student safety and operational efficiency.\n\nLocation data is used strictly for safety, tracking, and operational purposes and is not shared for commercial use.",
  },
  {
    title: "Usage Data",
    icon: FileText,
    content: "We may collect information that your browser or device sends whenever you access our Service (\"Usage Data\"). This may include:\n\n• Internet Protocol (IP) address\n• Browser type and version\n• Pages visited within the app or website\n• Time and date of access\n• Time spent on specific features\n• Mobile device type, operating system, and unique device identifiers",
  },
  {
    title: "Cookies & Tracking Data",
    icon: Lock,
    content: "We use \"cookies\" on certain Seedling School web pages to help you use our website interactively. A cookie is a small data file, containing anonymous identifiers, that a website transfers to your computer or device, usually to keep track of you while you are connected to that site. We also use similar tracking technologies, such as beacons, tags and scripts, to track activity on our Service, store certain information, and improve and analyse our Service.\n\nThe cookies on Seedling School web pages do not collect personal information about you; they keep track of your browser session. They make the dynamic features of our pages easier to use, so you do not have to provide the same information again as you move from one page to another.\n\nWe use:\n• Session Cookies to operate the Service\n• Preference Cookies to remember user settings\n• Security Cookies to enhance protection\n\nTo protect your privacy, close your browser completely when you have finished using a website that uses cookies. If you are concerned about the potential misuse of information gathered by cookies, set your browser to prompt you before it accepts a cookie; almost all internet browsers have settings that help you identify cookies. You may also choose to refuse cookies through your browser settings; however, some portions of the Service may not function properly.",
  },
  {
    title: "Information You Send Us by E-mail",
    icon: Mail,
    content: "When you send us an e-mail, the message usually contains your return e-mail address. E-mail is not necessarily secure against interception. If you include personally identifying information in your e-mail because you want us to address issues specific to your situation, we may use that information in responding to your request. Please send only the information we need to process your request.",
  },
  {
    title: "Information Collected from Interactive Forms",
    icon: FileText,
    content: "Some of our web pages have interactive forms that allow you to voluntarily submit personal information, such as your name, e-mail address, phone number, or your child's name and class. This happens when you send an admission enquiry, apply or pay fees online, request a prospectus, register for school events, workshops or activities, register as an alumnus, or apply for a job at Seedling School. In those cases, all submitted information is used only for the purposes for which it is intended and is not made available to any third party, other than the service providers who process it on our behalf (such as our payment gateway or admissions platform).\n\nWhen you voluntarily send us electronic mail, we will keep a record of this information so that we can respond to you. We only collect information from you when you register on our site or fill out a form. When filling out a form on our site, you may be asked to enter your name, e-mail address or phone number. You may, however, visit our site anonymously.\n\nIf you have submitted your personal information and contact details, Seedling School reserves the right to contact you by call, SMS, e-mail or WhatsApp about admissions, school programmes, events and updates, even if your number is registered under DND (Do Not Disturb).",
  },
  {
    title: "Use of Data",
    icon: Users,
    content: "Seedling School uses collected data for the following purposes:\n\n• To provide and maintain the Service\n• To notify users about updates or changes\n• To enable interactive features\n• To provide customer support\n• To improve app functionality and user experience\n• To monitor usage and performance\n• To detect, prevent, and resolve technical issues",
  },
  {
    title: "Transfer of Data",
    icon: Globe,
    content: "Your information, including Personal Data, may be transferred to and maintained on servers located outside your state or country, where data protection laws may differ.\n\nIf you are located outside India and choose to provide information, you consent to the transfer and processing of your data in India.\n\nSeedling School ensures that adequate security measures are in place to protect your data during such transfers.",
  },
  {
    title: "Disclosure of Data",
    icon: Shield,
    content: "Legal Requirements\n\nSeedling School may disclose your Personal Data if required to:\n\n• Comply with legal obligations\n• Protect the rights or property of the school\n• Prevent or investigate possible wrongdoing\n• Ensure the safety of users or the public\n• Protect against legal liability",
  },
  {
    title: "Security of Data",
    icon: Lock,
    content: "The security of your data is important to us. While we use commercially acceptable measures to protect Personal Data, no method of electronic transmission or storage is completely secure, and we cannot guarantee absolute security.",
  },
  {
    title: "Service Providers",
    icon: Users,
    content: "We may engage third-party companies or individuals (\"Service Providers\") to:\n\n• Facilitate the Service\n• Provide services on our behalf\n• Assist in analyzing Service usage\n\nThese third parties are granted access to Personal Data only to perform assigned tasks and are contractually obligated to protect confidentiality.",
  },
  {
    title: "Analytics",
    icon: FileText,
    content: "We may use third-party analytics tools to monitor and analyze Service usage.\n\nGoogle Analytics is a web analytics service provided by Google Inc. Google uses collected data to track and monitor usage of the Service. This information may be shared with other Google services.\n\nFor more details, please review Google's Privacy Policy at: https://policies.google.com/privacy",
  },
  {
    title: "Links to Other Sites",
    icon: Globe,
    content: "This policy describes the privacy practices of the Seedling School websites. Our Service may, however, contain links to other websites. When you leave a Seedling School website, you go to sites that are beyond our control. These websites may send their own cookies, collect data or ask for personal information, and the privacy practices described here do not apply to them.\n\nWe are not responsible for the content, privacy policies, or practices of any third-party sites. We advise you to read the privacy policy of any site you visit from ours, especially before you share any personal information. Be informed: the person best placed to protect your privacy is you.",
  },
  {
    title: "Changes to This Privacy Policy",
    icon: AlertCircle,
    content: "We may update this Privacy Policy from time to time. Updates will be posted on this page and, where appropriate, notified via email or app notifications.\n\nChanges become effective once published. This Privacy Policy was last updated on 3 December 2026.",
  },
  {
    title: "Contact Us",
    icon: Mail,
    content: "If you have any questions regarding this Privacy Policy, please contact us:\n\nSeedling Public School & Seedling International Academy\nBank St, Sector 4, Jawahar Nagar, Jaipur, Rajasthan 302004\nEmail: seedlingacademy@hotmail.com\nLandline: 0141-3623000\nMobile: +91 74130 12351\n\nSeedling Modern High School & Seedling Modern International Academy\nAshok Marg, Mahaveer Nagar-II, Durgapura, Jaipur, Rajasthan 302018\nEmail: smhsjaipur@jnujaipur.ac.in\nLandline: 0141-3624000\nMobile: +91 95877 72837\n\nWebsite: https://seedlingschools.com/",
    isLast: true,
  }
];

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-off-white">
      <HeroWrapper
        backgroundImage="/assets/Home/School1.webp"
        title="Privacy Policy"
        badge="Privacy & Safety"
        breadcrumbs={[{ label: "Policies" }]}
        imageAlt="Privacy Policy — Seedling International Academy main school building exterior, Jawahar Nagar, Jaipur"
      />

      {/* Content */}
      <section className="pt-16 pb-10 md:pt-20 md:pb-12 bg-off-white">
        <div className="max-w-4xl mx-auto px-6">
          {/* Intro Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <p className="text-neutral-600 leading-relaxed text-lg font-dm">
              This Privacy Policy describes how Seedling School collects, uses, and safeguards your information when you use our digital services.
            </p>
          </motion.div>

          {/* Sections */}
          <div className="space-y-6">
            {sections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.03 }}
                className={`bg-blue-100 rounded-2xl shadow-md overflow-hidden border ${section.isLast ? 'border-blue-700 bg-crimson/5' : 'border-blue-700'}`}
              >
                <div className="flex items-center gap-4 px-6 py-5 bg-linear-to-r from-navy/5 to-transparent border-b border-neutral-100">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${section.isLast ? 'bg-crimson text-white' : 'bg-navy text-white'}`}>
                    <section.icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-playfair text-xl font-bold text-ink">{section.title}</h2>
                </div>
                <div className="px-6 py-5">
                  {section.content.split('\n\n').map((paragraph, pIndex) => (
                    <p key={pIndex} className="text-neutral-600 leading-relaxed font-dm mb-3 last:mb-0 whitespace-pre-line">{paragraph}</p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
