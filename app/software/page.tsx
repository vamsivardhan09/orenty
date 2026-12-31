import { permanentRedirect } from 'next/navigation';

// The services page used to live here. Old links keep working.
export default function SoftwarePage() {
  permanentRedirect('/services');
}
