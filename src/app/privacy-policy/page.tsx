'use client';
import { useState, useEffect } from 'react';

export default function PrivacyPolicyPage() {
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString());
  }, []);

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container mx-auto max-w-4xl">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Privacy Policy</h1>
        <p className="mt-4 text-muted-foreground">Last updated: {currentDate}</p>
        
        <div className="mt-8 space-y-6 text-muted-foreground">
          <p>
            Quake Technology ("us", "we", or "our") operates the Quake Technology website (the "Service"). This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.
          </p>

          <h2 className="font-headline text-2xl font-bold mt-8 text-foreground">Information Collection and Use</h2>
          <p>
            We collect several different types of information for various purposes to provide and improve our Service to you.
          </p>
          
          <h3 className="font-headline text-xl font-bold mt-4 text-foreground">Types of Data Collected</h3>
          
          <p className="font-semibold text-foreground">Personal Data</p>
          <p>
            While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you ("Personal Data"). Personally identifiable information may include, but is not limited to:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Email address</li>
            <li>First name and last name</li>
            <li>Phone number</li>
            <li>Cookies and Usage Data</li>
          </ul>

          <h2 className="font-headline text-2xl font-bold mt-8 text-foreground">Use of Data</h2>
          <p>Quake Technology uses the collected data for various purposes:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>To provide and maintain the Service</li>
            <li>To notify you about changes to our Service</li>
            <li>To allow you to participate in interactive features of our Service when you choose to do so</li>
            <li>To provide customer care and support</li>
            <li>To monitor the usage of the Service</li>
            <li>To detect, prevent and address technical issues</li>
          </ul>

          <h2 className="font-headline text-2xl font-bold mt-8 text-foreground">Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>By email: jc@quaketechs.com</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
