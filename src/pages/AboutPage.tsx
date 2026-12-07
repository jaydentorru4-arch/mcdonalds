import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { OFFICIAL_IMAGES } from '../data/menuData';

const UK_TIMELINE = [
  {
    year: '1974',
    title: 'First UK Restaurant in Woolwich',
    detail:
      'McDonald’s opened its very first British restaurant on Powis Street, Woolwich, south-east London on 12 October 1974 — serving the Big Mac for 45p.',
  },
  {
    year: '1978',
    title: 'Long-Term British Supply Partnerships',
    detail:
      'Established deep partnerships with UK & Irish agricultural processors to build a traceable domestic supply chain.',
  },
  {
    year: '2008',
    title: 'Free-Range Eggs & Rainforest Alliance Coffee',
    detail:
      'Switched to 100% free-range British eggs across the breakfast menu and 100% Rainforest Alliance certified Arabica coffee beans.',
  },
  {
    year: '2021',
    title: 'Plan for Change Launched',
    detail:
      'Launched our comprehensive UK & Ireland sustainability strategy committing to net-zero emissions across our business and value chain by 2040.',
  },
  {
    year: 'Today',
    title: 'Over 1,400 UK & Ireland Restaurants',
    detail:
      'Working alongside more than 23,000 British and Irish farmers while supporting local high streets and community initiatives.',
  },
];

const SOURCING_PILLARS = [
  {
    title: '100% British & Irish Beef',
    metric: '23,000+ Farms',
    description:
      'Every beef patty served in our UK restaurants is made from 100% forequarter and flank cuts from Red Tractor or Bord Bia farm-assured British and Irish cattle.',
  },
  {
    title: 'RSPCA Assured Free-Range Eggs',
    metric: '100% Free-Range',
    description:
      'Every egg cracked into our McMuffins® each morning comes from RSPCA Assured free-range British farms.',
  },
  {
    title: 'Sustainable Fish & Coffee',
    metric: 'MSC & Rainforest Alliance',
    description:
      'Our Filet-O-Fish® uses Marine Stewardship Council certified wild-caught pollock, and all McCafé® beans carry Rainforest Alliance certification.',
  },
  {
    title: 'Dedicated Cooking Vats',
    metric: 'Vegan Certified Options',
    description:
      'McDonald’s Fries, Hash Browns, and Veggie Dippers are cooked in dedicated vats using a blend of rapeseed and sunflower oils.',
  },
];

