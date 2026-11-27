import type { Metadata } from "next";
import { AccountPanel } from "@/components/AccountPanel";
import { Eyebrow } from "@/components/ui";

export const metadata: Metadata = { title: "Account", description: "Pause, skip or change size in one tap." };

export default function AccountPage() {
  return (
    <section className="gutter pb-14 pt-[136px]  md:pb-20 md:pt-40 lg:pb-[104px] lg:pt-[184px]">
      <div className="mx-auto flex max-w-[1488px] flex-col gap-10">
        <div className="flex flex-col gap-2.5">
          <Eyebrow>Account</Eyebrow>
          <h1 className="font-display text-[2.5rem] sm:text-5xl lg:text-[4rem]">Morning, Alex.</h1>
        </div>
        <AccountPanel />
      </div>
    </section>
  );
}
