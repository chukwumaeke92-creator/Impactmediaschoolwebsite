import React from "react";
import Link from "next/link";
import { MapPin, Calendar, Clock } from "lucide-react";

export default function UpcomingEvents() {
    return (
        <section id="events" className="py-24 bg-brand-blue text-white relative overflow-hidden">
            {/* Abstract Background Elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 pointer-events-none" />

            <div className="container-custom relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12 text-center lg:text-left">
                    <div className="lg:w-1/2 flex flex-col items-center lg:items-start">
                        <h2 className="text-brand-accent font-bold tracking-widest uppercase mb-2">Next Stop</h2>
                        <h3 className="font-heading text-5xl md:text-7xl font-bold mb-6">WARRI <br />NIGERIA NEXT!</h3>
                        <p className="text-xl text-gray-300 mb-8 max-w-lg">
                            Be part of our next stop in this regional training tour!
                            2 days of intensive hands-on media training.
                        </p>

                        <div className="space-y-4 mb-8 inline-block lg:block text-left">
                            <div className="flex items-center gap-4">
                                <Calendar className="w-6 h-6 text-brand-accent shrink-0" />
                                <span className="text-xl">10 - 11 February 2026</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <MapPin className="w-6 h-6 text-brand-accent shrink-0" />
                                <span className="text-xl">Warri, Delta State</span>
                            </div>
                        </div>

                        <Link
                            href="https://forms.gle/RKknQy4s7g849Dp59"
                            target="_blank"
                            className="inline-block px-8 py-4 bg-brand-accent text-brand-blue font-bold uppercase tracking-wider hover:bg-white transition-colors"
                        >
                            Register Now
                        </Link>
                    </div>

                    <div className="lg:w-1/2 relative">
                        <div className="aspect-video bg-black/30 rounded-lg border border-white/10 flex items-center justify-center p-8 backdrop-blur-sm">
                            <div className="text-center">
                                <h4 className="font-heading text-2xl mb-4">Training Breakdown</h4>
                                <ul className="text-left space-y-2 text-gray-300">
                                    <li>• Camera Operation & Videography with Editing</li>
                                    <li>• Live Streaming & Broadcast Production</li>
                                    <li>• Social Media Management & Digital Evangelism</li>
                                    <li>• Photography + Photo Editing</li>
                                    <li>• AI Tools for Church Media</li>
                                </ul>
                            </div>
                        </div>
                        {/* Decorative box */}
                        <div className="absolute -bottom-6 -left-6 z-[-1] w-full h-full border-2 border-white/10 rounded-lg" />
                    </div>
                </div>
            </div>
        </section>
    );
}
