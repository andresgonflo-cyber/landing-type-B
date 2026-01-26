"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CardShell } from "./ui/CardShell";
import { ProgressBar } from "./ui/ProgressBar";
import { AlertBox } from "./ui/AlertBox";
import { ChoiceButton } from "./ui/ChoiceButton";
import { PrimaryButton } from "./ui/PrimaryButton";
import { TextInput } from "./ui/TextInput";
import { CountdownTimer } from "./ui/CountdownTimer";
import { AnimatedNumber } from "./ui/AnimatedNumber";
import { cardGradients } from "./assets";
import { SplashScreen } from "./SplashScreen";

type Route = "splash" | "menu" | "option1" | "option2";

const stepVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

const stepTransition = { duration: 0.35, ease: "easeOut" as const };

function getProgress(route: Route, stepIndex: number): number {
  if (route === "splash") return 0;
  if (route === "menu") return 10;
  if (route === "option1") {
    const map = [25, 60, 100];
    return map[stepIndex] ?? 100;
  }
  const map = [20, 40, 60, 80, 100];
  return map[stepIndex] ?? 100;
}

export function LandingTypeB() {
  const [route, setRoute] = useState<Route>("splash");
  const [stepIndex, setStepIndex] = useState(0);

  const [menuSelection, setMenuSelection] = useState<1 | 2 | 3 | null>(null);
  const [option1Programs, setOption1Programs] = useState<string[]>([]);
  const [option2Programs, setOption2Programs] = useState<string[]>([]);
  const [zip, setZip] = useState("");
  const [zipSubmitted, setZipSubmitted] = useState(false);
  const [showZipEligibleBar, setShowZipEligibleBar] = useState(false);
  const [splashProgress, setSplashProgress] = useState(0);

  const progress = getProgress(route, stepIndex);

  const goToRoute = (nextRoute: Route) => {
    setRoute(nextRoute);
    setStepIndex(0);
  };

  const goBack = () => {
    if (route === "menu") return;
    if (stepIndex > 0) {
      setStepIndex((s) => s - 1);
    } else {
      setRoute("menu");
      setStepIndex(0);
    }
  };

  const resetAll = () => {
    setRoute("menu");
    setStepIndex(0);
    setMenuSelection(null);
    setOption1Programs([]);
    setOption2Programs([]);
    setZip("");
    setZipSubmitted(false);
    setShowZipEligibleBar(false);
  };

  const toggleProgram = (program: string, isOption1: boolean) => {
    if (isOption1) {
      setOption1Programs((prev) =>
        prev.includes(program)
          ? prev.filter((p) => p !== program)
          : [...prev, program]
      );
    } else {
      setOption2Programs((prev) =>
        prev.includes(program)
          ? prev.filter((p) => p !== program)
          : [...prev, program]
      );
    }
  };

  const isZipValid = /^\d{5}$/.test(zip);

  useEffect(() => {
    if (route !== "splash") return;

    setSplashProgress(0);

    const duration = 1800;
    let start: number | null = null;
    let frameId: number;

    const step = (timestamp: number) => {
      if (start == null) start = timestamp;
      const progressRatio = Math.min(1, (timestamp - start) / duration);
      setSplashProgress(progressRatio * 100);
      if (progressRatio < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    frameId = window.requestAnimationFrame(step);

    const timeoutId = window.setTimeout(() => {
      setRoute("menu");
      setStepIndex(0);
      setSplashProgress(100);
    }, duration);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
    };
  }, [route]);

  useEffect(() => {
    if (zipSubmitted && isZipValid) {
      setShowZipEligibleBar(true);
      const id = window.setTimeout(() => {
        setStepIndex(1);
      }, 500);
      return () => window.clearTimeout(id);
    }
  }, [zipSubmitted, isZipValid]);

  const header = (
    <div className="flex items-start justify-between px-4 py-3">
      <div>
        {route === "menu" && (
          <>
            <p className="text-[13px] font-semibold text-gray-900">
              Relief &amp; Recovery Services
            </p>
            <p className="mt-0.5 text-xs text-gray-600">
              Verify Your $2,000 Relief &amp; Recovery Services
            </p>
          </>
        )}
        {route === "option1" && (
          <>
            <p className="text-[13px] font-semibold text-gray-900 uppercase tracking-wide">
              Grocery Assistance
            </p>
            <p className="mt-0.5 text-xs text-gray-600 uppercase tracking-wide">
              Benefit Eligibility Check
            </p>
          </>
        )}
        {route === "option2" && stepIndex === 4 && (
          <>
            <p className="text-[13px] font-semibold text-gray-900">
              Assistance Audit Report
            </p>
            <p className="mt-0.5 text-xs text-gray-600">Review your results</p>
          </>
        )}
        {route === "option2" && stepIndex !== 4 && (
          <>
            <p className="text-[13px] font-semibold text-gray-900">
              Assistance Audit
            </p>
            <p className="mt-0.5 text-xs text-gray-600">
              Quick Eligibility Steps
            </p>
          </>
        )}
      </div>
      <button
        type="button"
        aria-label="Status information"
        className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full border border-red-400 bg-white text-[11px] font-semibold text-red-600 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
      >
        i
      </button>
    </div>
  );

  const renderMenu = () => (
    <motion.div
      key="menu"
      variants={stepVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={stepTransition}
      className="px-4 pb-4 pt-2"
    >
      <AlertBox tone="yellow" title="URGENT:">
        The IRS estimates 5.5 million Americans still haven&apos;t claimed their $2000 Relief &amp; Recovery Services .
      </AlertBox>

      <div className="mt-5 space-y-4">
        <div>
          <p className="text-sm font-semibold text-gray-900">
            Have you already claimed your $2000 Relief &amp; Recovery Services ?
          </p>
        </div>

        <div className="space-y-2.5">
          <ChoiceButton
            selected={menuSelection === 1}
            onClick={() => {
              setMenuSelection(1);
              goToRoute("option1");
            }}
          >
            Yes, I&apos;ve received it
          </ChoiceButton>
          <ChoiceButton
            selected={menuSelection === 2}
            onClick={() => {
              setMenuSelection(2);
              goToRoute("option2");
            }}
          >
            No, I haven&apos;t received anything
          </ChoiceButton>
          <ChoiceButton
            selected={menuSelection === 3}
            onClick={() => {
              setMenuSelection(3);
              goToRoute("option2");
            }}
          >
            I&apos;m not sure if I received it
          </ChoiceButton>
        </div>
      </div>
    </motion.div>
  );

  const renderOption1Step1 = () => (
    <motion.div
      key="opt1-step1"
      variants={stepVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={stepTransition}
      className="px-4 pb-5 pt-2 space-y-4"
    >
      <AlertBox tone="red">
        NEW BENEFIT AVAILABLE: You may qualify for a Pre-Paid $500 Card for groceries.
      </AlertBox>

      <div className="space-y-4">
        <div>
          <p className="text-sm font-semibold text-gray-900">
            Would you like to receive a Pre-Paid $500 Card for Groceries?
          </p>
        </div>

        <PrimaryButton onClick={() => setStepIndex(1)}>
          Check Now for $500 Card
        </PrimaryButton>
      </div>
    </motion.div>
  );

  const renderProgramsStep = (isOption1: boolean) => {
    const programs = isOption1 ? option1Programs : option2Programs;
    const items = isOption1
      ? ["Program A", "Program B", "Program C / EBT", "None of the above"]
      : ["Medicaid", "Medicare", "SNAP / EBT", "None of the above"];

    const bottomTitle = "FINAL STEP:";
    const bottomBody = isOption1
      ? "Complete your eligibility check to see if you can claim your $500 grocery card."
      : "Complete your eligibility check to see if you can claim your $2000 payment. your eligibility check to see if you can claim your $2000 payment.";

    return (
      <motion.div
        key={isOption1 ? "opt1-step2" : "opt2-step4"}
        variants={stepVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={stepTransition}
        className="px-4 pb-5 pt-2 space-y-4"
      >
        <AlertBox tone="red">
          {isOption1
            ? "You may qualify for a $500 grocery card benefit!"
            : "Your income may qualify you for the full $2000 credit!"}
        </AlertBox>

        <div className="space-y-4">
          <div>
            <p className="text-sm font-semibold text-gray-900">
              Are you currently enrolled in any of these programs?
            </p>
            <p className="mt-1 text-[12px] text-gray-600">Select all that apply</p>
          </div>

          <div className="space-y-2.5">
            {items.map((label) => (
              <ChoiceButton
                key={label}
                selected={programs.includes(label)}
                onClick={() => toggleProgram(label, isOption1)}
              >
                {label}
              </ChoiceButton>
            ))}
          </div>

          <div className="mt-3 rounded-md border border-amber-200 bg-amber-50 px-3 py-3 text-[13px] text-amber-900">
            <div className="text-[11px] font-semibold tracking-wide uppercase">
              {bottomTitle}
            </div>
            <p className="mt-1 leading-snug">{bottomBody}</p>
          </div>

          <PrimaryButton onClick={() => setStepIndex(isOption1 ? 2 : 4)}>
            Complete Eligibility Check Now
          </PrimaryButton>
        </div>
      </motion.div>
    );
  };

  const renderOption1Step3 = () => (
    <motion.div
      key="opt1-step3"
      variants={stepVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={stepTransition}
      className="px-4 pb-5 pt-2 space-y-4"
    >
      <div>
        <p className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
          Benefits Eligibility Report
        </p>
      </div>

      <div className="rounded-lg bg-rose-50 px-4 py-4 text-center text-rose-900 border border-rose-100">
        <p className="text-xs font-medium uppercase tracking-wide">
          You were found eligible for
        </p>
        <p className="mt-1 text-3xl font-semibold">$500</p>
        <p className="mt-1 text-xs text-rose-900/80">Monthly Grocery Card</p>
      </div>

      <p className="text-[13px] font-semibold text-red-600">
        Please complete the next step to finalize.
      </p>

      <div className="rounded-lg border border-rose-100 bg-rose-50 px-4 py-3 text-[13px] text-rose-900 space-y-1.5">
        <div className="flex items-start gap-2">
          <span className="mt-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-green-500 text-[10px] font-semibold text-white">
            ✓
          </span>
          <p>APPROVED: $500/month Grocery Benefit Card</p>
        </div>
        <div className="flex items-start gap-2">
          <span className="mt-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-green-500 text-[10px] font-semibold text-white">
            ✓
          </span>
          <p>APPROVED: Nutrition Assistance Program</p>
        </div>
      </div>

      <PrimaryButton>Finalize Medicare Allowance Here</PrimaryButton>

      <p className="mt-1 text-[12px] text-gray-600">
        You&apos;ll speak with a certified Benefits Agent to confirm your identity and receive your $500 monthly grocery card.
      </p>

      <div className="mt-4 flex justify-center">
        <div className="relative h-20 w-40">
          <div
            className={`absolute inset-0 rounded-xl ${cardGradients.primary} shadow-md`}
          />
          <div
            className={`absolute -right-4 top-4 h-full w-full rotate-3 rounded-xl ${cardGradients.secondary} shadow-lg`}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={resetAll}
        className="mt-4 text-center text-xs font-medium text-gray-500 underline underline-offset-2 hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
      >
        Back to start
      </button>
    </motion.div>
  );

  const renderOption2Step1 = () => (
    <motion.div
      key="opt2-step1"
      variants={stepVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={stepTransition}
      className="px-4 pb-5 pt-2 space-y-4"
    >
      <AlertBox tone="red">
        TIME SENSITIVE: Funds expire on 27/1/2026. Complete your audit now to recover $2000 Credits.
      </AlertBox>

      <div className="space-y-4">
        <p className="text-sm font-semibold text-gray-900">What&apos;s your ZIP code?</p>
        <TextInput
          label="ZIP code"
          placeholder="Enter ZIP code"
          inputMode="numeric"
          maxLength={5}
          value={zip}
          onChange={(e) => {
            const v = e.target.value.replace(/[^0-9]/g, "");
            setZip(v.slice(0, 5));
            setZipSubmitted(false);
            setShowZipEligibleBar(false);
          }}
          hint="Your ZIP code helps determine eligibility."
        />

        <PrimaryButton
          disabled={!isZipValid}
          onClick={() => {
            if (!isZipValid) return;
            setZipSubmitted(true);
          }}
        >
          Continue to Check Eligibility
        </PrimaryButton>
      </div>
    </motion.div>
  );

  const renderOption2Step2 = () => (
    <motion.div
      key="opt2-step2"
      variants={stepVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={stepTransition}
      className="px-4 pb-5 pt-2 space-y-4"
    >
      <AlertBox tone="red">
        Your ZIP code shows you&apos;re in an eligible region for the $2000 payment.
      </AlertBox>

      <div className="space-y-4">
        <p className="text-sm font-semibold text-gray-900">What&apos;s your age range?</p>

        <div className="space-y-2.5">
          {["18–24", "25–34", "35–49", "50–64", "65+"].map((label) => (
            <ChoiceButton key={label} onClick={() => setStepIndex(2)}>
              {label}
            </ChoiceButton>
          ))}
        </div>
      </div>
    </motion.div>
  );

  const renderOption2Step3 = () => (
    <motion.div
      key="opt2-step3"
      variants={stepVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={stepTransition}
      className="px-4 pb-5 pt-2 space-y-4"
    >
      <AlertBox tone="red">
        Your age group qualifies for the full $2000 payment.
      </AlertBox>

      <div className="space-y-4">
        <p className="text-sm font-semibold text-gray-900">
          What was your total income in 2024?
        </p>

        <div className="space-y-2.5">
          {["Under $20,000", "$20,001 – $40,000", "$40,001 – $60,000", "$60,001 – $80,000", "Over $80,000"].map(
            (label) => (
              <ChoiceButton key={label} onClick={() => setStepIndex(3)}>
                {label}
              </ChoiceButton>
            )
          )}
        </div>
      </div>
    </motion.div>
  );

  const renderOption2Step5 = () => (
    <motion.div
      key="opt2-step5"
      variants={stepVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={stepTransition}
      className="px-4 pb-5 pt-2 space-y-4"
    >
      <div>
        <p className="text-sm font-semibold text-gray-900">
          Assistance Audit Report
        </p>
      </div>

      <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-4 text-center text-emerald-900">
        <p className="text-xs font-semibold tracking-wide uppercase">
          You were found eligible for
        </p>
        <p className="mt-1 text-3xl font-semibold">
          $
          <AnimatedNumber value={2007.32} />
        </p>
        <p className="mt-1 text-xs text-emerald-900/80">Federal Subsidy</p>
      </div>

      <p className="text-[13px] font-semibold text-red-600">
        You must call now to finalize.
      </p>

      <div className="rounded-lg border border-rose-100 bg-rose-50 px-4 py-3 text-[13px] text-rose-900 space-y-1.5">
        <div className="flex items-start gap-2">
          <span className="mt-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-green-500 text-[10px] font-semibold text-white">
            ✓
          </span>
          <p>APPROVED: $2000 Recovery Rebate Credit</p>
        </div>
        <div className="flex items-start gap-2">
          <span className="mt-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-green-500 text-[10px] font-semibold text-white">
            ✓
          </span>
          <p>APPROVED: Benefits Support Package</p>
        </div>
      </div>

      <PrimaryButton>Connect With Agent</PrimaryButton>

      <p className="mt-1 text-[12px] text-gray-600">
        You&apos;ll speak with a certified Benefits Agent to confirm your identity and receive your $500 monthly grocery card.
      </p>

      <div className="mt-3 rounded-md border border-amber-200 bg-amber-50 px-3 py-3 text-[13px] text-amber-900">
        <p className="font-semibold">Case ID: RR-4115-HHS</p>
        <p className="mt-1 text-[12px]">Agent Available Now:</p>
        <CountdownTimer initialSeconds={180} />
      </div>

      <div className="mt-4 flex justify-center">
        <div className="relative h-20 w-40">
          <div
            className={`absolute inset-0 rounded-xl ${cardGradients.primary} shadow-md`}
          />
          <div
            className={`absolute -right-4 top-4 h-full w-full rotate-3 rounded-xl ${cardGradients.secondary} shadow-lg`}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={resetAll}
        className="mt-4 text-center text-xs font-medium text-gray-500 underline underline-offset-2 hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
      >
        Start over
      </button>
    </motion.div>
  );

  const renderStep = () => {
    if (route === "menu") return renderMenu();

    if (route === "option1") {
      if (stepIndex === 0) return renderOption1Step1();
      if (stepIndex === 1) return renderProgramsStep(true);
      return renderOption1Step3();
    }

    if (route === "option2") {
      if (stepIndex === 0) return renderOption2Step1();
      if (stepIndex === 1) return renderOption2Step2();
      if (stepIndex === 2) return renderOption2Step3();
      if (stepIndex === 3) return renderProgramsStep(false);
      return renderOption2Step5();
    }

    return null;
  };

  const showBackButton = !(route === "menu");
  const isFinalScreen =
    (route === "option1" && stepIndex === 2) ||
    (route === "option2" && stepIndex === 4);

  if (route === "splash") {
    return <SplashScreen progress={splashProgress} />;
  }

  return (
    <CardShell>
      <div className="flex flex-col">
        <ProgressBar value={progress} />
        {header}

        <AnimatePresence mode="wait" initial={false}>
          {renderStep()}
        </AnimatePresence>

        <div className="flex items-center justify-between border-t border-gray-100 px-4 py-2.5 text-[11px] text-gray-500">
          {showBackButton ? (
            <button
              type="button"
              onClick={goBack}
              className="text-[11px] font-medium text-gray-500 underline underline-offset-2 hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              Back
            </button>
          ) : (
            <span />
          )}

          {isFinalScreen && (
            <button
              type="button"
              onClick={resetAll}
              className="text-[11px] font-medium text-gray-500 underline underline-offset-2 hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              Start over
            </button>
          )}
        </div>
      </div>
    </CardShell>
  );
}
