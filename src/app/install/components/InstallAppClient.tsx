"use client";

import { InstallAppHero } from "./InstallAppHero";
import { InstallAppFaq } from "./InstallAppFaq";

export function InstallAppClient() {
  return (
    <div className="min-h-screen bg-background">
      <InstallAppHero />
      <InstallAppFaq />
    </div>
  );
}

