/**
 * Clinic card — the Pattoor visit block. The address, phone and hours are
 * read from `siteConfig` in the section so this file does not keep a second
 * copy of them.
 */

const SITE = "https://www.mendify.in";

export const clinicData = {
  label: "Visit us",
  title: "Safe spaces for in\u2011person healing",
  lead: "Experience compassionate, professional care in a warm and welcoming environment. Find a Mendify clinic near you.",
  badge: "Accepting Appointments",
  name: "Mendify Clinic Thiruvananthapuram",
  description:
    "Confidential in-person therapy and counselling at Moolavilakam junction, Pattoor, Thiruvananthapuram (Trivandrum). Meet licensed Mendify therapists in a calm, private clinic, with online sessions available when you need flexibility.",
  /** Labels of the fact rows. */
  facts: { address: "Address", hours: "Hours", phone: "Phone" },
  specialtiesLabel: "Specialties",
  specialties: ["Clinical Psychology", "Couples Therapy", "Child Psychology", "Psychiatry"],
  treatsLabel: "We treat",
  treats: ["Anxiety", "Depression", "ADHD", "Trauma & PTSD"],
  details: { label: "View Clinic Details", href: `${SITE}/locations` },
  call: "Call the clinic",
  /** The card over the map. */
  map: {
    directions: "Get directions",
    open: "Open in Google Maps",
  },
};
