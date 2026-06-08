import React, { useState, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaPaperPlane, FaCheckCircle } from 'react-icons/fa';
import emailjs from "@emailjs/browser";

const ContactSection = forwardRef((props, ref) => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const contactInfo = [
    {
      icon: <FaEnvelope className="text-cyan-400 w-5 h-5" />,
      label: 'Email',
      value: 'as97529066@gmail.com',
      href: 'mailto:as97529066@gmail.com'
    },
    {
      icon: <FaLinkedin className="text-cyan-400 w-5 h-5" />,
      label: 'LinkedIn',
      value: 'linkedin.com/in/ajay-sharma-15b5a7298',
      href: 'https://linkedin.com/in/ajay-sharma-15b5a7298'
    },
    {
      icon: <FaGithub className="text-cyan-400 w-5 h-5" />,
      label: 'GitHub',
      value: 'github.com/ajaySharma2208',
      href: 'https://github.com/ajaySharma2208'
    },
    {
      icon: <FaPhoneAlt className="text-cyan-400 w-5 h-5" />,
      label: 'Phone',
      value: '+91 97529 066XX (Available for recruiting)',
      href: 'tel:+919752906600'
    },
    {
      icon: <FaMapMarkerAlt className="text-cyan-400 w-5 h-5" />,
      label: 'Location',
      value: 'Bhopal, Madhya Pradesh, India',
      href: '#'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  setIsSubmitting(true);

  try {
    await emailjs.send(
      "service_c9dgljb",
      "template_ilzcrst",
      {
        from_name: formState.name,
        from_email: formState.email,
        subject: formState.subject,
        message: formState.message,
      },
      "HPs_sqElQIXPDw_kY"
    );

    setSubmitSuccess(true);

    setFormState({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setTimeout(() => setSubmitSuccess(false), 5000);

  } catch (error) {
    console.error("Email Error:", error);
    alert("Failed to send message");
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <section ref={ref} id="contact" className="py-20 bg-bg-dark border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400">Touch</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-sky-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Direct Links & Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-slate-200">
                Let's connect and build something meaningful together.
              </h3>
              <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
                I am actively seeking software engineering internships and junior development roles. Whether you have a project idea, a position open on your team, or just want to chat about web technologies, don't hesitate to reach out!
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((info, index) => {
                const isLink = info.href && info.href !== '#';
                const cardContent = (
                  <>
                    <div className="w-10 h-10 rounded-lg bg-slate-900 flex items-center justify-center group-hover:bg-cyan-400/10 group-hover:border group-hover:border-cyan-400/20 transition-all duration-300">
                      {info.icon}
                    </div>
                    <div>
                      <div className="text-xs font-mono font-semibold text-slate-500 uppercase tracking-widest">
                        {info.label}
                      </div>
                      <div className="text-slate-300 font-medium text-sm sm:text-base group-hover:text-cyan-400 transition-colors">
                        {info.value}
                      </div>
                    </div>
                  </>
                );

                if (isLink) {
                  return (
                    <a
                      key={index}
                      href={info.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 rounded-xl bg-card-dark border border-white/5 hover:border-cyan-400/25 transition-all duration-200 group"
                    >
                      {cardContent}
                    </a>
                  );
                }

                return (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 rounded-xl bg-card-dark border border-white/5"
                  >
                    {cardContent}
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Interactive Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="p-8 rounded-2xl bg-card-dark border border-white/5 shadow-2xl relative overflow-hidden">
              <AnimatePresence mode="wait">
                {submitSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center text-center py-12 space-y-4"
                  >
                    <FaCheckCircle className="text-cyan-400 w-16 h-16" />
                    <h4 className="text-2xl font-bold text-slate-200">Message Sent Successfully!</h4>
                    <p className="text-slate-400 max-w-sm">
                      Thank you for reaching out, Ajay will get back to you shortly.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">
                          Your Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formState.name}
                          onChange={handleInputChange}
                          placeholder="John Doe"
                          className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all font-sans text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">
                          Your Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formState.email}
                          onChange={handleInputChange}
                          placeholder="johndoe@example.com"
                          className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all font-sans text-sm"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        required
                        value={formState.subject}
                        onChange={handleInputChange}
                        placeholder="Job Opportunity / Project Proposal"
                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all font-sans text-sm"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows="5"
                        value={formState.message}
                        onChange={handleInputChange}
                        placeholder="Tell me about your project or opening..."
                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all font-sans text-sm resize-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 disabled:opacity-50 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 hover:shadow-glow focus:outline-none cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Sending...
                        </>
                      ) : (
                        <>
                          <FaPaperPlane className="text-sm" />
                          Send Message
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
});

ContactSection.displayName = 'ContactSection';

export default ContactSection;
