import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Youtube, Facebook, Instagram, Heart, HandHelping } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-black text-white py-16 border-t border-white/10">
            <div className="container-custom">
                {/* Partner with Us Section */}
                <div className="bg-gradient-to-br from-brand-blue/30 to-brand-dark border border-brand-blue/30 rounded-3xl p-8 md:p-12 text-center mb-20 relative overflow-hidden group">
                    {/* Glossy effect */}
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                    <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6 uppercase text-white tracking-wide">
                        Partner With Us
                    </h2>
                    <p className="font-body text-lg md:text-xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
                        Support our mission to train more media ministers across Africa and beyond.
                    </p>

                    <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
                        <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:bg-brand-blue/20 hover:border-brand-accent/50 transition-all duration-300 cursor-pointer group/card">
                            <Heart className="w-8 h-8 text-brand-accent mx-auto mb-4 group-hover/card:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold text-white mb-2">Donate</h3>
                            <p className="text-sm text-gray-400">Fuel the mission financially.</p>
                        </div>

                        <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:bg-brand-blue/20 hover:border-brand-accent/50 transition-all duration-300 cursor-pointer group/card">
                            <HandHelping className="w-8 h-8 text-brand-accent mx-auto mb-4 group-hover/card:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold text-white mb-2">Volunteer</h3>
                            <p className="text-sm text-gray-400">Serve with your skills.</p>
                        </div>

                        <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:bg-brand-blue/20 hover:border-brand-accent/50 transition-all duration-300 cursor-pointer group/card">
                            <MapPin className="w-8 h-8 text-brand-accent mx-auto mb-4 group-hover/card:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold text-white mb-2">Host Us</h3>
                            <p className="text-sm text-gray-400">Bring training to your city.</p>
                        </div>
                    </div>

                    <Link
                        href="https://wa.me/2348071980955"
                        target="_blank"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-[#25D366] text-white font-bold uppercase tracking-wider hover:bg-[#128C7E] transition-colors rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transform duration-300"
                    >
                        <Phone className="w-5 h-5 fill-current" />
                        Chat on WhatsApp
                    </Link>
                </div>

                <div className="grid md:grid-cols-3 gap-12 mb-12 border-t border-white/10 pt-16 text-center md:text-left">

                    {/* Brand */}
                    <div className="flex flex-col items-center md:items-start">
                        <div className="mb-6 bg-white p-2 rounded-lg inline-block">
                            <Image
                                src="/assets/images/logo.png"
                                alt="Impact Media School"
                                width={200}
                                height={80}
                                className="h-12 w-auto object-contain"
                            />
                        </div>
                        <p className="text-gray-400 mb-6">
                            Shaping Media Excellence Through Training and Purpose.
                        </p>
                        <div className="flex gap-4 justify-center md:justify-start">
                            <Link href="https://www.youtube.com/@impactmediaschool" target="_blank" className="w-10 h-10 bg-white/10 rounded-full hover:bg-red-600 transition-colors flex items-center justify-center text-white">
                                <Youtube className="w-5 h-5" />
                            </Link>
                            <Link href="https://web.facebook.com/impactmediaschool" target="_blank" className="w-10 h-10 bg-white/10 rounded-full hover:bg-blue-600 transition-colors flex items-center justify-center text-white">
                                <Facebook className="w-5 h-5" />
                            </Link>
                            <Link href="https://instagram.com/impactmediaschool" target="_blank" className="w-10 h-10 bg-white/10 rounded-full hover:bg-pink-600 transition-colors flex items-center justify-center text-white">
                                <Instagram className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-heading text-xl font-bold mb-6 uppercase">Quick Links</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li><Link href="#" className="hover:text-brand-accent transition-colors">Home</Link></li>
                            <li><Link href="#about" className="hover:text-brand-accent transition-colors">About Us</Link></li>
                            <li><Link href="#events" className="hover:text-brand-accent transition-colors">Upcoming Events</Link></li>
                            <li><Link href="#gallery" className="hover:text-brand-accent transition-colors">Gallery</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-heading text-xl font-bold mb-6 uppercase">Contact Us</h3>
                        <ul className="space-y-4 inline-block md:block text-left">
                            <li className="flex items-start gap-4 text-gray-400">
                                <Phone className="w-5 h-5 text-brand-accent shrink-0 mt-1" />
                                <span>+234 807 198 0955</span>
                            </li>
                            <li className="flex items-start gap-4 text-gray-400">
                                <Mail className="w-5 h-5 text-brand-accent shrink-0 mt-1" />
                                <span>admin@impactmediaschool.org</span>
                            </li>
                            {/* <li className="flex items-start gap-4 text-gray-400">
                                <MapPin className="w-5 h-5 text-brand-accent shrink-0 mt-1" />
                                <span>Warri, Delta State (Next Event)</span>
                            </li> */}
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500 text-center md:text-left">
                    <div className="flex flex-col md:flex-row gap-4 items-center">
                        <p>&copy; {new Date().getFullYear()} Impact Media School. All rights reserved.</p>
                        <span className="hidden md:inline text-gray-700">|</span>
                        <p className="flex items-center gap-1">
                            Built with <span className="text-red-500">❤️</span> by <Link href="http://amplity.agency" target="_blank" className="text-brand-accent hover:underline">Amplity</Link>
                        </p>
                    </div>
                    <div className="flex gap-6 justify-center md:justify-start">
                        <Link href="/privacy" className="hover:text-brand-accent transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-brand-accent transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
