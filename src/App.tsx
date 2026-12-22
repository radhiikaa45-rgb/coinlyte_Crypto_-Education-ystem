import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { LearningSection } from './components/LearningSection';
import { CoursesSection } from './components/CoursesSection';
import { VideosSection } from './components/VideosSection';
import { WhySection } from './components/WhySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import {
  EnrollModal,
  PlaceholderLinkModal,
  TopicGuideModal,
  type PlaceholderInfo,
} from './components/Modals';
import type { CourseItem, LearningTopic } from './data/content';

export default function App() {
  const [activeTopic, setActiveTopic] = useState<LearningTopic | null>(null);
  const [enrollingCourse, setEnrollingCourse] = useState<CourseItem | null>(null);
  const [placeholderInfo, setPlaceholderInfo] = useState<PlaceholderInfo | null>(null);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePlaceholderLink = (
    label: string,
    configPath: string,
    currentValue: string
  ) => {
    setPlaceholderInfo({ label, configPath, currentValue });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#05070E] text-[#F1F5F9]">
        <Navbar />

        <main>
          <HeroSection
            onExploreCourses={() => scrollToSection('#courses')}
            onWatchVideos={() => scrollToSection('#videos')}
          />
          <AboutSection />
          <LearningSection onSelectTopic={(topic) => setActiveTopic(topic)} />
          <CoursesSection onEnroll={(course) => setEnrollingCourse(course)} />
          <VideosSection onPlaceholderLink={handlePlaceholderLink} />
          <WhySection />
          <ContactSection onPlaceholderLink={handlePlaceholderLink} />
        </main>

        <Footer />

        {/* Interactive Learning Guide Drawer */}
        <TopicGuideModal
          topic={activeTopic}
          onClose={() => setActiveTopic(null)}
          onExploreCourses={() => scrollToSection('#courses')}
        />

        {/* Course Enrollment Inquiry Modal */}
        <EnrollModal
          course={enrollingCourse}
          onClose={() => setEnrollingCourse(null)}
        />

        {/* Helpful Notice for Editable Placeholder Links */}
        <PlaceholderLinkModal
          info={placeholderInfo}
          onClose={() => setPlaceholderInfo(null)}
        />
      </div>
    </MotionConfig>
  );
}
