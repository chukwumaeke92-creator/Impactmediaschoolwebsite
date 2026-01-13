import Image from "next/image";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-brand-dark">
            {/* Background with overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/assets/gallery/10.jpg"
                    alt="Impact Media School Training"
                    fill
                    className="object-cover opacity-40"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/80 to-brand-dark/95 z-10 mix-blend-multiply" />
            </div>

            <div className="container-custom relative z-20 text-center">
                <h2 className="text-brand-accent font-bold tracking-widest uppercase mb-4 text-sm md:text-base animate-fade-in-up">
                    Raising the Next Generation of Church Media Leaders
                </h2>

                <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl lg:text-9xl font-bold uppercase leading-tight mb-6 animate-fade-in-up delay-100">
                    Shaping Media <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                        Excellence
                    </span>
                </h1>

                <p className="font-body text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up delay-200">
                    A creative learning platform empowering media teams with training, mentorship, and industry-standard tools for effective communication.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
                    <Link
                        href="https://forms.gle/RKknQy4s7g849Dp59"
                        target="_blank"
                        className="group relative px-8 py-4 bg-brand-blue border border-brand-blue text-white font-bold uppercase tracking-wider hover:bg-brand-dark transition-all duration-300"
                    >
                        <span className="flex items-center gap-2">
                            Register for Warri Training
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </Link>

                    <Link
                        href="#about"
                        className="px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-wider hover:bg-white/10 transition-all duration-300"
                    >
                        Learn More
                    </Link>
                </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-brand-dark to-transparent z-10" />
        </section>
    );
}
