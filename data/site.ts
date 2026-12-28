// All editable website content lives here.
// Change text, numbers, campaigns and photos without touching the components.

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const contact = {
  city: "Colombo, Sri Lanka",
  address: "No. 12, Temple Road, Colombo 05, Sri Lanka",
  email: "hello@handtohandceylon.lk",
  phone: "+94 77 000 0000",
  hours: "Mon – Fri, 9.00 am – 5.00 pm",
  mapQuery: "Colombo 05, Sri Lanka",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/donations", label: "Donations" },
];

export const images = {
  heroWide: u("1488521787991-ed7bbaae773c", 2000),
  heroKids: u("1497486751825-1233686d5d80", 700),
  heroPacking: u("1593113598332-cd288d649433", 700),
  heroChild: u("1509099836639-18ba1795216d", 800),
  mission: u("1488521787991-ed7bbaae773c", 1100),
  story: u("1532629345422-7515f3d16bb6", 900),
  avatars: [u("1507003211169-0a1dd7228f2d", 100), u("1494790108377-be9c29b29330", 100)],
};

export const categories = [
  "Children & Education",
  "Food & Nutrition",
  "Medical & Health",
  "Disaster Relief",
  "Elderly Care",
  "Rural Development",
];

export const features = [
  { title: "Education First", text: "School books, uniforms and scholarships for children in rural villages." },
  { title: "Food & Nutrition", text: "Monthly dry-ration packs for families struggling to put food on the table." },
  { title: "Health & Relief", text: "Medical camps, medicine and fast relief when floods and disasters strike." },
];

export const stats = [
  { value: 12500, suffix: "+", label: "Lives touched" },
  { value: 85, suffix: "+", label: "Campaigns" },
  { value: 600, suffix: "+", label: "Volunteers" },
];

export const campaigns = [
  { tag: "Education", title: "Rs. 1,000 – Give a Book", text: "Gift school books to a child in the hill country.", raised: 412500, goal: 500000, img: u("1503676260728-1c00da094a0b", 800) },
  { tag: "Food Relief", title: "Rs. 2,500 – Feed a Family", text: "A month of dry rations for a family in Ratnapura.", raised: 1120000, goal: 2000000, img: u("1593113598332-cd288d649433", 800) },
  { tag: "Healthcare", title: "Rs. 5,000 – Heal a Life", text: "Medicine and clinic visits for rural families in Monaragala.", raised: 660800, goal: 890000, img: u("1576765608535-5f04d1e3f289", 800) },
  { tag: "Schools", title: "Rs. 10,000 – Build a Classroom", text: "Help repair and furnish a village school classroom.", raised: 310000, goal: 1000000, img: u("1542810634-71277d95dcbb", 800) },
];

export const gallery = [
  { img: u("1488521787991-ed7bbaae773c", 900), title: "Food Drive", place: "Kandy" },
  { img: u("1497486751825-1233686d5d80", 700), title: "Back to School", place: "Badulla" },
  { img: u("1509099836639-18ba1795216d", 700), title: "Flood Relief", place: "Ratnapura" },
  { img: u("1542810634-71277d95dcbb", 800), title: "Health Camp", place: "Monaragala" },
];

export const trustPoints = [
  { title: "100% Transparent", text: "Every rupee is tracked and reported, with receipts and photos for each campaign." },
  { title: "Local Volunteers", text: "Our teams live in the communities they serve, across 25 districts." },
  { title: "Real Updates", text: "You get photo updates and spending reports as your help reaches people." },
];

export const testimonials = [
  { text: "When the floods took our home, Hand to Hand Ceylon was there within two days with food, clothes and school books for my children.", name: "Kumari Perera", role: "Mother of three, Ratnapura" },
  { text: "I give a little every month and get photos of the school being rebuilt. It feels like I am right there helping.", name: "Dilan Fernando", role: "Monthly donor, Colombo" },
  { text: "Volunteering here showed me how much a few kind hands can do. The transparency is why I tell everyone to give.", name: "Ayesha Rahman", role: "Volunteer, Kandy" },
];

export const amounts = [1000, 2500, 5000, 10000];

export const lkr = (n: number) => "Rs. " + n.toLocaleString("en-LK");

/* =========================================================
   INNER PAGES
   Placeholder people, numbers and bank details — replace with the real ones.
   ========================================================= */

/* ---------- About ---------- */
export const aboutImages = {
  hero: u("1517486808906-6ca8b3f04846", 1200),
  hands: u("1469571486292-0ba58a3f068b", 900),
};

export const pillars = [
  { label: "Our Mission", title: "Help that goes straight from hand to hand", text: "We deliver food, education and healthcare directly to the families who need them most — with no middlemen and no waste." },
  { label: "Our Vision", title: "A Sri Lanka where no child is left behind", text: "Every child in every village should have a full plate, a school bag and a doctor when they need one." },
  { label: "Our Promise", title: "Every rupee, accounted for", text: "We publish what we spend, where we spend it, and the photos to prove it — after every single campaign." },
];

