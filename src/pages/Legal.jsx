import React from 'react';

const LegalLayout = ({ title, children }) => (
    <div className="pt-32 pb-24 px-6 min-h-screen">
        <div className="max-w-4xl mx-auto glass p-8 md:p-16 rounded-[40px]">
            <h1 className="text-4xl font-bold mb-12 text-gradient">{title}</h1>
            <div className="prose prose-invert prose-slate max-w-none space-y-8 text-slate-300">
                {children}
            </div>
        </div>
    </div>
);

export const PrivacyPolicy = () => (
    <LegalLayout title="Privacy Policy">
        <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Collection of Information</h2>
            <p>We collect information you provide directly to us, such as when you create an account, subscribe to our newsletter, or contact us for support.</p>
        </section>
        <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. Use of Information</h2>
            <p>We use the information we collect to provide, maintain, and improve our services, as well as to communicate with you about updates and offers.</p>
        </section>
    </LegalLayout>
);

export const Terms = () => (
    <LegalLayout title="Terms & Conditions">
        <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
            <p>By accessing or using our website, you agree to be bound by these Terms and Conditions and all applicable laws and regulations.</p>
        </section>
        <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. Use License</h2>
            <p>Permission is granted to temporarily download one copy of the materials on SuManix Technologies' website for personal, non-commercial transitory viewing only.</p>
        </section>
    </LegalLayout>
);

export const Refund = () => (
    <LegalLayout title="Refund Policy">
        <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. General Policy</h2>
            <p>We strive for 100% customer satisfaction. If you are not satisfied with our services, please contact us to discuss potential refunds or credits.</p>
        </section>
        <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. Eligibility</h2>
            <p>Refund eligibility is determined on a case-by-case basis, generally limited to the first 30 days of service for subscription-based products.</p>
        </section>
    </LegalLayout>
);
