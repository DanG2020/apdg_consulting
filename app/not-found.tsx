import { Action, PageIntro } from "@/components/site";

export default function NotFound() {
  return <>
    <PageIntro label="Page unavailable" title="We couldn’t find that page.">Use the main navigation to explore our services or return to the homepage.</PageIntro>
    <div className="shell section"><Action href="/">Go to Homepage</Action></div>
  </>;
}
