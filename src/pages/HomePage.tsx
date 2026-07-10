import AboutFeaturesSplit from '@/components/sections/about/AboutFeaturesSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqTwoColumn from '@/components/sections/faq/FaqTwoColumn';
import FeaturesRevealCardsBento from '@/components/sections/features/FeaturesRevealCardsBento';
import FeaturesTaggedCards from '@/components/sections/features/FeaturesTaggedCards';
import HeroOverlayMarquee from '@/components/sections/hero/HeroOverlayMarquee';
import MetricsSimpleCards from '@/components/sections/metrics/MetricsSimpleCards';
import TestimonialRatingCards from '@/components/sections/testimonial/TestimonialRatingCards';
import { Code, Database, Monitor, Palette, Shield, Zap } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroOverlayMarquee
      tag="Digital Transformation Partner"
      title="Elevate Your Brand with Dave Digital"
      description="We specialize in crafting bespoke digital experiences for forward-thinking startups and established brands."
      primaryButton={{
        text: "View Our Work",
        href: "#services",
      }}
      secondaryButton={{
        text: "Contact Us",
        href: "#contact",
      }}
      items={[
        {
          text: "Modern Web Design",
          icon: Monitor,
        },
        {
          text: "Custom SaaS Solutions",
          icon: Code,
        },
        {
          text: "Strategic Branding",
          icon: Zap,
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/portrait-person-autism-day-awareness-collage-style_23-2151355248.jpg"
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutFeaturesSplit
      tag="Who We Are"
      title="Design-Driven Innovation"
      description="At Dave Digital, we believe that every pixel tells a story. Our team combines technical excellence with creative passion to deliver products that don't just work—they inspire."
      items={[
        {
          icon: Shield,
          title: "Secure Foundations",
          description: "Built for scale, security, and performance from day one.",
        },
        {
          icon: Database,
          title: "Modern Tech Stack",
          description: "Leveraging latest frameworks to deliver high-quality code.",
        },
        {
          icon: Palette,
          title: "Crafted Design",
          description: "Pixel-perfect interfaces optimized for user engagement.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/modern-office-design-illuminated-by-electric-lamps-generated-by-ai_188544-27371.jpg"
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="features" data-section="features">
    <SectionErrorBoundary name="features">
          <FeaturesTaggedCards
      tag="Our Expertise"
      title="High-Impact Digital Solutions"
      description="Comprehensive services to turn your vision into a reality."
      items={[
        {
          tag: "Web Design",
          title: "UI/UX Architecture",
          description: "User-centric design flows that convert visitors into loyal customers.",
          primaryButton: {
            text: "Learn More",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/technology-polygonal-blue-background-abstract-low-poly-connected-with-dots-lines_90220-494.jpg",
        },
        {
          tag: "Development",
          title: "SaaS Platform Build",
          description: "Robust backend solutions for scalable, fast, and secure platforms.",
          primaryButton: {
            text: "Learn More",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/loading-digital-data_23-2151954713.jpg",
        },
        {
          tag: "Branding",
          title: "Brand Identity",
          description: "Consistent design systems that strengthen brand trust and market presence.",
          primaryButton: {
            text: "Learn More",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/3d-geometric-abstract-twist-background_1048-17489.jpg",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services" data-section="services">
    <SectionErrorBoundary name="services">
          <FeaturesRevealCardsBento
      tag="Services"
      title="Comprehensive Capabilities"
      description="We build custom, high-performance websites for businesses looking to increase their online presence, generate more leads, and convert visitors into customers. Projects typically range from $1,000 to $3,000, depending on the features and complexity."
      items={[
        {
          title: "Mobile First Design",
          description: "Responsive designs optimized for every device and platform.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-modern-background-with-flowing-cyber-lines_1048-14148.jpg",
        },
        {
          title: "API Integrations",
          description: "Seamless connections between your business tools and platforms.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/structure-abstract-background-with-copy-space_1194-638424.jpg",
        },
        {
          title: "Conversion Rate",
          description: "Data-driven optimizations to increase your ROI.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-wavy-grey-layered-background_779267-3677.jpg",
        },
        {
          title: "SEO Strategy",
          description: "Boosting organic growth with advanced search optimization.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/programmer-home-office-looking-ui-pc-screen-typing-code_482257-118822.jpg",
        },
        {
          title: "Cloud Migration",
          description: "Securely transitioning your infrastructure to the cloud.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-style-building-with-curvy-black-walls-bright-blue-windows_181624-5929.jpg",
        },
        {
          title: "Maintenance",
          description: "24/7 support to keep your products running smooth.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-connected-lines-painted-with-colorful-markers-white-paper-lines-charts-shedule_171337-11029.jpg",
        },
        {
          title: "Analytics",
          description: "Detailed insights to guide your digital decisions.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/broker-looking-laptop-analyzing-stock-market-invest-trading-stocks-graph_169016-48828.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsSimpleCards
      tag="The Impact"
      title="Results You Can Trust"
      description="We don't just deliver projects, we deliver growth."
      metrics={[
        {
          value: "150+",
          description: "Projects Delivered Successfully",
        },
        {
          value: "99.9%",
          description: "Uptime on All Platforms",
        },
        {
          value: "2M+",
          description: "Monthly Active Users Supported",
        },
        {
          value: "50+",
          description: "Brands Empowered Globally",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialRatingCards
      tag="What Clients Say"
      title="Trusted by Visionaries"
      description="Proven success stories across multiple industries."
      testimonials={[
        {
          name: "Alex Rivers",
          role: "CEO",
          quote: "Dave Digital transformed our core infrastructure. The result was seamless.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-confident-asian-man-with-arms-crossed_1262-884.jpg",
        },
        {
          name: "Sarah Chen",
          role: "Founder",
          quote: "Exceptional eye for design and reliable engineering. Highly recommended.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-confident-businessman-black-wall_176420-3459.jpg",
        },
        {
          name: "Mark Evans",
          role: "CTO",
          quote: "Professional, fast, and delivered exactly what was promised on time.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-technician-data-center-monitoring-system-performance_482257-125692.jpg",
        },
        {
          name: "Julia Park",
          role: "Director",
          quote: "A perfect partnership for our agency growth strategy this year.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-woman-work_23-2149636313.jpg",
        },
        {
          name: "David Kim",
          role: "Lead PM",
          quote: "Their work ethic and technical expertise are truly second to none.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-employee-paying-attention_1098-4105.jpg",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqTwoColumn
      tag="FAQs"
      title="Common Questions"
      description="Everything you need to know about working with us."
      items={[
        {
          question: "What is your typical project timeline?",
          answer: "Projects typically range from 4 to 12 weeks depending on scope.",
        },
        {
          question: "Do you offer post-launch support?",
          answer: "Yes, we provide ongoing maintenance and technical support packages.",
        },
        {
          question: "Can you integrate with existing systems?",
          answer: "Absolutely, we specialize in complex API and legacy system integrations.",
        },
        {
          question: "Are your solutions scalable?",
          answer: "We build all our platforms using robust and scalable modern technologies.",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Get in Touch"
      text="Ready to bring your digital vision to life? Let's talk."
      primaryButton={{
        text: "Email demeka120@gmail.com",
        href: "mailto:demeka120@gmail.com",
      }}
      secondaryButton={{
        text: "Call 0899625996",
        href: "tel:0899625996",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
