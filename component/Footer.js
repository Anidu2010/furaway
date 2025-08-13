import React from "react";
import Link from "next/link";
import { Facebook, Instagram, TwitchIcon } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4 text-center md:text-left">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1 - Brand */}
          <div>
            <h2 className="text-2xl font-bold">Keyza</h2>
            <p className="mt-2 text-gray-400">
              Your trusted platform for premium services.
            </p>
          </div>

          {/* Column 2 - Navigation Links */}
          <div>
            <h3 className="text-xl font-semibold mb-2">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-gray-400 hover:text-white"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-400 hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 - Social Media */}
          <div>
            <h3 className="text-xl font-semibold mb-2">Follow Us</h3>
            <div className="flex justify-center md:justify-start space-x-4">
              <Link href="https://facebook.com" target="_blank">
                <Facebook className="text-gray-400 hover:text-blue-500 text-2xl" />
              </Link>
              {/* <Link href="https://twitter.com" target="_blank">
                <Whatsap className="text-gray-400 hover:text-blue-400 text-2xl" />
              </Link> */}
              <Link href="https://instagram.com" target="_blank">
                <Instagram className="text-gray-400 hover:text-pink-500 text-2xl" />
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-500">
          © {new Date().getFullYear()} Keyza. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