export const AboutPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Menu & Nutrition');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormError('Please fill in your name, email address, and message.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Documentary Editorial Hero */}
      <section className="bg-[#27251F] text-white">
        <div className="max-w-[1260px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 px-4 sm:px-6 lg:px-10 py-14 lg:py-20 flex flex-col justify-center">
            <p className="text-xs font-bold text-[#FFC72C] mb-3">
              Since October 1974 · Woolwich to Nationwide
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-black text-white leading-tight tracking-tight mb-4 [text-wrap:balance]">
              About McDonald&apos;s UK
            </h1>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
              For over five decades, McDonald&apos;s UK has partnered with British and Irish farmers, local franchise owners, and communities across more than 1,400 restaurants.
            </p>
          </div>

          <div className="lg:col-span-6 bg-white p-6 sm:p-10 grid grid-cols-3 gap-4 items-center">
            <img
              src={OFFICIAL_IMAGES.sausageMcMuffin}
              alt="Official McDonald’s UK Sausage & Egg McMuffin made with free-range British eggs"
              referrerPolicy="no-referrer"
              className="w-full max-h-[210px] object-contain"
            />
            <img
              src={OFFICIAL_IMAGES.bigMac}
              alt="Official McDonald’s UK Big Mac made with 100% British and Irish beef"
              referrerPolicy="no-referrer"
              className="w-full max-h-[230px] object-contain"
            />
            <img
              src={OFFICIAL_IMAGES.mcCafeFlatWhite}
              alt="Official McDonald’s UK McCafé Flat White"
              referrerPolicy="no-referrer"
              className="w-full max-h-[210px] object-contain"
            />
          </div>
        </div>
      </section>

      {/* Company History Timeline */}
      <section className="py-16 lg:py-20 border-b border-[#27251F]/10">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold text-[#DA291C] mb-2">
              Company History
            </p>
            <h2 className="font-display text-3xl font-black text-[#27251F] tracking-tight">
              From Powis Street, Woolwich to 1,400+ Restaurants
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {UK_TIMELINE.map((milestone) => (
              <div
                key={milestone.year}
                className="bg-[#F7F6F3] p-6 rounded-[4px] border border-[#27251F]/12 flex flex-col"
              >
                <div className="font-display text-2xl font-black text-[#DA291C] mb-2 tabular-nums">
                  {milestone.year}
                </div>
                <h3 className="font-display text-base font-extrabold text-[#27251F] mb-2 leading-snug">
                  {milestone.title}
                </h3>
                <p className="text-sm text-[#27251F]/75 leading-relaxed">
                  {milestone.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Food Quality & Sourcing */}
      <section className="bg-[#FFC72C] text-[#27251F] py-16 lg:py-20">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold text-[#DA291C] mb-2">
              Food Quality &amp; British Sourcing
            </p>
            <h2 className="font-display text-3xl font-black text-[#27251F] tracking-tight">
              Quality Ingredients From Farm to Front Counter
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SOURCING_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-white p-6 rounded-[4px] border border-[#27251F]/15"
              >
                <div className="text-xs font-extrabold text-[#DA291C] mb-2">
                  {pillar.metric}
                </div>
                <h3 className="font-display text-lg font-black text-[#27251F] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#27251F]/75 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability — Plan for Change */}
      <section className="bg-[#DA291C] text-white py-16 lg:py-20">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold text-[#FFC72C] mb-2">
              Sustainability Strategy
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-white tracking-tight mb-4 [text-wrap:balance]">
              Our Plan for Change: Net Zero by 2040
            </h2>
            <p className="text-base text-white/90 leading-relaxed">
              McDonald&apos;s UK &amp; Ireland is committed to reaching net-zero greenhouse gas emissions across our entire business and supply chain by 2040 — investing in regenerative farming, renewable energy, and circular packaging.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-[#27251F] p-6 rounded-[4px]">
              <div className="font-display text-2xl font-black text-[#FFC72C] mb-2 tabular-nums">
                2040
              </div>
              <h3 className="font-display text-base font-bold text-white mb-2">
                Net Zero Ambition
              </h3>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                Full UK &amp; Ireland value chain net-zero target backed by science-based milestones.
              </p>
            </div>

            <div className="bg-[#27251F] p-6 rounded-[4px]">
              <div className="font-display text-2xl font-black text-[#FFC72C] mb-2">
                Farm Forward
              </div>
              <h3 className="font-display text-base font-bold text-white mb-2">
                Regenerative Grazing
              </h3>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                Pilots like Brongain Farm in Wales research lower-carbon beef and adaptive paddock grazing.
              </p>
            </div>

            <div className="bg-[#27251F] p-6 rounded-[4px]">
              <div className="font-display text-2xl font-black text-[#FFC72C] mb-2">
                Packaging
              </div>
              <h3 className="font-display text-base font-bold text-white mb-2">
                Circular Materials
              </h3>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                Transitioning to fibre-based McFlurry® lids, wooden cutlery, paper straws, and in-store recycling hubs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information & Customer Inquiry Form */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-bold text-[#DA291C] mb-2">
                Get in Touch
              </p>
              <h2 className="font-display text-3xl font-black text-[#27251F] tracking-tight mb-3">
                UK Contact Information
              </h2>
              <p className="text-sm sm:text-base text-[#27251F]/75 leading-relaxed">
                Have a question about menu ingredients, allergens, or a recent restaurant visit? Reach our UK Customer Services team below.
              </p>
            </div>

            <div className="bg-[#F7F6F3] p-6 rounded-[4px] border border-[#27251F]/12 space-y-4 text-sm">
              <div>
                <div className="font-bold text-[#27251F]">McDonald&apos;s Restaurants Ltd (UK Head Office)</div>
                <div className="text-[#27251F]/75">
                  11–59 High Road, East Finchley, London N2 8AW, United Kingdom
                </div>
              </div>
              <div>
                <div className="font-bold text-[#27251F]">Customer Services Line</div>
                <div className="text-[#27251F]/75 tabular-nums">
                  0370 524 4622 (Monday – Saturday, 08:00 – 20:00)
                </div>
              </div>
              <div>
                <div className="font-bold text-[#27251F]">Breakfast &amp; Main Menu Hours</div>
                <div className="text-[#27251F]/75">
                  Breakfast: 05:00 – 11:00 · Main Menu: From 11:00 daily
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#F7F6F3] p-6 sm:p-8 rounded-[4px] border border-[#27251F]/12">
              <h3 className="font-display text-xl font-black text-[#27251F] mb-5">
                Send a Customer Enquiry
              </h3>

              {submitted ? (
                <div className="bg-white p-6 rounded-[4px] border border-[#27251F]/15 space-y-4">
                  <div className="flex items-center gap-3 text-[#27251F]">
                    <CheckCircle2 className="w-6 h-6 text-[#DA291C] shrink-0" aria-hidden="true" />
                    <span className="font-display text-lg font-black">
                      Thank you, {name}
                    </span>
                  </div>
                  <p className="text-sm text-[#27251F]/80 leading-relaxed">
                    Your enquiry regarding <strong>{topic}</strong> has been recorded for our UK Customer Care showcase. We will respond to <strong>{email}</strong> as soon as possible.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="px-4 py-2 text-xs font-bold bg-[#27251F] text-[#FFC72C] rounded-[4px] hover:bg-[#DA291C] hover:text-white transition-colors cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {formError && (
                    <div
                      role="alert"
                      className="p-3 bg-[#DA291C] text-white text-xs font-bold rounded-sm"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold text-[#27251F] mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="w-full h-11 px-3.5 bg-white border border-[#27251F]/20 rounded-[4px] text-sm text-[#27251F] focus:outline-none focus:border-[#DA291C]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold text-[#27251F] mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@example.co.uk"
                        className="w-full h-11 px-3.5 bg-white border border-[#27251F]/20 rounded-[4px] text-sm text-[#27251F] focus:outline-none focus:border-[#DA291C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-bold text-[#27251F] mb-1.5">
                      Enquiry Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full h-11 px-3.5 bg-white border border-[#27251F]/20 rounded-[4px] text-sm text-[#27251F] focus:outline-none focus:border-[#DA291C]"
                    >
                      <option value="Menu & Nutrition">Menu &amp; Nutrition</option>
                      <option value="Allergens & Dietary">Allergens &amp; Dietary</option>
                      <option value="Sourcing & Plan for Change">Sourcing &amp; Plan for Change</option>
                      <option value="Restaurant Experience">Restaurant Experience</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold text-[#27251F] mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your question for McDonald's UK..."
                      className="w-full p-3.5 bg-white border border-[#27251F]/20 rounded-[4px] text-sm text-[#27251F] focus:outline-none focus:border-[#DA291C]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-extrabold bg-[#DA291C] text-white hover:bg-[#27251F] transition-colors rounded-[4px] cursor-pointer"
                  >
                    Submit Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
