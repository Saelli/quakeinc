'use client';
import { useState, useEffect } from 'react';

export default function TermsOfServicePage() {
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString());
  }, []);

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container mx-auto max-w-4xl">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Terms of Service</h1>
        <p className="mt-4 text-muted-foreground">Last updated: {currentDate}</p>
        
        <div className="mt-8 space-y-6 text-muted-foreground">
          <h2 className="font-headline text-2xl font-bold mt-8 text-foreground">1. Terms</h2>
          <p>
            By accessing this website, accessible from Quake Technology, you are agreeing to be bound by these website Terms and Conditions of Use and agree that you are responsible for the agreement with any applicable local laws. If you disagree with any of these terms, you are prohibited from accessing this site. The materials contained in this Website are protected by copyright and trade mark law.
          </p>

          <h2 className="font-headline text-2xl font-bold mt-8 text-foreground">2. Use License</h2>
          <p>
            Permission is granted to temporarily download one copy of the materials on Quake Technology's Website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>modify or copy the materials;</li>
            <li>use the materials for any commercial purpose or for any public display;</li>
            <li>attempt to reverse engineer any software contained on Quake Technology's Website;</li>
            <li>remove any copyright or other proprietary notations from the materials; or</li>
            <li>transferring the materials to another person or "mirror" the materials on any other server.</li>
          </ul>

          <h2 className="font-headline text-2xl font-bold mt-8 text-foreground">3. Disclaimer</h2>
          <p>
            All the materials on Quake Technology’s Website are provided "as is". Quake Technology makes no warranties, may it be expressed or implied, therefore negates all other warranties. Furthermore, Quake Technology does not make any representations concerning the accuracy or reliability of the use of the materials on its Website or otherwise relating to such materials or any sites linked to this Website.
          </p>

          <h2 className="font-headline text-2xl font-bold mt-8 text-foreground">4. Governing Law</h2>
          <p>
            Any claim related to Quake Technology's Website shall be governed by the laws of us without regards to its conflict of law provisions.
          </p>

          <h2 className="font-headline text-2xl font-bold mt-8 text-foreground">Contact Us</h2>
          <p>If you have any questions about these Terms, please contact us:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>By email: jc@quaketechs.com</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
