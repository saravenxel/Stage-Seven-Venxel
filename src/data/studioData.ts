import aboutSpaceImg from '../assets/images/about_studio_space_1796334702476.jpg';
import heroMonolithImg from '../assets/images/hero_studio_monolith_1796334702427.jpg';
import kansoBrandingImg from '../assets/images/project_kanso_branding_1796334704409.jpg';
import kineticMotionImg from '../assets/images/project_kinetic_motion_1796334705648.jpg';
import monolithDigitalImg from '../assets/images/project_monolith_digital_1796334705157.jpg';
import verreEditorialImg from '../assets/images/project_verre_editorial_1796334704327.jpg';
import teamCamilleImg from '../assets/images/team_camille_motion_1796399424670.jpg';
import teamElenaImg from '../assets/images/team_elena_director_1796399424456.jpg';
import teamLukasImg from '../assets/images/team_lukas_design_1796399425587.jpg';
import teamMateoImg from '../assets/images/team_mateo_tech_1796399426379.jpg';

export type RoutePath =
  | '/'
  | '/about'
  | '/projects'
  | '/contact'
  | '/studio'
  | '/privacy'
  | '/cookies'
  | '/legal'
  | '/terms';

export type ProjectCategory = 'BRANDING' | 'DIGITAL' | 'EDITORIAL' | 'MOTION';

export type ArtworkVariant = 'swiss-grid' | 'kinetic-rings' | 'brutalist-arch' | 'optical-bars';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  client: string;
  location: string;
  summary: string;
  deliverables: string[];
  featured?: boolean;
  image?: string;
  imageAlt: string;
  artworkVariant?: ArtworkVariant;
  marqueeRadius?: 'a' | 'b' | 'c';
}

export const STUDIO_IMAGES = {
  heroMonolith: heroMonolithImg,
  aboutSpace: aboutSpaceImg,
  kansoBranding: kansoBrandingImg,
  verreEditorial: verreEditorialImg,
  monolithDigital: monolithDigitalImg,
  kineticMotion: kineticMotionImg,
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'structura-monograph',
    title: 'Structura Press',
    category: 'BRANDING',
    year: '2026',
    client: 'Structura Verlag Zurich',
    location: 'Zurich, CH',
    summary:
      'Complete architectural publishing identity, debossed linen monograph system, and tactile print specimens built around uncompromising Swiss typographic proportions.',
    deliverables: ['Visual Identity', 'Monograph Architecture', 'Packaging System', 'Print Production'],
    featured: true,
    image: STUDIO_IMAGES.kansoBranding,
    imageAlt: 'Debossed matte charcoal and vermilion hardcover art monograph books with Swiss print specimens on travertine stone',
    marqueeRadius: 'a',
  },
  {
    id: 'maison-verre',
    title: 'Maison Verre AW26',
    category: 'EDITORIAL',
    year: '2026',
    client: 'Maison Verre Paris',
    location: 'Paris, FR',
    summary:
      'Campaign art direction, architectural location casting, and 160-page lookbook editorial framing sculptural outerwear inside raw brutalist concrete chambers.',
    deliverables: ['Art Direction', 'Lookbook Design', 'Set Curation', 'Exhibition Prints'],
    featured: true,
    image: STUDIO_IMAGES.verreEditorial,
    imageAlt: 'High-fashion editorial portrait of a sculptural deep cobalt wool overcoat inside a modernist concrete gallery',
    marqueeRadius: 'b',
  },
  {
    id: 'monolith-acoustics',
    title: 'Monolith Audio 01',
    category: 'DIGITAL',
    year: '2025',
    client: 'Monolith Acoustics GmbH',
    location: 'Berlin, DE',
    summary:
      'Flagship digital commerce platform, interactive acoustic configurator, and industrial hardware interface language for a precision-machined reference tube amplifier.',
    deliverables: ['Digital Flagship', 'Hardware UI System', 'Art Direction', '3D Web Spec Sheet'],
    featured: true,
    image: STUDIO_IMAGES.monolithDigital,
    imageAlt: 'Precision-machined brushed aluminum and obsidian hi-fi audio monolith with warm amber vacuum tube display on concrete',
    marqueeRadius: 'c',
  },
  {
    id: 'refraction-study',
    title: 'Refraction Pavilion',
    category: 'MOTION',
    year: '2025',
    client: 'Kunsthalle Basel',
    location: 'Basel, CH',
    summary:
      'Large-scale 35mm optical light installation, exhibition title sequence, and kinetic projection identity exploring fluted glass caustics against monolithic slate.',
    deliverables: ['Motion Direction', 'Exhibition Film', 'Spatial Signage', 'Sound Collaboration'],
    featured: true,
    image: STUDIO_IMAGES.kineticMotion,
    imageAlt: 'Experimental optical installation of amber and vermilion light refracted through fluted glass columns against dark slate',
    marqueeRadius: 'a',
  },
  {
    id: 'soho-daylight-loft',
    title: 'Mercer Daylight Archive',
    category: 'EDITORIAL',
    year: '2025',
    client: 'Mercer Architectural Trust',
    location: 'New York, US',
    summary:
      'Spatial documentation, architectural monograph, and digital archive chronicling industrial cast-iron daylight production spaces across Lower Manhattan.',
    deliverables: ['Editorial Photography', 'Digital Archive', 'Book Design', 'Spatial Direction'],
    featured: true,
    image: STUDIO_IMAGES.aboutSpace,
    imageAlt: 'Sunlit New York photography studio loft with soaring south-facing grid windows and white cyclorama wall',
    marqueeRadius: 'b',
  },
  {
    id: 'forma-typographic-system',
    title: 'Forma Type Foundry',
    category: 'BRANDING',
    year: '2025',
    client: 'Forma Foundry',
    location: 'Copenhagen, DK',
    summary:
      'Modular identity architecture and interactive variable specimen microsite built on a strict 12-column mathematical grid for an independent Nordic type foundry.',
    deliverables: ['Brand Strategy', 'Identity System', 'Type Specimen Website', 'Poster Series'],
    featured: true,
    imageAlt: 'Constructivist geometric typographic grid poster study for Forma Type Foundry',
    artworkVariant: 'swiss-grid',
    marqueeRadius: 'c',
  },
  {
    id: 'kinetik-biennale',
    title: 'Kinetik Biennale 25',
    category: 'MOTION',
    year: '2024',
    client: 'Fondazione Kinetik',
    location: 'Milan, IT',
    summary:
      'Generative motion identity, spatial wayfinding, and real-time broadcast graphics designed around concentric orbital geometry and acoustic cadence.',
    deliverables: ['Kinetic Identity', 'Broadcast Package', 'Wayfinding', 'Digital Program'],
    featured: false,
    imageAlt: 'Concentric modernist geometric motion poster composition for Kinetik Biennale',
    artworkVariant: 'kinetic-rings',
    marqueeRadius: 'a',
  },
  {
    id: 'nord-museum-platform',
    title: 'Nord Contemporary',
    category: 'DIGITAL',
    year: '2024',
    client: 'Nord Museum of Art',
    location: 'Oslo, NO',
    summary:
      'High-speed institutional web platform, online collection index of 14,000 archival works, and minimal ticketing experience engineered for zero visual noise.',
    deliverables: ['Digital Platform', 'Collection Search UX', 'Design System', 'Accessibility Audit'],
    featured: false,
    imageAlt: 'Architectural geometric archive graphic system for Nord Contemporary museum platform',
    artworkVariant: 'brutalist-arch',
    marqueeRadius: 'b',
  },
];

