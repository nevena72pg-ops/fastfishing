import { FlyerLanding, offerMetadata } from "@/components/flyer-landing";
type Props = { searchParams?: Promise<{lang?: string | string[]}> };
export function generateMetadata({searchParams}:Props){return offerMetadata("captain",searchParams);}
export default function Page({searchParams}:Props){return <FlyerLanding kind="captain" searchParams={searchParams}/>;}
