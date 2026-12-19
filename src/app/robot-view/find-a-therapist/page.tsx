import { FindTherapistView, findTherapistMetadata } from "@/views/find-therapist";

/**
 * `/find-a-therapist` as robots get it — reached only through the proxy's
 * rewrite (`src/proxy.ts`). Same metadata as the human route, so its canonical
 * is `/find-a-therapist`. Never `noindex` it.
 */
export const metadata = findTherapistMetadata;

export default function RobotFindTherapist() {
  return <FindTherapistView robot />;
}