export const MARQUEE_PROJECTS: ProjectItem[] = [
  PROJECTS[0],
  PROJECTS[1],
  PROJECTS[2],
  PROJECTS[3],
  PROJECTS[4],
  PROJECTS[5],
];

export interface CapabilityItem {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  timeline: string;
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01',
    title: 'Brand Identity',
    summary:
      'We strip away ornament to build enduring visual architectures. Every identity system is engineered from first principles to hold authority across physical print, spatial environments, and digital screens.',
    deliverables: ['Brand Architecture', 'Visual & Verbal Systems', 'Custom Typography Direction', 'Design Guidelines'],
    timeline: '6–10 WEEKS',
  },
  {
    index: '02',
    title: 'Digital Platforms',
    summary:
      'Editorial websites, cultural archives, and flagship e-commerce interfaces crafted with strict typographic rigor, tactile micro-interactions, and effortless performance.',
    deliverables: ['Flagship Web Platforms', 'Interactive Design Systems', 'Frontend Engineering', 'CMS Architecture'],
    timeline: '8–14 WEEKS',
  },
  {
    index: '03',
    title: 'Art Direction',
    summary:
      'End-to-end visual direction for seasonal campaigns, monographs, and architectural documentation—uniting casting, spatial lighting, and editorial sequencing.',
    deliverables: ['Campaign Direction', 'Editorial Photography', 'Monograph & Book Design', 'Set & Spatial Curation'],
    timeline: '4–8 WEEKS',
  },
  {
    index: '04',
    title: 'Motion & Film',
    summary:
      'Kinetic brand behaviors, exhibition films, and optical title sequences driven by measured pacing, architectural light, and deliberate choreographic restraint.',
    deliverables: ['Kinetic Identity Systems', 'Exhibition Film Direction', 'Title Sequences', 'Interactive Motion'],
    timeline: '4–10 WEEKS',
  },
];

export const STUDIO_PRINCIPLES = [
  {
    index: '01',
    metric: '11 YEARS',
    title: 'Independent Practice',
    detail: 'Founded in 2015 between New York and Zurich, partnering directly with founders, curators, and cultural institutions.',
  },
  {
    index: '02',
    metric: '24 WORKS',
    title: 'Selective Cadence',
    detail: 'We accept four commissions per quarter so senior directors remain hands-on from initial thesis through final delivery.',
  },
  {
    index: '03',
    metric: '18 HONORS',
    title: 'Global Recognition',
    detail: 'Archived across TDC, D&AD, Swiss Design Awards, and international design annuals for typographic and digital craft.',
  },
];