export const timeline = [
  { year: "2016", title: "A small start in Colombo", text: "Five friends packed 40 bags of dry rations in a garage and delivered them by tuk-tuk." },
  { year: "2018", title: "Books for the hills", text: "Our first school programme gave books and uniforms to 300 children in Badulla." },
  { year: "2020", title: "Feeding families through lockdown", text: "Volunteers delivered more than 10,000 food packs to families who lost daily wages." },
  { year: "2022", title: "Mobile health camps", text: "Doctors joined us to run free clinics in rural Monaragala every month." },
  { year: "2024", title: "Flood relief in Ratnapura", text: "We reached flood-hit villages within 48 hours and stayed to rebuild homes and schools." },
  { year: "2026", title: "25 districts and growing", text: "Today 600+ volunteers carry our work to communities across the island." },
];

export const values = [
  { title: "Compassion", text: "We listen first, and treat every family with warmth and respect." },
  { title: "Transparency", text: "Open books, receipts and photo reports for every campaign." },
  { title: "Community", text: "Local volunteers lead the work in their own villages." },
  { title: "Dignity", text: "Help is offered as a hand of friendship, never as charity from above." },
];

export const team = [
  { name: "Nadeesha Wijesinghe", role: "Founder & Director", img: u("1573497019940-1c28c88b4f3e", 600) },
  { name: "Ruwan Jayasuriya", role: "Head of Programmes", img: u("1472099645785-5658abf4ff4e", 600) },
  { name: "Imran Farook", role: "Volunteer Coordinator", img: u("1500648767791-00dcc994a43e", 600) },
  { name: "Tharushi Silva", role: "Finance & Reporting", img: u("1531123897727-8f129e1688ce", 600) },
];

/* ---------- Projects ---------- */
export type Project = {
  title: string; tag: string; place: string; year: string;
  status: "Ongoing" | "Completed"; text: string; people: string; img: string;
  raised?: number; goal?: number;
};

export const featuredProject: Project = {
  title: "Books for the Hills 2027",
  tag: "Education",
  place: "Badulla & Nuwara Eliya",
  year: "2027",
  status: "Ongoing",
  text: "A full school kit — books, uniform, shoes and a bag — for every child in 18 hill-country estate schools before the new term begins.",
  people: "2,400 children",
  img: u("1529390079861-591de354faf5", 1200),
  raised: 1840000,
  goal: 3000000,
};

export const projects: Project[] = [
  { title: "Village Classroom Rebuild", tag: "Schools", place: "Monaragala", year: "2026", status: "Ongoing", text: "Repairing roofs, floors and furniture so children can learn safely through the monsoon.", people: "6 schools", img: u("1580582932707-520aed937b7b", 900), raised: 310000, goal: 1000000 },
  { title: "Monthly Ration Packs", tag: "Food Relief", place: "Ratnapura", year: "2026", status: "Ongoing", text: "Rice, dhal, flour and milk powder delivered every month to families below the poverty line.", people: "420 families", img: u("1593113630400-ea4288922497", 900), raised: 1120000, goal: 2000000 },
  { title: "Mobile Health Camps", tag: "Healthcare", place: "Monaragala", year: "2026", status: "Ongoing", text: "Free check-ups, medicine and eye tests run by volunteer doctors in remote villages.", people: "3,100 patients", img: u("1527613426441-4da17471b66d", 900), raised: 660800, goal: 890000 },
  { title: "Elders' Care Visits", tag: "Elderly Care", place: "Galle", year: "2025", status: "Ongoing", text: "Weekly visits, groceries and company for elders who live alone.", people: "150 elders", img: u("1584515933487-779824d29309", 900), raised: 240000, goal: 600000 },
  { title: "Flood Relief Ratnapura", tag: "Disaster Relief", place: "Ratnapura", year: "2024", status: "Completed", text: "Emergency food, clean water, clothing and home repairs after the 2024 floods.", people: "1,800 families", img: u("1547683905-f686c993aae5", 900) },
  { title: "Love to Learn Libraries", tag: "Education", place: "Anuradhapura", year: "2023", status: "Completed", text: "Twelve small village libraries, each stocked with 500 Sinhala, Tamil and English books.", people: "12 villages", img: u("1546410531-bb4caa6b424d", 900) },
  { title: "School Shoes for Every Child", tag: "Education", place: "Galle", year: "2022", status: "Completed", text: "New shoes and socks for every pupil in 9 rural primary schools, so no child walks to class barefoot.", people: "1,350 children", img: u("1536640712-4d4c36ff0e4e", 900) },
  { title: "Free Eye Clinics", tag: "Healthcare", place: "Polonnaruwa", year: "2021", status: "Completed", text: "Eye tests and free spectacles for farmers and elders who could not afford a trip to town.", people: "900 patients", img: u("1576765608535-5f04d1e3f289", 900) },
  { title: "Lockdown Food Drive", tag: "Food Relief", place: "Colombo", year: "2020", status: "Completed", text: "More than 10,000 food packs for daily-wage families during the island-wide lockdown.", people: "10,000+ packs", img: u("1593113598332-cd288d649433", 900) },
];

