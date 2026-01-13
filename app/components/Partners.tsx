import React from "react";
import Image from "next/image";

export default function Partners() {
    return (
        <section className="py-16 bg-white border-t border-gray-100">
            <div className="container-custom text-center">
                <h3 className="font-heading text-xl font-bold text-gray-400 uppercase tracking-widest mb-8">Official Technical Partner</h3>

                <div className="flex justify-center items-center grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100">
                    {/* 
              Using the partner image. 
              Note: Filename has spaces: 'Castr - Official partner.png'. 
              It's best to rename or encode. 
              We'll use the encoded URL.
            */}
                    <div className="relative w-48 h-24">
                        {/* 
                   Since we just copied assets to public, the path should be /assets/partners/Castr...
                   However, spaces in filenames can be tricky.
                   For now, I'll use a text fallback or try the image. 
                */}
                        <img
                            src="/assets/partners/Castr - Official partner.png"
                            alt="Castr"
                            className="object-contain w-full h-full"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
