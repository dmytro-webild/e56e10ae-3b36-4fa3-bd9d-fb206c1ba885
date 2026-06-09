"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Activity, Apple, Droplets, Gauge, Heart, Leaf, LineChart, Moon, Scale, Users, Utensils } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="medium"
        sizing="mediumLarge"
        background="floatingGradient"
        cardStyle="gradient-mesh"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Progress",
          id: "progress",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="HealthTracker"
    />
  </div>

  <div id="home" data-section="home">
      <HeroCentered
      background={{
        variant: "radial-gradient",
      }}
      title="Achieve Your Health Goals"
      description="Effortlessly track your fitness, nutrition, and well-being in one intuitive platform. Take control of your health journey today!"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-confident-muscular-sport-person-looking-camera_23-2148162110.jpg",
          alt: "User 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/top-view-arrangement-with-smiley-emoji-card_23-2148860314.jpg",
          alt: "User 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-female-looking-camera-crop-top-checkered-shirt-pants-looking-happy-front-view_176474-104116.jpg",
          alt: "User 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/handsome-dark-skinned-tired-male-jogger-having-rest-riverside-after-every-morning-outdoor-workout-sitting-pavement-thinking-about-his-future-career-looking-serious-sad-thoughtful_273609-1180.jpg",
          alt: "User 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-attractive-sporty-man-t-shirt-isolated-grey-background_613910-9371.jpg",
          alt: "Medium shot athletic man posing",
        },
      ]}
      avatarText="Join 10,000+ health enthusiasts"
      buttons={[
        {
          text: "Start Tracking",
          href: "#contact",
        },
        {
          text: "Learn More",
          href: "#features",
        },
      ]}
      buttonAnimation="slide-up"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Daily Workouts",
          icon: Activity,
        },
        {
          type: "text-icon",
          text: "Nutrition Logging",
          icon: Apple,
        },
        {
          type: "text-icon",
          text: "Sleep Monitoring",
          icon: Moon,
        },
        {
          type: "text-icon",
          text: "Hydration Goals",
          icon: Droplets,
        },
        {
          type: "text-icon",
          text: "Mindfulness",
          icon: Leaf,
        },
        {
          type: "text-icon",
          text: "Progress Reports",
          icon: LineChart,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={true}
      title="Your Journey to a Healthier You, Simplified"
      metrics={[
        {
          icon: Heart,
          label: "Workouts Logged",
          value: "500K+",
        },
        {
          icon: Utensils,
          label: "Meals Tracked",
          value: "2M+",
        },
        {
          icon: Users,
          label: "Active Users",
          value: "100K+",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyOne
      useInvertedBackground={false}
      title="Comprehensive Tracking Features"
      description="From daily activity logs to detailed nutritional breakdowns, we cover every aspect of your health, making it easier to reach your personal best."
      accordionItems={[
        {
          id: "fitness",
          title: "Advanced Fitness Tracking",
          content: "Log every workout, track reps, sets, and progress over time. Our smart algorithms adapt to your performance.",
        },
        {
          id: "nutrition",
          title: "Personalized Nutrition Logging",
          content: "Easily record your meals and get instant insights into your caloric intake, macros, and micro-nutrients. Custom meal plans available.",
        },
        {
          id: "sleep",
          title: "Insightful Sleep Analysis",
          content: "Understand your sleep patterns with detailed reports on duration, quality, and recovery. Improve your rest, improve your life.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/doctor-provides-cancer-screening-guidance-patient-office_482257-126373.jpg"
      imageAlt="Health tracking app dashboard on a phone"
      mediaAnimation="slide-up"
      mediaPosition="right"
    />
  </div>

  <div id="progress" data-section="progress">
      <MetricCardOne
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      metrics={[
        {
          id: "workouts",
          value: "30+",
          title: "Workouts Completed",
          description: "Maintain consistency with your exercise routine.",
          icon: Activity,
        },
        {
          id: "weight",
          value: "10lbs",
          title: "Weight Lost",
          description: "Celebrate your journey towards a healthier weight.",
          icon: Scale,
        },
        {
          id: "steps",
          value: "10K+",
          title: "Average Daily Steps",
          description: "Increase your daily activity effortlessly.",
          icon: Gauge,
        },
        {
          id: "hydration",
          value: "2L+",
          title: "Daily Water Intake",
          description: "Stay hydrated and feel your best every day.",
          icon: Droplets,
        },
      ]}
      title="Visualize Your Progress, Stay Motivated"
      description="See your improvements over time with interactive charts and personalized insights that keep you engaged and on track to achieve your health goals."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          handle: "@sarah_health",
          testimonial: "HealthTracker made fitness fun again! I love seeing my progress graphs.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-confident-businesswoman-suit-cross-arms-chest-looking-like-real-professional-smili_1258-122403.jpg",
          imageAlt: "Sarah Johnson",
        },
        {
          id: "2",
          name: "Michael T.",
          handle: "@michaelt_fit",
          testimonial: "The nutrition logging is a game changer. I've never been so aware of my diet.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-hispanic-man-standing-isolated-background-looking-sleepy-tired-exhausted-fatigue-hangover-lazy-eyes-morning_839833-16668.jpg",
          imageAlt: "Michael Thompson",
        },
        {
          id: "3",
          name: "Emily R.",
          handle: "@emily_runs",
          testimonial: "Finally, an app that helps me connect all aspects of my health. Highly recommend!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/brunette-woman-wearing-sport-clothes_329181-13209.jpg",
          imageAlt: "Emily Rodriguez",
        },
        {
          id: "4",
          name: "David K.",
          handle: "@david_wellness",
          testimonial: "The sleep analysis helped me identify patterns and improve my rest dramatically.",
          rating: 4,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-with-ponytail-gray-hooded-sweatshirt_23-2147562392.jpg",
          imageAlt: "David Kim",
        },
        {
          id: "5",
          name: "Jessica L.",
          handle: "@jessica_healthy",
          testimonial: "Intuitive interface and accurate tracking. My go-to for all things health!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-relaxing-nature_23-2148291377.jpg",
          imageAlt: "Jessica Lee",
        },
        {
          id: "6",
          name: "Carlos M.",
          handle: "@carlos_active",
          testimonial: "The community challenges keep me motivated. Best health app out there!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-african-american-athlete-having-break_23-2149063647.jpg",
          imageAlt: "Carlos Martinez",
        },
      ]}
      showRating={true}
      title="Hear From Our Thriving Community"
      description="Real stories from users who transformed their health and wellness journey with HealthTracker."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "How accurate is the tracking data?",
          content: "Our app integrates with leading wearable devices and uses advanced algorithms to ensure highly accurate tracking of your activities, nutrition, and sleep metrics.",
        },
        {
          id: "q2",
          title: "Can I integrate with other health apps?",
          content: "Yes, HealthTracker offers seamless integration with popular health and fitness applications, allowing you to centralize all your health data in one place.",
        },
        {
          id: "q3",
          title: "Is my personal health data secure?",
          content: "We prioritize your privacy and data security. All personal health information is encrypted and stored securely, complying with strict data protection regulations.",
        },
      ]}
      sideTitle="Your Health Questions, Answered"
      sideDescription="Find quick answers to common questions about using HealthTracker and maximizing its benefits for your well-being."
      faqsAnimation="slide-up"
      textPosition="left"
      showCard={true}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "animated-grid",
      }}
      tag="Stay Connected"
      title="Ready to Start Your Health Journey?"
      description="Sign up for exclusive updates, tips, and get started with HealthTracker today. It's time to invest in a healthier you!"
      inputPlaceholder="Enter your email"
      buttonText="Sign Up"
      termsText="By clicking Sign Up you're confirming that you agree with our Terms and Conditions."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      logoSrc="http://img.b2bpic.net/free-photo/3d-render-dumbbells-set-realistic-detailed-close-up-view-isolated-sport-element-fitness-dumbbell-design_460848-6279.jpg"
      logoAlt="HealthTracker Logo"
      columns={[
        {
          items: [
            {
              label: "Home",
              href: "#home",
            },
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Features",
              href: "#features",
            },
          ],
        },
        {
          items: [
            {
              label: "Community",
              href: "#testimonials",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Support",
              href: "#contact",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
            {
              label: "Cookie Settings",
              href: "#",
            },
          ],
        },
      ]}
      logoText="HealthTracker"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
