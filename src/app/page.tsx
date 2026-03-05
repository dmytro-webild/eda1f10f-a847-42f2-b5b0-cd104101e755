"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import AboutMetric from '@/components/sections/about/AboutMetric';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactText from '@/components/sections/contact/ContactText';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import { Award, MapPin, TrendingUp, Users, Zap, Sparkles, Shield } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="mediumLarge"
      sizing="largeSmall"
      background="circleGradient"
      cardStyle="gradient-mesh"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="solid"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="RevFlow"
          navItems={[
            { name: "How It Works", id: "process" },
            { name: "Pricing", id: "pricing" },
            { name: "Testimonials", id: "testimonials" },
            { name: "FAQ", id: "faq" },
            { name: "Get Started", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Dominate Local Search in 90-120 Days"
          description="RevFlow guarantees your business reaches the top #3 rankings on Google Local Search with our 100% success rate. We're the only local SEO agency that puts results first with a proven track record that never fails."
          tag="Guaranteed Results"
          tagIcon={Shield}
          background={{ variant: "sparkles-gradient" }}
          buttons={[
            { text: "Get Your Free Audit", href: "contact" },
            { text: "See Our Results", href: "testimonials" }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/businesswoman-working-laptop_53876-163211.jpg"
          imageAlt="Local SEO dashboard with ranking improvements"
          mediaAnimation="slide-up"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <AboutMetric
          title="Proven Results That Speak For Themselves"
          metrics={[
            { icon: TrendingUp, label: "Clients in Top 3", value: "98%" },
            { icon: MapPin, label: "Average Days to Rank", value: "87" },
            { icon: Users, label: "Local Businesses Served", value: "500+" },
            { icon: Award, label: "Guaranteed Success Rate", value: "100%" }
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="process" data-section="process">
        <FeatureCardMedia
          title="How We Guarantee Top 3 Rankings"
          description="Our proven 4-step local SEO methodology has never failed. We follow a rigorous process optimized for Google's latest algorithms."
          features={[
            {
              id: "1",              title: "Comprehensive Audit",              description: "Deep dive analysis of your current rankings, competitors, and local SEO opportunities",              tag: "Step 1",              imageSrc: "http://img.b2bpic.net/free-photo/workers-looking-monthly-statistics_329181-12025.jpg?_wi=1",              imageAlt: "SEO audit analysis"
            },
            {
              id: "2",              title: "On-Page Optimization",              description: "Strategic keyword placement, meta optimization, and schema markup implementation",              tag: "Step 2",              imageSrc: "http://img.b2bpic.net/free-photo/long-shot-man-walking-outside-with-medical-mask_23-2148693043.jpg?_wi=1",              imageAlt: "On-page optimization work"
            },
            {
              id: "3",              title: "Local Citations & NAP",              description: "Building consistent Name, Address, Phone across all major local directories and platforms",              tag: "Step 3",              imageSrc: "http://img.b2bpic.net/free-photo/creative-business-people-listening-colleague_58466-11191.jpg?_wi=1",              imageAlt: "Local citations strategy"
            },
            {
              id: "4",              title: "Review & Reputation",              description: "Strategic review generation and reputation management to boost local authority",              tag: "Step 4",              imageSrc: "http://img.b2bpic.net/free-photo/businessman-doing-ok-sign-while-holding-growth-chart_23-2148780644.jpg?_wi=1",              imageAlt: "Review management results"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardThree
          title="Simple, Transparent Pricing"
          description="No hidden fees. Only pay when we deliver results. Our pricing covers everything you need for guaranteed top 3 rankings."
          plans={[
            {
              id: "1",              price: "$1,200/mo",              name: "Starter",              buttons: [
                { text: "Start Free Trial", href: "contact" },
                { text: "Learn More", href: "#" }
              ],
              features: [
                "1 target keyword",                "Monthly reporting",                "Local optimization",                "Citation building",                "90-day guarantee"
              ]
            },
            {
              id: "2",              badge: "Most Popular",              badgeIcon: Sparkles,
              price: "$2,500/mo",              name: "Professional",              buttons: [
                { text: "Start Free Trial", href: "contact" },
                { text: "Learn More", href: "#" }
              ],
              features: [
                "Up to 5 target keywords",                "Weekly reporting",                "Full local SEO",                "Review management",                "Competitor analysis",                "90-day guarantee"
              ]
            },
            {
              id: "3",              price: "$4,500/mo",              name: "Enterprise",              buttons: [
                { text: "Schedule Call", href: "contact" },
                { text: "Learn More", href: "#" }
              ],
              features: [
                "Unlimited keywords",                "Daily reporting",                "Multi-location support",                "Advanced review strategy",                "Content marketing",                "Dedicated account manager",                "90-day guarantee"
              ]
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFive
          title="Real Results From Real Clients"
          description="See how RevFlow has transformed local businesses across various industries with guaranteed top 3 rankings."
          testimonials={[
            {
              id: "1",              name: "Marcus Johnson, Owner of Johnson's Plumbing",              date: "Date: 15 November 2024",              title: "From Page 5 to #2 in Just 82 Days",              quote: "RevFlow delivered exactly what they promised. We went from barely visible on Google to the #2 spot for our local plumbing keywords. Our phone has been ringing off the hook. This investment paid for itself in the first month.",              tag: "Plumbing Services",              avatarSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg",              imageSrc: "http://img.b2bpic.net/free-photo/businessman-doing-ok-sign-while-holding-growth-chart_23-2148780644.jpg?_wi=2"
            },
            {
              id: "2",              name: "Sarah Chen, Manager at Chen's Dental Clinic",              date: "Date: 12 November 2024",              title: "Best Marketing Investment We've Made",              quote: "We tried other local SEO agencies before RevFlow. None of them came close. The guaranteed results promise gave us confidence, and they delivered. We're consistently in the top 3 for all our target keywords. Highly recommended.",              tag: "Dental Clinic",              avatarSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg",              imageSrc: "http://img.b2bpic.net/free-photo/long-shot-man-walking-outside-with-medical-mask_23-2148693043.jpg?_wi=2"
            },
            {
              id: "3",              name: "David Rodriguez, Director of Rodriguez Family Law",              date: "Date: 8 November 2024",              title: "Transformed Our Client Pipeline",              quote: "The level of professionalism and results from RevFlow is outstanding. Within 90 days, we were ranking #1 for our primary keywords. The monthly reports are thorough and show exactly where every marketing dollar goes.",              tag: "Legal Services",              avatarSrc: "http://img.b2bpic.net/free-photo/successful-businesswoman-ready-challenges_1163-4336.jpg",              imageSrc: "http://img.b2bpic.net/free-photo/creative-business-people-listening-colleague_58466-11191.jpg?_wi=2"
            },
            {
              id: "4",              name: "Jennifer Walsh, Owner of Walsh Home Services",              date: "Date: 5 November 2024",              title: "#3 Position, More Leads, Higher Revenue",              quote: "RevFlow's guarantee meant everything to us. No risk, all reward. We hit #3 in 95 days exactly and have maintained that position for 6 months now. The ROI has been incredible.",              tag: "Home Services",              avatarSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg",              imageSrc: "http://img.b2bpic.net/free-photo/workers-looking-monthly-statistics_329181-12025.jpg?_wi=2"
            },
            {
              id: "5",              name: "Robert Kim, Co-Founder of Kim's Fitness Studio",              date: "Date: 1 November 2024",              title: "The Only SEO Agency Worth Hiring",              quote: "We were skeptical about guaranteed rankings, but RevFlow backed it up with results. We're #2 locally and our new member sign-ups have doubled. Worth every penny.",              tag: "Fitness Studio",              avatarSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg",              imageSrc: "http://img.b2bpic.net/free-photo/businessman-doing-ok-sign-while-holding-growth-chart_23-2148780644.jpg?_wi=3"
            },
            {
              id: "6",              name: "Amanda Foster, Manager of Foster's Restaurant Group",              date: "Date: 28 October 2024",              title: "Restaurant Booked Solid With Local Customers",              quote: "RevFlow made us visible to our local customers when they were searching. We went from 0 online visibility to #1 for multiple keywords. Our restaurant is busier than ever.",              tag: "Restaurant",              avatarSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg",              imageSrc: "http://img.b2bpic.net/free-photo/long-shot-man-walking-outside-with-medical-mask_23-2148693043.jpg?_wi=3"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Everything you need to know about our guaranteed local SEO service and how we get results."
          faqs={[
            {
              id: "1",              title: "What makes RevFlow's guarantee different?",              content: "Unlike other agencies, we guarantee top #3 rankings within 90-120 days or you don't pay. We've never failed on this promise because our methodology is battle-tested and proven. We only take clients we're confident we can rank."
            },
            {
              id: "2",              title: "How long does it typically take to reach top 3?",              content: "Our clients typically reach top 3 rankings between 87-120 days. We see results begin within 30-45 days with initial improvements, but the guaranteed top 3 position takes the full 90-120 day cycle."
            },
            {
              id: "3",              title: "Do you work with all industries?",              content: "We work with most local service businesses and retail shops. We specialize in competitive local markets and have success across plumbing, dental, legal, home services, fitness, restaurants, and more. We'll tell you upfront if your industry is a good fit."
            },
            {
              id: "4",              title: "What if you don't hit top 3 by day 120?",              content: "We continue working at no cost until we hit the guaranteed result. We've never had to do this because we're selective about our clients and our methods are proven. Your satisfaction and results are guaranteed."
            },
            {
              id: "5",              title: "Are there any hidden fees?",              content: "Zero hidden fees. You pay the monthly service fee. That's it. Everything is included: optimization, citations, reviews, reporting. No upsells, no surprise charges."
            },
            {
              id: "6",              title: "Can I work with multiple RevFlow agents?",              content: "Each client is assigned a dedicated account manager who leads your optimization. They coordinate with our technical team, content specialists, and review strategists. You have one point of contact for everything."
            },
            {
              id: "7",              title: "What if I want to cancel?",              content: "You can cancel anytime. If we haven't hit top 3 yet, we'll continue working at no charge until we do. Once you hit top 3, you're free to cancel without penalty."
            },
            {
              id: "8",              title: "How do you maintain rankings after 90 days?",              content: "After hitting top 3, we continue optimizing and maintaining your position. Most clients stay with us because the ROI is too good to stop. We keep your rankings stable long-term."
            }
          ]}
          faqsAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to dominate your local market? Let's get your business to #1-3 on Google within 90 days."
          animationType="entrance-slide"
          background={{ variant: "sparkles-gradient" }}
          buttons={[
            { text: "Claim Your Free Audit", href: "#" },
            { text: "Schedule Strategy Call", href: "#" }
          ]}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSimple
          columns={[
            {
              title: "Product",              items: [
                { label: "How It Works", href: "#process" },
                { label: "Pricing", href: "#pricing" },
                { label: "Guarantee", href: "#" },
                { label: "Results", href: "#testimonials" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About RevFlow", href: "#" },
                { label: "Our Team", href: "#" },
                { label: "Blog", href: "#" },
                { label: "Contact", href: "#contact" }
              ]
            },
            {
              title: "Resources",              items: [
                { label: "SEO Guide", href: "#" },
                { label: "Case Studies", href: "#" },
                { label: "FAQ", href: "#faq" },
                { label: "Support", href: "#" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Guarantee Terms", href: "#" },
                { label: "Contact Us", href: "#contact" }
              ]
            }
          ]}
          bottomLeftText="© 2024 RevFlow. All rights reserved."
          bottomRightText="Guaranteed Top 3 Local Rankings"
        />
      </div>
    </ThemeProvider>
  );
}