export const CLIENTS_AND_RECOGNITION = [
  { name: 'Kunsthalle Basel', discipline: 'Exhibition & Motion', year: '2025' },
  { name: 'Structura Verlag', discipline: 'Brand & Monograph', year: '2026' },
  { name: 'Maison Verre Paris', discipline: 'Art Direction', year: '2026' },
  { name: 'Monolith Acoustics', discipline: 'Digital Platform', year: '2025' },
  { name: 'Nord Contemporary', discipline: 'Digital Archive', year: '2024' },
  { name: 'Fondazione Kinetik', discipline: 'Kinetic Identity', year: '2024' },
  { name: 'TDC Certificate of Excellence', discipline: 'Recognition', year: '2025' },
  { name: 'Swiss Federal Design Award', discipline: 'Shortlist', year: '2024' },
  { name: 'D&AD Graphite Pencil', discipline: 'Digital Design', year: '2025' },
];

export const STUDIO_SPECS = [
  {
    label: 'FLOOR AREA',
    value: '2,400 SQ FT',
    detail: 'Column-free cast-iron loft with 14 ft timber-beamed ceilings and raw poured concrete flooring.',
  },
  {
    label: 'CYCLORAMA',
    value: '24 FT COVE',
    detail: 'Seamless matte-white two-wall cyclorama freshly painted prior to every commercial production.',
  },
  {
    label: 'DAYLIGHT',
    value: 'SOUTH EXPOSURE',
    detail: 'Floor-to-ceiling industrial steel casement windows with motorized blackout and diffusion rigging.',
  },
  {
    label: 'PRODUCTION',
    value: 'GRIP & LIGHTING',
    detail: 'In-house Profoto strobe inventory, Aputure continuous cinema fixtures, C-stands, and digital cart.',
  },
  {
    label: 'ACOUSTICS',
    value: 'SOUND TREATED',
    detail: 'Engineered acoustic absorption ceiling baffles suited for sync-sound interviews and editorial film.',
  },
  {
    label: 'LOGISTICS',
    value: 'FREIGHT ACCESS',
    detail: 'Dedicated ground-level loading bay, 4,000 lb freight elevator, private green room, and styling suite.',
  },
];

export interface TeamMember {
  id: string;
  index: string;
  name: string;
  role: string;
  location: string;
  bio: string;
  specialties: string[];
  image: string;
  imageAlt: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'elena-vance',
    index: '01',
    name: 'Elena Vance',
    role: 'Founding Partner & Creative Director',
    location: 'ZURICH · NEW YORK',
    bio: 'Leads overall creative vision, brand positioning, and editorial monographs. Previously directed identity commissions for cultural institutions across Zurich, Basel, and New York.',
    specialties: ['Creative Direction', 'Brand Architecture', 'Editorial Strategy'],
    image: teamElenaImg,
    imageAlt: 'Portrait of Elena Vance, Founding Partner and Creative Director at Stage Seven',
  },
  {
    id: 'lukas-meier',
    index: '02',
    name: 'Lukas Meier',
    role: 'Partner & Design Director',
    location: 'ZURICH',
    bio: 'Specializes in Swiss typographic systems, architectural print publications, and tactile packaging engineered with mathematical clarity and enduring restraint.',
    specialties: ['Visual Identity', 'Typography Systems', 'Print Production'],
    image: teamLukasImg,
    imageAlt: 'Portrait of Lukas Meier, Partner and Design Director at Stage Seven',
  },
  {
    id: 'camille-lin',
    index: '03',
    name: 'Camille Lin',
    role: 'Head of Art Direction & Motion',
    location: 'NEW YORK',
    bio: 'Directs seasonal campaigns, spatial photography, and 35mm optical motion pieces—uniting architectural daylight, set curation, and measured choreographic pacing.',
    specialties: ['Art Direction', 'Motion & Film', 'Set & Spatial Direction'],
    image: teamCamilleImg,
    imageAlt: 'Portrait of Camille Lin, Head of Art Direction and Motion at Stage Seven',
  },
  {
    id: 'mateo-kalu',
    index: '04',
    name: 'Mateo Kalu',
    role: 'Technical Director & Digital Architect',
    location: 'ZURICH · NEW YORK',
    bio: 'Architects flagship web platforms, interactive design systems, and high-performance digital archives where tactile micro-interactions meet engineering rigor.',
    specialties: ['Digital Platforms', 'Design Engineering', 'Interactive Systems'],
    image: teamMateoImg,
    imageAlt: 'Portrait of Mateo Kalu, Technical Director and Digital Architect at Stage Seven',
  },
];

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Behance', href: 'https://behance.net' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'X', href: 'https://x.com' },
];
