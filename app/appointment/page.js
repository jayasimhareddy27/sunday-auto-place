import React from 'react';
import { shopConfig } from '../shopConfig';
import { handleMessageSubmit } from '../actions/saveMessage';

// Notice the "async" keyword added here
export default async function AppointmentPage({ searchParams }) {
  // Unwrapping the searchParams Promise using await
  const params = await searchParams;
  const error = params?.error;
  const success = params?.success;

  return (
    <div className="space-y-8 max-w-xl">
      
      <div>
        <h1 className="text-2xl font-black uppercase tracking-tight text-gray-950">Send Message & Book</h1>
        <p className="text-xs text-gray-500 font-bold mt-1 uppercase tracking-wider">
          Available Timelines: {shopConfig.hours}
        </p>
      </div>

      {/* Inline Status Messages */}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-bold rounded">
          ❌ VALIDATION ERROR: {error}
        </div>
      )}
      {success && (
        <div className="p-3 bg-green-50 border border-green-200 text-green-700 text-xs font-bold rounded">
          ✅ SUCCESS: Your message has been securely stored in our system database!
        </div>
      )}

      <form action={handleMessageSubmit} className="space-y-4 font-sans">
        <div>
          <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Owner Name</label>
          <input type="text" name="name" className="block w-full rounded border-2 border-gray-950 text-sm p-2.5 focus:outline-none focus:bg-gray-50 bg-white" placeholder="Full name" required />
        </div>
        
        <div>
          <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Callback Phone Number</label>
          <input 
            type="tel" 
            name="phone" 
            pattern="[0-9]{10}"
            title="Please enter a valid 10-digit phone number without spaces or dashes (e.g., 4059569992)"
            className="block w-full rounded border-2 border-gray-950 text-sm p-2.5 focus:outline-none focus:bg-gray-50 bg-white" 
            placeholder="10-digit phone number (e.g., 4059569992)" 
            required 
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Email Address</label>
          <input 
            type="email" 
            name="email" 
            className="block w-full rounded border-2 border-gray-950 text-sm p-2.5 focus:outline-none focus:bg-gray-50 bg-white" 
            placeholder="name@example.com" 
            required 
          />
        </div>
        
        <div>
          <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Service Classification</label>
          <select name="reason" className="block w-full rounded border-2 border-gray-950 bg-white text-sm p-2.5 focus:outline-none">
            <option>Schedule Routine Sunday Maintenance</option>
            <option>Engine / Transmission Diagnostic Bay</option>
            <option>Brakes / Chassis Fault Inspection</option>
            <option>General Pricing Inquiry Quote</option>
          </select>
        </div>
        
        <div>
          <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Message & Vehicle Symptoms</label>
          <textarea name="message" rows="4" className="block w-full rounded border-2 border-gray-950 text-sm p-2.5 focus:outline-none focus:bg-gray-50 bg-white font-medium" placeholder="Describe the vehicle issues or add a preferred time window..." required></textarea>
        </div>
        
        <button type="submit" className="border-2 border-gray-950 bg-gray-950 text-white font-mono font-bold text-xs tracking-widest uppercase px-6 py-3 hover:bg-white hover:text-gray-950 transition-all duration-150">
          Transmit Secure Message
        </button>
      </form>

    </div>
  );
}