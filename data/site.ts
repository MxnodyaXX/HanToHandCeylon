// All editable website content lives here.
// Change text, numbers, campaigns and photos without touching the components.

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const contact = {
  city: "Colombo, Sri Lanka",
  email: "hello@handtohandceylon.lk",
  phone: "+94 77 000 0000",
};

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#gallery", label: "Gallery" },
  { href: "#causes", label: "Donation" },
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
