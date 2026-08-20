import React, { useState } from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { siteConfig } from '../data/siteConfig';
import { apiService } from '../services/api';
import { ContactFormPayload } from '../types';
import { MapPin, Phone, Mail, Clock, MessageSquare, CheckCircle2, AlertCircle, ExternalLink, Calendar, Users, Sparkles, Compass, Navigation, ChevronDown } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormPayload>({
    name: '',
    email: '',
    phone: '',
    inquiryType: 'Table Reservation',
    subject: '',
    message: '',
  });

  const [date, setDate] = useState('');
  const [time, setTime] = useState('4:00 PM (Chai, Bajjis & Puffs)');
  const [guests, setGuests] = useState('2 Guests');

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    let finalMessage = formData.message;
    if (formData.inquiryType === 'Table Reservation') {
      finalMessage = `[Reservation Request] Date: ${date || 'Flexible'}, Preferred Slot: ${time}, Guests: ${guests}\n\nNotes: ${formData.message}`;
    }

    try {
      const response = await apiService.submitContactForm({
        ...formData,
        message: finalMessage
      });

      if (response.success) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          inquiryType: 'Table Reservation',
          subject: '',
          message: '',
        });
      } else {
        setStatus('error');
        setErrorMessage(response.message || 'Unable to transmit inquiry.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error. Please message us on WhatsApp for instant confirmation.');
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 relative bg-espresso-950/95 border-t border-white/5 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 left-10 w-[500px] h-[500px] bg-copper-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <SectionHeading
          eyebrow="Vanakkam & Hospitality"
          title="Come for the Kaapi & Puffs. Stay for the Moments."
          subtitle="Visit our cafe at Dhanalakshmi College of Engineering Campus, Tambaram, Chennai 601 301, or reserve an intimate table."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mt-12 items-start">
          {/* Left Column: Contact Details, Interactive Open Libre Map & WhatsApp */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* 1. Hospitality Info Card */}
            <div className="glass-card p-8 rounded-3xl space-y-6 border-white/10 shadow-2xl">
              <h3 className="font-serif text-2xl text-white font-medium">
                Hospitality Hours & Location
              </h3>

              <div className="space-y-4 text-sm text-cafe-300">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-copper-400 shrink-0 mt-1" />
                  <div>
                    <strong className="text-white block font-medium">DCE Campus Flagship</strong>
                    <span>{siteConfig.address.full}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-copper-400 shrink-0 mt-1" />
                  <div>
                    <strong className="text-white block font-medium">Daily Service Timings</strong>
                    <span>{siteConfig.hours.morningTiffin}</span>
                    <span className="block text-copper-300 font-medium">{siteConfig.hours.eveningTea}</span>
                    <span className="block text-cafe-400/80 text-xs mt-0.5">{siteConfig.hours.bakeryAndSnacks}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <Phone className="w-5 h-5 text-copper-400 shrink-0" />
                  <div>
                    <strong className="text-white block font-medium">Concierge Line</strong>
                    <a href={`tel:${siteConfig.phone}`} className="hover:text-white transition-colors">
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <Mail className="w-5 h-5 text-copper-400 shrink-0" />
                  <div>
                    <strong className="text-white block font-medium">Email Dispatch</strong>
                    <a href={`mailto:${siteConfig.email}`} className="hover:text-white transition-colors">
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* ======================================================== */}
            {/* 2. OPEN LIBRE MAP EMBED (PROPERLY ABOVE WHATSAPP) */}
            {/* ======================================================== */}
            <div className="glass-card rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
              {/* Map Header */}
              <div className="p-5 pb-3 bg-espresso-900/90 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-copper-500/20 border border-copper-400/30 flex items-center justify-center text-copper-300 shrink-0">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white font-serif">Open Libre Map</h4>
                    <p className="text-[11px] text-copper-400">Dhanalakshmi College of Engg, Tambaram (601 301)</p>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-950/60 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> Live GPS
                </span>
              </div>

              {/* Interactive Map Iframe */}
              <div className="relative w-full h-56 bg-espresso-950">
                <iframe
                  title="Open Libre Map - Dhanalakshmi College of Engineering, Tambaram, Chennai 601 301"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  scrolling="no"
                  marginHeight={0}
                  marginWidth={0}
                  src="https://www.openstreetmap.org/export/embed.html?bbox=80.038%2C12.898%2C80.068%2C12.915&amp;layer=mapnik&amp;marker=12.9056%2C80.0528"
                  className="w-full h-full filter contrast-[1.05] brightness-[0.95] grayscale-[0.1]"
                  loading="lazy"
                />

                {/* Glass Pin Overlay Tag */}
                <div className="absolute top-3 left-3 px-3 py-1.5 rounded-xl bg-espresso-950/90 backdrop-blur-md border border-white/15 text-[11px] text-white shadow-lg pointer-events-none flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-copper-400" />
                  <span className="font-medium">SUWAITHAM @ DCE Tambaram</span>
                </div>
              </div>

              {/* Map Footer Action Buttons */}
              <div className="p-4 bg-espresso-900/60 border-t border-white/10 flex flex-col sm:flex-row items-center gap-2.5">
                <a
                  href={siteConfig.openLibreMapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:flex-1 py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors border border-white/10"
                >
                  <Navigation className="w-3.5 h-3.5 text-copper-400" />
                  <span>Open Libre Map</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>

                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:flex-1 py-2.5 px-3 rounded-xl bg-copper-600 hover:bg-copper-500 text-espresso-950 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-md"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Google Directions</span>
                  <ExternalLink className="w-3 h-3 opacity-80" />
                </a>
              </div>
            </div>

            {/* ======================================================== */}
            {/* 3. INSTANT WHATSAPP CONCIERGE CARD */}
            {/* ======================================================== */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-950/50 to-teal-950/50 border border-emerald-500/30 backdrop-blur-md flex items-center justify-between gap-4 shadow-xl">
              <div>
                <h4 className="font-serif text-lg text-white font-medium">WhatsApp Concierge</h4>
                <p className="text-xs text-emerald-200/80 font-light mt-0.5">
                  Instant table bookings & bulk bakery box pre-orders at DCE Campus.
                </p>
              </div>
              <a
                href={`https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(siteConfig.whatsapp.defaultMessage)}`}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-espresso-950 shrink-0 hover:scale-105 transition-transform shadow-lg shadow-emerald-500/30 cursor-pointer"
                aria-label="WhatsApp Concierge"
              >
                <MessageSquare className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right Column: Inquiry / Table Request Form */}
          <div className="lg:col-span-7">
            <div className="glass-card p-8 sm:p-10 rounded-3xl border-white/10 shadow-2xl">
              <h3 className="font-serif text-2xl text-white font-medium mb-2">
                Make a Reservation or Snack Inquiry
              </h3>
              <p className="text-sm text-cafe-300/80 font-light mb-8">
                Please complete the form below. For college events, faculty meetings, bulk bakery snack boxes, and live counters, our team will get in touch within 2 hours.
              </p>

              {status === 'success' ? (
                <div className="p-8 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-center space-y-4 animate-fadeIn">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-xl text-white font-medium">Vanakkam! Request Received</h4>
                  <p className="text-sm text-emerald-200/90 font-light max-w-md mx-auto">
                    Thank you! Our host at SUWAITHAM (DCE Campus) has received your request. A confirmation SMS & calendar invite will be dispatched shortly.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setStatus('idle')}
                    className="mt-4"
                  >
                    Send Another Request
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {status === 'error' && (
                    <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/30 text-red-200 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Inquiry Type Tabs */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-copper-400 mb-2">
                      Inquiry Category
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {(['Table Reservation', 'General', 'Bakery & Snack Bulk Order', 'Catering & Live Counters'] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, inquiryType: type }))}
                          className={`p-2.5 rounded-xl text-xs font-medium transition-all text-center border cursor-pointer ${
                            formData.inquiryType === type
                              ? 'bg-copper-500 text-espresso-950 font-bold border-copper-400 shadow-md'
                              : 'bg-white/5 text-cafe-300 border-white/5 hover:bg-white/10'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Reservation Specific Fields (Date, Time Slot, Guests) */}
                  {formData.inquiryType === 'Table Reservation' && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-espresso-950/80 border border-white/10 shadow-inner">
                      {/* Date Field */}
                      <div>
                        <label className="block text-[11px] font-semibold text-copper-300 uppercase mb-1.5 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-copper-400" /> Date
                        </label>
                        <input
                          type="date"
                          value={date}
                          style={{ colorScheme: 'dark' }}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-espresso-900 border border-white/20 text-white font-medium text-xs focus:outline-none focus:border-copper-400 shadow-inner cursor-pointer"
                        />
                      </div>

                      {/* Time Slot Dropdown */}
                      <div>
                        <label className="block text-[11px] font-semibold text-copper-300 uppercase mb-1.5 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-copper-400" /> Time Slot
                        </label>
                        <div className="relative">
                          <select
                            value={time}
                            style={{ colorScheme: 'dark' }}
                            onChange={(e) => setTime(e.target.value)}
                            className="w-full pl-3.5 pr-8 py-2.5 rounded-xl bg-espresso-900 border border-white/20 text-white font-medium text-xs focus:outline-none focus:border-copper-400 shadow-inner cursor-pointer appearance-none"
                          >
                            <option value="7:00 AM (Early Tiffin)" className="bg-[#14100E] text-white">7:00 AM (Early Tiffin)</option>
                            <option value="9:00 AM (Morning Tiffin)" className="bg-[#14100E] text-white">9:00 AM (Morning Tiffin)</option>
                            <option value="12:30 PM (Lunch)" className="bg-[#14100E] text-white">12:30 PM (Lunch)</option>
                            <option value="4:00 PM (Chai, Bajjis & Puffs)" className="bg-[#14100E] text-white">4:00 PM (Chai, Bajjis & Puffs)</option>
                            <option value="6:00 PM (Evening Kaapi)" className="bg-[#14100E] text-white">6:00 PM (Evening Kaapi)</option>
                            <option value="8:00 PM (Dinner Tiffin)" className="bg-[#14100E] text-white">8:00 PM (Dinner Tiffin)</option>
                          </select>
                          <ChevronDown className="w-3.5 h-3.5 text-copper-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                      </div>

                      {/* Guests Dropdown */}
                      <div>
                        <label className="block text-[11px] font-semibold text-copper-300 uppercase mb-1.5 flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-copper-400" /> Guests
                        </label>
                        <div className="relative">
                          <select
                            value={guests}
                            style={{ colorScheme: 'dark' }}
                            onChange={(e) => setGuests(e.target.value)}
                            className="w-full pl-3.5 pr-8 py-2.5 rounded-xl bg-espresso-900 border border-white/20 text-white font-medium text-xs focus:outline-none focus:border-copper-400 shadow-inner cursor-pointer appearance-none"
                          >
                            <option value="1 Guest" className="bg-[#14100E] text-white">1 Guest</option>
                            <option value="2 Guests" className="bg-[#14100E] text-white">2 Guests</option>
                            <option value="3-4 Guests" className="bg-[#14100E] text-white">3-4 Guests</option>
                            <option value="5-8 Guests (Faculty / Group)" className="bg-[#14100E] text-white">5-8 Guests (Faculty / Group)</option>
                            <option value="8+ Guests (College Event)" className="bg-[#14100E] text-white">8+ Guests (College Event)</option>
                          </select>
                          <ChevronDown className="w-3.5 h-3.5 text-copper-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Name & Email Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-cafe-400 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        style={{ colorScheme: 'dark' }}
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Sivasankaran Iyer"
                        className="w-full px-4 py-3 rounded-xl bg-espresso-900/90 border border-white/20 text-white placeholder-cafe-400/60 text-xs focus:outline-none focus:border-copper-400 transition-colors shadow-inner"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-cafe-400 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        style={{ colorScheme: 'dark' }}
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. siva@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-espresso-900/90 border border-white/20 text-white placeholder-cafe-400/60 text-xs focus:outline-none focus:border-copper-400 transition-colors shadow-inner"
                      />
                    </div>
                  </div>

                  {/* Phone & Subject */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-cafe-400 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        style={{ colorScheme: 'dark' }}
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98400 00000"
                        className="w-full px-4 py-3 rounded-xl bg-espresso-900/90 border border-white/20 text-white placeholder-cafe-400/60 text-xs focus:outline-none focus:border-copper-400 transition-colors shadow-inner"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-cafe-400 mb-1.5">
                        Occasion / Order Details
                      </label>
                      <input
                        type="text"
                        name="subject"
                        style={{ colorScheme: 'dark' }}
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="e.g. DCE Faculty Snack Boxes / Family Tiffin"
                        className="w-full px-4 py-3 rounded-xl bg-espresso-900/90 border border-white/20 text-white placeholder-cafe-400/60 text-xs focus:outline-none focus:border-copper-400 transition-colors shadow-inner"
                      />
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-cafe-400 mb-1.5">
                      Special Requests / Dietary Notes
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      style={{ colorScheme: 'dark' }}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please let us know about any quiet booth preferences, traditional banana leaf serving requests, or eggless / pure veg needs..."
                      className="w-full px-4 py-3 rounded-xl bg-espresso-900/90 border border-white/20 text-white placeholder-cafe-400/60 text-xs focus:outline-none focus:border-copper-400 transition-colors resize-none shadow-inner"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    variant="gold"
                    size="lg"
                    isLoading={status === 'loading'}
                    rightIcon={<Sparkles className="w-4 h-4" />}
                    className="w-full text-sm font-semibold"
                  >
                    Transmit Inquiry / Vanakkam
                  </Button>

                  <p className="text-center text-[11px] text-cafe-400/70 font-light">
                    No advance payment required for table reservations.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
