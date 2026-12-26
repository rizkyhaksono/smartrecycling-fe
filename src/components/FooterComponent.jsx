"use client";

import { FooterCopyright, FooterIcon, FooterLink, FooterLinkGroup, FooterTitle } from "flowbite-react";
import { BsFacebook, BsGithub, BsInstagram, BsTwitter } from "react-icons/bs";
import { Link } from "react-router-dom";

export default function FooterComponent() {
  return (
    <footer className="bg-primary">
      <div className="w-full max-w-screen-xl mx-auto p-4 md:py-8">
        <div className="sm:flex sm:items-center sm:justify-between">
          <Link to={"#"}>
            <div className="flex items-center mb-4 sm:mb-0">
              <img
                src="/logo.png"
                alt="Smart Recycling Logo"
                className="h-8 w-auto mr-3 bg-white rounded p-1"
              />
              <span className="self-center text-2xl font-semibold whitespace-nowrap text-white">Smart Recycling</span>
            </div>
          </Link>
          <div className="grid grid-cols-2 gap-8 sm:mt-4 sm:grid-cols-3 sm:gap-6 xl:pb-12 lg:pb-10 md:pb-8 sm:pb-8 pb-8">
            <div>
              <FooterTitle title="About" className="text-white" />
              <FooterLinkGroup col>
                <FooterLink href="/about" className="text-white">
                  Smart Recycling
                </FooterLink>
                <FooterLink href="/blog#community" className="text-white">
                  Community
                </FooterLink>
              </FooterLinkGroup>
            </div>
            <div>
              <FooterTitle title="Follow Us" className="text-white" />
              <FooterLinkGroup col>
                <FooterLink href="https://github.com/Smart-Recycling" className="text-white">
                  Github
                </FooterLink>
                <FooterLink href="https://discord.com/" className="text-white">
                  Discord
                </FooterLink>
              </FooterLinkGroup>
            </div>
            <div>
              <FooterTitle title="Legal" className="text-white" />
              <FooterLinkGroup col>
                <FooterLink href="https://en.wikipedia.org/wiki/Privacy_policy" className="text-white">
                  Privacy Policy
                </FooterLink>
                <FooterLink href="https://en.wikipedia.org/wiki/Terms_of_service" className="text-white">
                  Terms & Conditions
                </FooterLink>
              </FooterLinkGroup>
            </div>
          </div>
        </div>
        <hr className="rounded xl:pt-12 lg:pt-10 md:pt-8 sm:pt-8 pt-8"></hr>
        <div className="w-full sm:flex sm:items-center sm:justify-between sm:mb-20 md:mb-0 lg-mb-0 xl:mb-0 max-[640px]:mb-20">
          <FooterCopyright by="Smart Recycling™" href="https://github.com/Smart-Recycling" year={2023} style={{ color: "white" }} />
          <div className="mt-4 flex space-x-6 sm:mt-0 sm:justify-center">
            <FooterIcon className="text-white" href="https://facebook.com" icon={BsFacebook} />
            <FooterIcon className="text-white" href="https://instagram.com" icon={BsInstagram} />
            <FooterIcon className="text-white" href="https://twitter.com" icon={BsTwitter} />
            <FooterIcon className="text-white" href="https://github.com/Smart-Recycling" icon={BsGithub} />
          </div>
        </div>
      </div>
    </footer>
  );
}
