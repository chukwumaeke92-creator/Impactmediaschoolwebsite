import React from "react";
import Image from "next/image";

// Sample images from the provided list
const galleryImages = Array.from({ length: 24 }, (_, i) => `/assets/gallery/${i + 1}.jpg`);

const testimonials = [
    {
        quote: "The training changed everything for me. I now serve confidently in my church media team.",
        author: "Ruth, Uyo"
    },
    {
        quote: "From zero to livestreaming every Sunday. Thank you IMS!",
        author: "Peter, Benin City"
    }
];

export default function Gallery() {
    return (
        <section id="gallery" className="py-20 bg-brand-dark text-white">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4 uppercase text-white">Gallery & Testimonies</h2>
                    <div className="h-1 w-20 bg-brand-blue mx-auto" />
                </div>

                {/* Testimonials */}
                <div className="grid md:grid-cols-2 gap-8 mb-20">
                    {testimonials.map((t, i) => (
                        <div key={i} className="bg-white/5 p-8 rounded-xl border border-white/10 relative">
                            <span className="text-6xl text-brand-blue absolute top-4 left-4 opacity-30">"</span>
                            <p className="font-body text-xl italic mb-6 relative z-10 text-gray-200">{t.quote}</p>
                            <p className="font-heading font-bold text-brand-accent tracking-wider">— {t.author}</p>
                        </div>
                    ))}
                </div>

                {/* Image Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {galleryImages.map((src, index) => (
                        <div key={index} className="relative aspect-square overflow-hidden rounded-lg group cursor-pointer">
                            <div className="w-full h-full relative group hover:scale-110 transition-transform duration-500">
                                <Image
                                    src={src}
                                    alt={`Gallery Image ${index + 1}`}
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <span className="text-white font-heading tracking-widest uppercase">View</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <button className="text-brand-accent border-b border-brand-accent hover:text-white hover:border-white transition-colors uppercase tracking-widest text-sm">
                        View Past Trainings
                    </button>
                </div>
            </div>
        </section>
    );
}
