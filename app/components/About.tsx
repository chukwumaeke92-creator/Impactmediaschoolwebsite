import React from "react";
import Image from "next/image";
import {
    Video,
    MonitorPlay,
    Palette,
    Camera,
    Aperture,
    Mic2,
    Share2,
    Users
} from "lucide-react";

const services = [
    { icon: MonitorPlay, title: "Livestream & Broadcast Production" },
    { icon: Video, title: "Video Production & Editing" },
    { icon: Palette, title: "Graphic Design & Visual Communication" },
    { icon: Camera, title: "Photography & Media Coverage" },
    { icon: Aperture, title: "Camera Operation & Lighting" },
    { icon: Mic2, title: "Audio & Sound Support" },
    { icon: Share2, title: "Social Media Management & Digital Presence" },
    { icon: Users, title: "Media Team Structuring & Leadership" },
];

export default function About() {
    return (
        <section id="about" className="py-20 bg-white text-brand-dark">
            <div className="container-custom px-6 md:px-4">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">

                    {/* Left Column: Text Content */}
                    <div className="lg:w-1/3 lg:sticky lg:top-24">
                        <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-brand-blue uppercase leading-tight">
                            Who We Are <br /> & What We Do
                        </h2>
                        <div className="h-1 w-20 bg-brand-accent mb-8" />
                        <p className="font-body text-lg leading-relaxed text-gray-700 mb-6">
                            Impact Media School is a faith-driven media training initiative equipping the next generation of creative, technical, and visionary leaders for the body of Christ.
                        </p>
                        <p className="font-body text-lg leading-relaxed text-gray-600">
                            Whether you're behind the camera, on the editing timeline, or leading a livestream team — we are here to train, mentor, and launch you into excellence.
                        </p>

                        <div className="mt-10">
                            <a href="#register" className="inline-flex items-center gap-2 text-brand-blue font-bold uppercase tracking-wider hover:text-brand-accent transition-colors">
                                Join Our Next Training <span aria-hidden="true">&rarr;</span>
                            </a>
                        </div>
                    </div>

                    {/* Right Column: Services Grid */}
                    <div className="lg:w-2/3 w-full">
                        <div className="grid md:grid-cols-2 gap-4">
                            {services.map((service, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-4 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 group cursor-default"
                                >
                                    {/* Thumbnail Image */}
                                    <div className="relative w-20 h-16 shrink-0 rounded-md overflow-hidden bg-gray-200">
                                        <Image
                                            src={`/assets/gallery/${(index % 8) + 1}.jpg`}
                                            alt={service.title}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-brand-blue/10 group-hover:bg-transparent transition-colors" />
                                    </div>

                                    {/* Text Content */}
                                    <h3 className="font-heading text-lg font-bold text-gray-900 group-hover:text-brand-blue transition-colors leading-tight">
                                        {service.title}
                                    </h3>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
