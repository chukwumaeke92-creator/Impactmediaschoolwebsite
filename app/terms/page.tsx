import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function TermsOfService() {
    return (
        <div className="min-h-screen bg-brand-dark text-gray-300">
            <div className="container-custom py-20">
                <Link href="/" className="inline-flex items-center gap-2 text-brand-accent hover:text-white transition-colors mb-10">
                    <ArrowLeft className="w-5 h-5" /> Back to Home
                </Link>

                <div className="bg-white text-gray-800 p-8 md:p-12 rounded-2xl shadow-xl max-w-4xl mx-auto">
                    <h1 className="font-heading text-4xl md:text-5xl font-bold text-brand-blue mb-8">Terms of Service</h1>
                    <p className="mb-6 text-sm text-gray-500">Last Updated: {new Date().toLocaleDateString()}</p>

                    <div className="space-y-6 leading-relaxed">
                        <section>
                            <h2 className="text-2xl font-bold text-brand-blue mb-4">1. Acceptance of Terms</h2>
                            <p>
                                By accessing and using the Impact Media School website, you accept and agree to be bound by the terms and provision of this agreement.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-brand-blue mb-4">2. Description of Service</h2>
                            <p>
                                Impact Media School provides media training, resources, and event registration services. We reserve the right to modify, suspend or discontinue the service with or without notice at any time and without any liability to you.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-brand-blue mb-4">3. Event Registration & Refunds</h2>
                            <p>
                                Registration for our events is subject to availability. While many of our trainings are free, some may require a fee.
                                Refund policies for paid events will be clearly stated at the point of registration.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-brand-blue mb-4">4. Intellectual Property</h2>
                            <p>
                                All content included on this site, such as text, graphics, logos, images, as well as the compilation thereof, and any software used on the site, is the property of Impact Media School or its suppliers and protected by copyright and other laws.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-brand-blue mb-4">5. User Conduct</h2>
                            <p>
                                You agree not to use the website for any unlawful purpose or any purpose prohibited under this clause. You agree not to use the website in any way that could damage the website, the services, or the general business of Impact Media School.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-brand-blue mb-4">6. Contact Information</h2>
                            <p>
                                If you have any questions about these Terms, please contact us at
                                <a href="mailto:admin@impactmediaschool.org" className="text-brand-blue font-bold hover:underline ml-1">admin@impactmediaschool.org</a>.
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}
