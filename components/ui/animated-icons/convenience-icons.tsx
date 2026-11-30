import { AnimatedIcon } from "../animated-icon";
import { ArrowRightIcon } from "@animateicons/react/lucide/arrow-right-icon";
import { MailIcon } from "@animateicons/react/lucide/mail-icon";
import { SendIcon } from "@animateicons/react/lucide/send-icon";
import { XIcon } from "@animateicons/react/lucide/x-icon";

export function AnimatedArrowRight({ className, size = 16 }: { className?: string; size?: number }) {
  return <AnimatedIcon icon={ArrowRightIcon} size={size} className={className} />;
}

export function AnimatedSend({ className, size = 16 }: { className?: string; size?: number }) {
  return <AnimatedIcon icon={SendIcon} size={size} className={className} />;
}

export function AnimatedMail({ className, size = 16 }: { className?: string; size?: number }) {
  return <AnimatedIcon icon={MailIcon} size={size} className={className} />;
}

export function AnimatedX({ className, size = 16 }: { className?: string; size?: number }) {
  return <AnimatedIcon icon={XIcon} size={size} className={className} />;
}
