"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Newsletter() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center max-w-3xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="space-y-8"
            >
                <div className="space-y-4">
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
                        Insights Value Hub
                    </h1>
                    <p className="text-xl md:text-2xl text-brand-light/80 font-light tracking-wide">
                        Knowledge Systems & Diagnostics.
                    </p>
                </div>

                <div className="pt-8 w-full max-w-md mx-auto">
                    <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 px-5 py-3.5 bg-brand-light/5 border border-brand-light/10 rounded-full text-brand-light placeholder:text-brand-light/40 focus:outline-none focus:ring-2 focus:ring-brand-accent/50 focus:border-transparent transition-all"
                        />
                        <button
                            type="submit"
                            className="px-6 py-3.5 bg-brand-accent text-brand-dark font-bold rounded-full hover:bg-brand-accent/90 focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-dark focus:ring-brand-accent transition-all flex items-center justify-center gap-2 group"
                        >
                            Notify Me
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>
                    <p className="mt-4 text-sm text-brand-light/40">
                        Get notified when we launch. No spam.
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
