"use client";

import { useRef, useState } from "react";
import CompanyProfileModal from "./CompanyProfileModal";
import { companyProfile } from "@/data/companyProfile";

export default function CompanyProfile() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setOpen(false);
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  };

  return (
    <div className="container-x pb-12">
      <div data-anim className="flex flex-col gap-5 rounded-xl border border-white/15 bg-white/5 p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-bold">{companyProfile.title}</h2>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-white/75">{companyProfile.footerText}</p>
        </div>
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className="btn btn-teal shrink-0"
        >
          {companyProfile.openLabel}
        </button>
      </div>
      <CompanyProfileModal open={open} onClose={close} />
    </div>
  );
}
