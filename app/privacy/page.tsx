import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen bg-brand-dark text-gray-300">
            <div className="container-custom py-20">
                <Link href="/" className="inline-flex items-center gap-2 text-brand-accent hover:text-white transition-colors mb-10">
                    <ArrowLeft className="w-5 h-5" /> Back to Home
                </Link>

                <div className="bg-white text-gray-800 p-8 md:p-12 rounded-2xl shadow-xl max-w-4xl mx-auto">
                    <h1 className="font-heading text-4xl md:text-5xl font-bold text-brand-blue mb-8">Privacy Policy</h1>
                    <p className="mb-6 text-sm text-gray-500">Last Updated: {new Date().toLocaleDateString()}</p>

                    <div className="space-y-6 leading-relaxed">
                        <section>
                            <h2 className="text-2xl font-bold text-brand-blue mb-4">1. Introduction</h2>
                            <p>
                                Impact Media School ("we," "our," or "us") respects your privacy and is committed to protecting your personal data.
                                This privacy policy will inform you as to how we look after your personal data when you visit our website
                                and tell you about your privacy rights.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-brand-blue mb-4">2. Data We Collect</h2>
                            <p>We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows:</p>
                            <ul className="list-disc pl-6 mt-2 space-y-2">
                                <li><strong>Identity Data:</strong> includes first name, last name, username or similar identifier.</li>
                                <li><strong>Contact Data:</strong> includes email address and telephone numbers.</li>
                                <li><strong>Technical Data:</strong> includes internet protocol (IP) address, browser type and version, time zone setting and location.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-brand-blue mb-4">3. How We Use Your Data</h2>
                            <p>We will only use your personal data for the purpose for which we collected it, which includes:</p>
                            <ul className="list-disc pl-6 mt-2 space-y-2">
                                <li>To register you for our training events and workshops.</li>
                                <li>To manage our relationship with you including notifying you about changes to our terms or privacy policy.</li>
                                <li>To improve our website, services, marketing and customer relationships.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-brand-blue mb-4">4. Data Security</h2>
                            <p>
                                We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-brand-blue mb-4">5. Contact Us</h2>
                            <p>
                                If you have any questions about this privacy policy or our privacy practices, please contact us at:
                                <a href="mailto:admin@impactmediaschool.org" className="text-brand-blue font-bold hover:underline ml-1">admin@impactmediaschool.org</a>.
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}
