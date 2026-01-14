'use client'

import React from "react";

const ContactForm = () => {
  const handleSubmit = (event) => {
    event.preventDefault();
    // handle form submission logic here
  };

  return (
    <form className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8" onSubmit={handleSubmit}>
      {/* Full Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-600 mb-1">
          Full Name
        </label>
        <input
          type="text"
          id="name"
          required
          className="w-full h-12 px-4 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-600 mb-1">
          Email
        </label>
        <input
          type="email"
          id="email"
          required
          className="w-full h-12 px-4 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Phone Number */}
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-600 mb-1">
          Phone Number
        </label>
        <input
          type="tel"
          id="phone"
          required
          className="w-full h-12 px-4 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Company */}
      <div>
        <label htmlFor="company" className="block text-sm font-medium text-gray-600 mb-1">
          Company / Organization
        </label>
        <input
          type="text"
          id="company"
          className="w-full h-12 px-4 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Subject */}
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-gray-600 mb-1">
          Subject
        </label>
        <input
          type="text"
          id="subject"
          required
          className="w-full h-12 px-4 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Select Service */}
      <div>
        <label htmlFor="service" className="block text-sm font-medium text-gray-600 mb-1">
          Inquiry Type
        </label>
        <select
          id="service"
          required
          className="w-full h-12 px-4 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        >
          <option value="">Select Service</option>
          <option value="support">Customer Support</option>
          <option value="booking">Booking Inquiry</option>
          <option value="partnership">Partnership</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Message */}
      <div className="md:col-span-2">
        <label htmlFor="message" className="block text-sm font-medium text-gray-600 mb-1">
          Your Message
        </label>
        <textarea
          id="message"
          rows="5"
          required
          className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        ></textarea>
      </div>

      {/* File Upload */}
      <div className="md:col-span-2">
        <label htmlFor="file" className="block text-sm font-medium text-gray-600 mb-1">
          Upload File (Optional)
        </label>
        <input
          type="file"
          id="file"
          className="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 
                     file:rounded-md file:border-0 file:text-sm 
                     file:font-semibold file:bg-blue-50 file:text-blue-700 
                     hover:file:bg-blue-100"
        />
      </div>

      {/* Submit */}
      <div className="md:col-span-2">
        <button
          type="submit"
          className="w-full md:w-auto px-6 py-3 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