export const projectSteps = [
  { title: "Listen", text: "Village leaders, teachers and families tell us what they need most." },
  { title: "Plan", text: "We set a clear goal, a budget and a timeline — and share it with you." },
  { title: "Act", text: "Local volunteers deliver the help, hand to hand." },
  { title: "Report", text: "You get photos, receipts and the final numbers when it's done." },
];

/* ---------- Gallery ---------- */
export const galleryTags = ["All", "Children", "Education", "Food", "Health", "Relief", "Volunteers"] as const;
export type GalleryTag = (typeof galleryTags)[number];

export const galleryAll: { img: string; title: string; place: string; tag: GalleryTag; shape: "tall" | "wide" | "square" }[] = [
  { img: u("1488521787991-ed7bbaae773c", 1400), title: "Smiles after school", place: "Kandy", tag: "Children", shape: "wide" },
  { img: u("1529390079861-591de354faf5", 1000), title: "Homework club", place: "Badulla", tag: "Education", shape: "square" },
  { img: u("1593113630400-ea4288922497", 1000), title: "Unloading rations", place: "Ratnapura", tag: "Food", shape: "tall" },
  { img: u("1517486808906-6ca8b3f04846", 1400), title: "Weekend volunteers", place: "Colombo", tag: "Volunteers", shape: "wide" },
  { img: u("1527613426441-4da17471b66d", 1000), title: "Health camp lab", place: "Monaragala", tag: "Health", shape: "tall" },
  { img: u("1547683905-f686c993aae5", 1400), title: "Floodwaters rising", place: "Ratnapura", tag: "Relief", shape: "wide" },
  { img: u("1536640712-4d4c36ff0e4e", 1000), title: "Future leader", place: "Galle", tag: "Children", shape: "tall" },
  { img: u("1509062522246-3755977927d7", 1000), title: "A full classroom", place: "Matale", tag: "Education", shape: "square" },
  { img: u("1593113598332-cd288d649433", 1000), title: "Packing day", place: "Colombo", tag: "Food", shape: "wide" },
  { img: u("1582213782179-e0d53f98f2ca", 1000), title: "One team", place: "Kurunegala", tag: "Volunteers", shape: "square" },
  { img: u("1503454537195-1dcabb73ffb9", 1000), title: "Painted smiles", place: "Negombo", tag: "Children", shape: "tall" },
  { img: u("1576765608535-5f04d1e3f289", 1000), title: "Check-up time", place: "Monaragala", tag: "Health", shape: "square" },
  { img: u("1509099836639-18ba1795216d", 1000), title: "After the flood", place: "Ratnapura", tag: "Relief", shape: "tall" },
  { img: u("1546410531-bb4caa6b424d", 1000), title: "Love to learn", place: "Anuradhapura", tag: "Education", shape: "square" },
  { img: u("1559027615-cd4628902d4a", 1000), title: "Ready to help", place: "Colombo", tag: "Volunteers", shape: "tall" },
  { img: u("1594708767771-a7502209ff51", 1400), title: "Play break", place: "Jaffna", tag: "Children", shape: "wide" },
  { img: u("1584515933487-779824d29309", 1000), title: "A hand to hold", place: "Galle", tag: "Health", shape: "square" },
  { img: u("1488459716781-31db52582fe9", 1000), title: "Fresh from the market", place: "Dambulla", tag: "Food", shape: "wide" },
];

/* ---------- Donations ---------- */
export const impactByAmount: Record<number, string> = {
  1000: "school books for one child for a whole term",
  2500: "a month of dry rations for one family",
  5000: "medicine and a clinic visit for a family of four",
  10000: "desks and chairs for a village classroom",
};

export const donateCauses = ["Where it's needed most", "Education", "Food Relief", "Healthcare"];

export const allocation = [
  { label: "Programmes on the ground", pct: 88, text: "Food, books, medicine and repairs delivered to families." },
  { label: "Transport & logistics", pct: 7, text: "Getting help to remote villages safely and on time." },
  { label: "Admin & reporting", pct: 5, text: "Audits, receipts and the photo reports you receive." },
];

export const bank = {
  name: "Hand to Hand Ceylon (Guarantee) Ltd",
  bank: "Bank of Ceylon",
  branch: "Colombo 05",
  account: "0000 0000 0000",
  swift: "BCEYLKLX",
};

export const faqs = [
  { q: "Is my donation tax-deductible?", a: "Hand to Hand Ceylon is a registered non-profit. We send an official receipt for every donation, which you can use for tax purposes where it applies." },
  { q: "How do I know my money reached a family?", a: "After every campaign we publish a report with receipts, photos and the final numbers. Monthly donors also get a short update by email." },
  { q: "Can I choose which cause I support?", a: "Yes. Pick a cause when you donate, or choose “Where it's needed most” and we will send it to the most urgent campaign." },
  { q: "Can I donate from outside Sri Lanka?", a: "Of course. Use the bank transfer details with the SWIFT code, then email us your name so we can send your receipt." },
  { q: "Can I give food, books or clothes instead of money?", a: "Yes — we welcome new or gently used items. Contact us first so we can tell you what is needed right now and where to drop it off." },
];

/* ---------- Contact ---------- */
export const contactTopics = ["General", "Volunteer", "Donation", "Partnership"];
