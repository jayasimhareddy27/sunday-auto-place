'use server';

import { redirect } from 'next/navigation';
import clientPromise from '../lib/mongodb';

// Strict formats
const PHONE_REGEX = /^[0-9]{10}$/; 
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export async function handleMessageSubmit(formData) {
  const name = formData.get('name')?.toString().trim();
  const phone = formData.get('phone')?.toString().replace(/\D/g, ''); // Strip dashes/spaces if any slipped past browser
  const email = formData.get('email')?.toString().trim();
  const reason = formData.get('reason');
  const message = formData.get('message')?.toString().trim();

  // 1. Missing Field Check
  if (!name || !phone || !email || !message) {
    redirect('/appointment?error=All+fields+must+be+filled+out.');
  }

  // 2. Strict Phone Verification
  if (!PHONE_REGEX.test(phone)) {
    redirect('/appointment?error=Invalid+phone+format.+Must+be exactly+10+digits.');
  }

  // 3. Strict Email Verification
  if (!EMAIL_REGEX.test(email)) {
    redirect('/appointment?error=Invalid+email+address+format.');
  }

  try {
    const client = await clientPromise;
    const db = client.db('genz_auto');
    
    const newTicket = {
      ownerName: name,
      callbackPhone: phone,
      callbackEmail: email,
      serviceClassification: reason,
      symptomsDetails: message,
      submittedAt: new Date(),
      status: 'pending'
    };

    await db.collection('tickets').insertOne(newTicket);
  } catch (error) {
    console.error('Database insertion breakdown:', error);
    redirect('/appointment?error=Database+failed+to+save+transmission.');
  }

  // Successful submission loop refresh
  redirect('/appointment?success=true');
}