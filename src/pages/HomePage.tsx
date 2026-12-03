import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import TeamPortraitCarouselPanel from "@/components/sections/team/TeamPortraitCarouselPanel";
import FeaturesStepWashCards from "@/components/sections/features/FeaturesStepWashCards";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <LoaderChipFill
        label="Complete Air Systems"
      />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Wangara & Perth Metro"
          title="Perth's Cool Under Pressure."
          description="Expert air conditioning installation, servicing, and repairs across Perth. Clean, fast, and fully tidy local technicians."
          primaryButton={{
            text: "Get Free Quote",
            href: "#contact-dark-form-card"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/close-up-ventilation-system_23-2149388992.jpg"
          imageAlt="outdoor air conditioning units"
          introDelay={1.2}
          kpis={[
            {
              label: "Google Rating",
              value: "4.8★",
              delta: "170+",
              trend: [
                4,
                5,
                5,
                5,
                5,
                5
              ]
            },
            {
              label: "Service Area",
              value: "Perth",
              delta: "Wangara",
              trend: [
                10,
                14,
                18,
                22,
                25,
                28
              ]
            },
            {
              label: "Local Support",
              value: "5 Days",
              delta: "Mon-Fri",
              trend: [
                7,
                7,
                7,
                7,
                7
              ]
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Services"
          title="Cooling and electrical done right"
          description="From single-room split systems to whole-home ducted installs and custom electrical wiring across Perth."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/close-up-worker-operating-industrial-machine-factory_637285-4184.jpg"
          items={[
            {
              tag: "Cooling",
              title: "Split system installation",
              description: "Single and multi-split AC units fitted cleanly for any room setup.",
              tags: [
                "Single Split",
                "Multi Split",
                "Wall Mounted",
                "Clean Install"
              ]
            },
            {
              title: "Ducted air conditioning",
              description: "Whole-home climate control with custom zone design and quiet operation.",
              imageSrc: "https://img.b2bpic.net/free-photo/zoom-shot-manifold-meters_482257-91084.jpg",
              imageAlt: "manifold gauges on air conditioner"
            },
            {
              title: "Evaporative cooling repair",
              description: "Seasonal servicing, pad replacement, and emergency breakdown repairs.",
              value: "100%",
              valueLabel: "Perth suburb coverage"
            },
            {
              tag: "Electrical",
              title: "Complementary electrical work",
              description: "Hard-wiring appliances, dedicated sauna circuits, and main switchboard upgrades.",
              rows: [
                {
                  label: "Sauna hard-wiring",
                  value: "Available"
                },
                {
                  label: "Dedicated circuits",
                  value: "Available"
                },
                {
                  label: "Safety switches",
                  value: "Fitted"
                }
              ]
            },
            {
              title: "Servicing and maintenance",
              description: "Routine filter cleans, gas checks, and system efficiency optimization.",
              imageSrc: "https://img.b2bpic.net/free-photo/full-shot-mean-cleaning-air_23-2149482329.jpg",
              imageAlt: "Full shot mean cleaning the air"
            },
            {
              title: "Fast breakdown repairs",
              description: "Prompt diagnostic and quick fault restoration when your cooling fails.",
              value: "4.8★",
              valueLabel: "Google rated service"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="We specialize in clean, efficient air conditioning installs across Perth, taking on low roof pitches and tight spaces that others avoid."
          items={[
            {
              icon: "zap",
              title: "Fast turnaround",
              description: "Quick site visits, clear upfront quotes, and prompt completion for all AC installs."
            },
            {
              icon: "sparkles",
              title: "Drop sheets & cleanup",
              description: "We treat your home with respect and leave every work area completely spotless."
            },
            {
              icon: "shield-check",
              title: "Tricky roofs welcome",
              description: "Experienced with low pitches, multi-storey homes, and tight ceiling spaces in Perth."
            },
            {
              icon: "wrench",
              title: "Direct trade expert",
              description: "Speak directly with skilled tradespeople who know cooling and electrical systems inside out."
            }
          ]}
        />
      </div>

      <div id="team-portrait-carousel-panel" data-webild-section="TeamPortraitCarouselPanel" data-webild-section-id="TeamPortraitCarouselPanel-1" data-section="team-portrait-carousel-panel">
        <TeamPortraitCarouselPanel
          tag="Our Team"
          title="Licensed Air Conditioning Experts in Wangara"
          description="Dedicated technicians delivering fast, clean, and efficient cooling solutions across Perth metro."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/modern-architectural-building-with-pool-reflection_23-2151993726.jpg"
          ariaLabel="Complete Air Systems Team"
          items={[
            {
              name: "James Carter",
              role: "Founder & Master Technician",
              imageSrc: "https://img.b2bpic.net/free-photo/shirt-smiling-skill-gesture-occupation_1134-1049.jpg",
              imageAlt: "shirt smiling skill gesture occupation"
            },
            {
              name: "Megan Webb",
              role: "Lead Installation Technician",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-blue-t-shirt-standing-with-crossed-arms-looking-cheerful_176474-17855.jpg",
              imageAlt: "Young woman in blue t-shirt standing with crossed arms and looking cheerful"
            },
            {
              name: "Owen Hughes",
              role: "Senior HVAC Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/man-working-mdf-boards-warehouse_23-2149384837.jpg",
              imageAlt: "Man working in a mdf boards warehouse"
            },
            {
              name: "Priya Shaw",
              role: "Operations Manager",
              imageSrc: "https://img.b2bpic.net/free-photo/smiley-mature-woman-using-her-tablet_23-2148404400.jpg",
              imageAlt: "Smiley mature woman using her tablet"
            },
            {
              name: "Andre Price",
              role: "AC & Electrical Installer",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-mechanic-with-pen-folder_23-2147897930.jpg",
              imageAlt: "Handsome mechanic with pen and folder"
            },
            {
              name: "Jessica Graham",
              role: "Technical Coordinator",
              imageSrc: "https://img.b2bpic.net/free-photo/middle-aged-delivery-woman-blue-uniform-cap-holding-clipboard-pencil-writing-looking-with-pensive-expression-thinking-standing-pink-wall_141793-64584.jpg",
              imageAlt: "Middle aged delivery woman in blue uniform and cap holding clipboard and pencil writing looking with pensive expression thinking standing over pink wall"
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="FeaturesStepWashCards" data-webild-section-id="FeaturesStepWashCards-1" data-section="process" data-tone="deep">
        <FeaturesStepWashCards
          className="bg-transparent"
          tag="Our Process"
          title="How We Get You Cooling"
          description="Three simple steps to fast, reliable air conditioning service in Perth."
          items={[
            {
              title: "1. Request a Quote",
              description: "Call or contact us for a free estimate on your AC system.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-red-sweater-with-red-cup-reads-book_169016-12970.jpg",
              imageAlt: "Young woman in a red sweater with a red cup reads a book."
            },
            {
              title: "2. Professional Installation",
              description: "Our licensed technicians arrive on time for a clean, precise install.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-foreman-orange-work-clothes-yellow-hardhat-using-electric-drill-work-new-apartments_574295-1987.jpg",
              imageAlt: "Young foreman in orange work clothes and yellow hardhat using electric drill at work in new apartments"
            },
            {
              title: "3. Enjoy Total Comfort",
              description: "Relax in complete indoor climate control with total peace of mind.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-modern-industrial-lights_23-2148238647.jpg",
              imageAlt: "Close-up modern industrial lights"
            }
          ]}
          cta={{
            text: "Request Free Quote",
            href: "#contact-dark-form-card"
          }}
        />
      </div>

      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          tag="Client Reviews"
          title="What Our Customers Say"
          items={[
            {
              company: "Split System Install",
              quote: "We had three split system air conditioners installed. They were fast, efficient and clean. Our low roof pitch made it tricky, but the team handled every challenge easily!",
              name: "Dean H.",
              role: "Homeowner, Wangara",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-ventilation-system_23-2149388964.jpg",
              imageAlt: "close up of ventilation ducting",
              stats: [
                {
                  label: "Units Installed",
                  value: "3 Split Systems"
                },
                {
                  label: "Service Rating",
                  value: "5 Stars"
                }
              ]
            },
            {
              company: "Sauna Electrical Work",
              quote: "Fantastic service! Two weeks before Christmas we needed our sauna hard-wired. Paul visited the next day and the team completed the work three days later. Highly recommend!",
              name: "Bruno Marchetti",
              role: "Homeowner, Darch",
              imageSrc: "https://img.b2bpic.net/free-photo/checking-conditioner_1098-17787.jpg",
              imageAlt: "technician inspecting indoor air conditioner unit",
              stats: [
                {
                  label: "Response Time",
                  value: "Next Day"
                },
                {
                  label: "Turnaround",
                  value: "3 Days Total"
                }
              ]
            },
            {
              company: "Evaporative Cooling",
              quote: "Excellent communication from start to finish. The technicians arrived right on time, kept our floors completely clean, and serviced our evaporative system perfectly.",
              name: "Megan Webb",
              role: "Homeowner, Joondalup",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-woman-chats-smartphone-app-sits-home-sofa-uses-mobile-phone_1258-200149.jpg",
              imageAlt: "Portrait of smiling woman chats on smartphone app sits at home on sofa and uses mobile phone",
              stats: [
                {
                  label: "Punctuality",
                  value: "On Time"
                },
                {
                  label: "Cleanliness",
                  value: "100% Tidy"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="contact-dark-form-card" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact-dark-form-card">
        <ContactDarkFormCard
          title="Request Your Free Perth Cooling Quote"
          formTitle="Fast Quote & Service Request"
          fields={{
            name: "Full Name",
            email: "Email Address",
            company: "Suburb",
            message: "Service Required"
          }}
          placeholders={{
            name: "e.g. Dean Harvey",
            email: "info@completeairsystems.com.au",
            company: "e.g. Wangara",
            message: "Describe your AC unit, installation or repair needs..."
          }}
          submitText="Send Quote Request"
          sendingText="Sending quote request..."
          successText="Thank you! Our team will contact you shortly."
          errorText="Submission failed. Please call (08) 9204 4511."
          imageSrc="https://img.b2bpic.net/free-photo/smiling-young-brunette-woman-sits-sofa-living-room-holds-notebook-reads-her-notes-studies_1258-201922.jpg"
          imageAlt="modern house facade"
        />
      </div>
    </>
  );
}
