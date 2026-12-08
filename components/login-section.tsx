"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import SuccessMessage from "@/components/success-message";

/*
  CHANGES
  - Removed the "SKILL ASSESSMENT LIBRARY" icon graphic and replaced it with
    a light image (swap LIGHT_IMAGE for any bright image you prefer).
  - Added a "Sign Up" option under the form.
  - Sign In no longer reloads the page (form had no handler) – it now shows
    the thank-you popup.
*/
const LIGHT_IMAGE = "/images/homepage/Carousel/Pick - Laptop.jpg";

export default function LoginSection() {
  const [showThanks, setShowThanks] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setShowThanks(true);
    e.currentTarget.reset();
  };

  return (
    <section className="py-12 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-lg overflow-hidden shadow-xl flex flex-col md:flex-row">
          {/* Left – light image */}
          <div className="relative w-full md:w-1/2 min-h-[260px] md:min-h-[420px] bg-[#eef6ff]">
            <Image
              src={LIGHT_IMAGE}
              alt="Candidate taking an online skill assessment"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
            {/* soft white wash keeps the image light/bright */}
            <div className="absolute inset-0 bg-white/25" />
          </div>

          {/* Right – Login form */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-8 flex items-center">
            <div className="w-full">
              <h2 className="text-xl font-bold text-white mb-6">Sign in to Skill Kwiz</h2>

              <form className="space-y-4" onSubmit={handleSubmit}>
                <input
                  type="email"
                  required
                  placeholder="Email"
                  className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                />
                <input
                  type="password"
                  required
                  placeholder="Password"
                  className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                />

                <div className="flex items-center justify-between">
                  <label className="flex items-center text-white">
                    <input type="checkbox" className="h-4 w-4 mr-2" />
                    Remember me
                  </label>
                  <a href="#" className="text-white hover:underline">
                    Forget Password?
                  </a>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-medium hover:bg-opacity-90 transition-all"
                >
                  Sign In
                </button>

                <p className="text-center text-white text-sm">
                  Don&apos;t have an account?{" "}
                  <Link href="/services?mode=signup" className="font-semibold text-[#f6c648] hover:underline">
                    Sign Up
                  </Link>
                </p>

                <div className="text-center text-white">
                  <p className="mb-2">— Or Login with —</p>
                  <div className="flex justify-center space-x-4">
                    <button type="button" aria-label="Login with Google" className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-[#DB4437]">
                      G
                    </button>
                    <button type="button" aria-label="Login with Apple" className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="black" aria-hidden="true">
                        <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.6 2.18-1.54 2.66-.39 6.6 1.1 8.76.73 1.06 1.6 2.24 2.73 2.2 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.41 1.2-2.47-.03-.01-2.3-.88-2.32-3.52zM14.2 6.13c.6-.73 1-1.74.9-2.75-.86.04-1.92.58-2.54 1.3-.55.64-1.04 1.68-.91 2.67.96.07 1.95-.49 2.55-1.22z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <SuccessMessage
        open={showThanks}
        title="Thank you!"
        message="You have signed in to SkillKwiz successfully."
        buttonText="Close"
        onContinue={() => setShowThanks(false)}
      />
    </section>
  );
}
