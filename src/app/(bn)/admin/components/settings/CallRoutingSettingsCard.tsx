"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { PhoneForwarded, ShieldCheck, Phone, MessageSquare, AlertCircle } from "lucide-react";
import { UseFormRegister, FieldErrors } from "react-hook-form";
import { SystemSettingsFormValues } from "@/lib/validations/settings";

interface CallRoutingSettingsCardProps {
  register: UseFormRegister<SystemSettingsFormValues>;
  errors?: FieldErrors<SystemSettingsFormValues>;
  routingEnabled: boolean;
  setRoutingEnabled: (value: boolean) => void;
  hotlinePhone?: string;
  whatsappPhone?: string;
}

export function CallRoutingSettingsCard({
  register,
  errors,
  routingEnabled,
  setRoutingEnabled,
  hotlinePhone,
  whatsappPhone,
}: CallRoutingSettingsCardProps) {
  return (
    <Card className="border border-border shadow-xs">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <CardTitle className="text-base font-bold flex items-center gap-2">
            <PhoneForwarded className="h-4 w-4 text-primary" />
            <span>সেন্ট্রালাইজড কল ও সিরিয়াল কনসিয়ার্জ রাউটিং</span>
          </CardTitle>
          <Badge
            variant={routingEnabled ? "default" : "secondary"}
            className={
              routingEnabled
                ? "bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px]"
                : "bg-muted text-muted-foreground font-semibold text-[11px]"
            }
          >
            {routingEnabled ? "সেন্ট্রাল মোড সক্রিয়" : "ডিরেক্ট মোড সক্রিয়"}
          </Badge>
        </div>
        <CardDescription className="text-xs leading-relaxed">
          চালু করলে পাবলিকলি ডাক্তার, হাসপাতাল বা ডায়াগনস্টিক সেন্টারের নিজস্ব নম্বর গোপন থাকবে এবং সমস্ত কল ও হোয়াটসঅ্যাপ হেলথ ক্লাবের সেন্ট্রাল নম্বরে আসবে।
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Master Toggle */}
        <div className="flex items-center justify-between p-3.5 rounded-2xl bg-muted/40 border border-border">
          <div className="space-y-0.5 pr-2">
            <Label className="text-xs font-bold text-foreground flex items-center gap-1.5 cursor-pointer">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              <span>সেন্ট্রালাইজড কনসিয়ার্জ মোড চালু করুন</span>
            </Label>
            <p className="text-[11px] text-muted-foreground">
              {routingEnabled
                ? "বর্তমানে সাইটের সমস্ত সিরিয়াল কল ও কন্টাক্ট হেলথ ক্লাবের মাধ্যমে পরিচালিত হচ্ছে।"
                : "বর্তমানে প্রতিটি ডাক্তার ও হাসপাতালের নিজস্ব নম্বর প্রদর্শিত হচ্ছে।"}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={routingEnabled}
            onClick={() => setRoutingEnabled(!routingEnabled)}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
              routingEnabled ? "bg-primary" : "bg-muted-foreground/30"
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                routingEnabled ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Dynamic Fields when Enabled */}
        {routingEnabled ? (
          <div className="space-y-3.5 pt-1 animate-in fade-in duration-200">
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-900 dark:text-emerald-200 flex items-start gap-2">
              <AlertCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div className="space-y-0.5 leading-relaxed">
                <span className="font-bold">সেন্ট্রাল মোড লাইভ সতর্কতা:</span>
                <p>
                  ইউজাররা ডাক্তার প্রোফাইল বা হাসপাতাল ডিরেক্টরিতে কল ও হোয়াটসঅ্যাপে ক্লিক করলে এই নম্বরে যোগাযোগ করবেন। হেলথ ক্লাব টিম রোগীদের হয়ে সিরিয়াল বুক করে দেবে।
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="centralized-hotline" className="text-xs font-semibold flex items-center gap-1">
                  <Phone className="h-3 w-3 text-primary" />
                  <span>সেন্ট্রালাইজড সিরিয়াল হটলাইন</span>
                </Label>
                <Input
                  id="centralized-hotline"
                  placeholder={hotlinePhone || "01886763849"}
                  {...register("centralized_hotline_phone")}
                />
                {errors?.centralized_hotline_phone && (
                  <p className="text-xs text-destructive">{errors.centralized_hotline_phone.message}</p>
                )}
                <p className="text-[10px] text-muted-foreground">
                  ফাঁকা রাখলে সাধারণ হটলাইন ({hotlinePhone || "01886763849"}) ব্যবহৃত হবে।
                </p>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="centralized-whatsapp" className="text-xs font-semibold flex items-center gap-1">
                  <MessageSquare className="h-3 w-3 text-emerald-600" />
                  <span>সেন্ট্রালাইজড হোয়াটসঅ্যাপ নম্বর</span>
                </Label>
                <Input
                  id="centralized-whatsapp"
                  placeholder={whatsappPhone || "01886763849"}
                  {...register("centralized_whatsapp_phone")}
                />
                {errors?.centralized_whatsapp_phone && (
                  <p className="text-xs text-destructive">{errors.centralized_whatsapp_phone.message}</p>
                )}
                <p className="text-[10px] text-muted-foreground">
                  ফাঁকা রাখলে সাধারণ হোয়াটসঅ্যাপ ({whatsappPhone || "01886763849"}) ব্যবহৃত হবে।
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="centralized-notice" className="text-xs font-semibold">
                রোগীদের জন্য সংক্ষিপ্ত নোটিশ / ব্যাজ টেক্সট
              </Label>
              <Input
                id="centralized-notice"
                placeholder="যেমন: হেলথ ক্লাব অফিসিয়াল কনসিয়ার্জের মাধ্যমে সিরিয়াল নিশ্চিত করা হবে"
                {...register("centralized_routing_notice")}
              />
              <p className="text-[10px] text-muted-foreground">
                ডাক্তার ও হাসপাতাল কার্ডের পাশে এই সহায়তামূলক বার্তাটি প্রদর্শিত হবে।
              </p>
            </div>
          </div>
        ) : (
          <div className="p-3 rounded-xl bg-muted/30 border border-border/60 text-xs text-muted-foreground flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-slate-400 shrink-0" />
            <span>
              ফিচারটি বর্তমানে নিষ্ক্রিয় রয়েছে। ডাক্তার ও হাসপাতাল পেজে তাদের আসল ফোন নম্বর দৃশ্যমান রয়েছে।
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
