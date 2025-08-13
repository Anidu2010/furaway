"use client";

import React, { useState } from "react";
import { MessageCircle, Mail, Send, Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const contacts = [
    {
      id: "whatsapp",
      title: "WhatsApp",
      subtitle: "Chat with us instantly",
      value: "+94 71 100 9439",
      icon: MessageCircle,
      link: "https://wa.me/94711009439",
      color: "from-cyan-400 to-blue-500",
    },
    {
      id: "email",
      title: "Email",
      subtitle: "Drop us a message",
      value: "amedhagedara@gmail.com",
      icon: Mail,
      link: "mailto:amedhagedara@gmail.com",
      color: "from-blue-400 to-cyan-500",
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 300, damping: 24 },
    },
  };

  // Floating elements
  const floatingElements = [
    {
      delay: 0,
      duration: 6,
      className:
        "absolute top-10 left-10 w-24 h-24 bg-cyan-500 rounded-full opacity-30 blur-3xl",
    },
    {
      delay: 0.5,
      duration: 7,
      className:
        "absolute bottom-10 right-10 w-32 h-32 bg-blue-600 rounded-full opacity-30 blur-3xl",
    },
    {
      delay: 1,
      duration: 8,
      className:
        "absolute top-40 right-20 w-16 h-16 bg-cyan-400 rounded-full opacity-20 blur-3xl",
    },
    {
      delay: 1.5,
      duration: 9,
      className:
        "absolute bottom-40 left-20 w-20 h-20 bg-blue-700 rounded-full opacity-20 blur-3xl",
    },
  ];

  return (
    <section className="mt-5 relative bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900 text-white py-20 px-6 overflow-hidden min-h-screen flex items-center justify-center">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 to-black">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Floating neon elements */}
      {floatingElements.map((element, index) => (
        <motion.div
          key={index}
          animate={{
            y: [0, -15, 0],
          }}
          transition={{
            duration: element.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: element.delay,
          }}
          className={element.className}
        />
      ))}

      <div className="w-full max-w-5xl mx-auto z-10">
        {/* Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center mb-16"
        >
          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent"
          >
            Get In Touch
          </motion.h1>
          <motion.div
            variants={itemVariants}
            className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-8 rounded-full shadow-lg shadow-blue-500/50"
          />
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed"
          >
            Ready to start a conversation? Choose your preferred way to connect
            with us.
          </motion.p>
        </motion.div>

        {/* Contact Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 mb-16"
        >
          {contacts.map((contact) => {
            const IconComponent = contact.icon;
            return (
              <motion.a
                key={contact.id}
                href={contact.link}
                target={contact.link.startsWith("http") ? "_blank" : "_self"}
                rel="noopener noreferrer"
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative group cursor-pointer transition-all duration-500"
                onMouseEnter={() => setHoveredCard(contact.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Neon Border */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-500" />

                {/* Card Content */}
                <div className="relative bg-gray-900/80 backdrop-blur-lg border border-cyan-900/20 rounded-2xl p-8 h-full shadow-2xl">
                  {/* Icon */}
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-xl mb-6 bg-gradient-to-r ${contact.color} shadow-lg group-hover:shadow-2xl group-hover:shadow-cyan-500/25 transition-all duration-300`}
                  >
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                    {contact.title}
                  </h3>
                  <p className="text-gray-400 mb-4 text-sm">
                    {contact.subtitle}
                  </p>
                  <p className="text-lg font-mono text-cyan-300 mb-6 break-all">
                    {contact.value}
                  </p>

                  {/* Action Button */}
                  <div className="flex items-center text-cyan-400 group-hover:text-white transition-colors duration-300">
                    <span className="mr-2 font-medium">Connect Now</span>
                    <Send className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
                  </div>

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400/0 via-blue-500/0 to-cyan-500/0 group-hover:from-cyan-400/5 group-hover:via-blue-500/5 group-hover:to-cyan-500/5 transition-all duration-500" />
                </div>
              </motion.a>
            );
          })}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="p-8 bg-gray-900/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-cyan-900/20">
            <Phone className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">24/7 Support</h3>
            <p className="text-gray-300 leading-relaxed">
              We're always here to help. Whether you have questions, need
              support, or want to discuss your next project, don't hesitate to
              reach out through any of the channels above.
            </p>
          </div>
        </motion.div>

        {/* Bottom Decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex justify-center mt-16"
        >
          <div className="flex space-x-2">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-3 h-3 bg-cyan-400 rounded-full"
            />
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.1,
              }}
              className="w-3 h-3 bg-blue-500 rounded-full"
            />
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.2,
              }}
              className="w-3 h-3 bg-cyan-500 rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
