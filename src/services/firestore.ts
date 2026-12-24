import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  where,
  limit,
  Timestamp,
  runTransaction,
  setDoc,
  getCountFromServer,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { resolveOptimizedImage } from '@/utils/productImageResolver';
import { fetchWithCache, invalidateCache } from '@/utils/cacheStore';
export { invalidateCache };
import type {
  Service,
  Workshop,
  Event,
  Blog,
  Testimonial,
  GalleryImage,
  ContactSubmission,
  Appointment,
  WorkshopRegistration,
  SiteSettings,
  LeadStatus,
  Product,
  Certificate,
  Order,
  Offer,
  DashboardStats,
} from '@/types';

// Administrative write-heavy pipeline collections use shorter 15s cache, marketing content uses 10m cache
const ADMIN_PIPELINE_COLLECTIONS = new Set(['contacts', 'appointments', 'registrations', 'orders']);

async function getCollection<T>(
  collectionName: string,
  orderField: string = 'createdAt',
  direction: 'asc' | 'desc' = 'desc'
): Promise<T[]> {
  const cacheKey = `col_${collectionName}_${orderField}_${direction}`;
  const isPipeline = ADMIN_PIPELINE_COLLECTIONS.has(collectionName);

  return fetchWithCache(
    cacheKey,
    async () => {
      const q = query(collection(db, collectionName), orderBy(orderField, direction));
      const snapshot = await getDocs(q);
      return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as T));
    },
    { staleMs: isPipeline ? 15 * 1000 : 10 * 60 * 1000 }
  );
}

async function getDocById<T>(collectionName: string, id: string): Promise<T | null> {
  const cacheKey = `doc_${collectionName}_${id}`;
  const isPipeline = ADMIN_PIPELINE_COLLECTIONS.has(collectionName);

  return fetchWithCache(
    cacheKey,
    async () => {
      const docRef = doc(db, collectionName, id);
      const snapshot = await getDoc(docRef);
      if (!snapshot.exists()) return null;
      return { id: snapshot.id, ...snapshot.data() } as T;
    },
    { staleMs: isPipeline ? 15 * 1000 : 10 * 60 * 1000 }
  );
}

async function createDocument(collectionName: string, data: Record<string, unknown>): Promise<string> {
  const docRef = await addDoc(collection(db, collectionName), {
    ...data,
    createdAt: Timestamp.now().toDate().toISOString(),
  });
  invalidateCache(collectionName);
  return docRef.id;
}

async function updateDocument(collectionName: string, id: string, data: Record<string, unknown>): Promise<void> {
  const docRef = doc(db, collectionName, id);
  await updateDoc(docRef, data);
  invalidateCache(collectionName);
  invalidateCache(`doc_${collectionName}_${id}`);
}

async function deleteDocument(collectionName: string, id: string): Promise<void> {
  const docRef = doc(db, collectionName, id);
  await deleteDoc(docRef);
  invalidateCache(collectionName);
  invalidateCache(`doc_${collectionName}_${id}`);
}

// ─── Services ───────────────────────────────────────────────

function optimizeService(service: Service): Service {
  return { ...service, image: resolveOptimizedImage(service.image) };
}

export const getServices = async (): Promise<Service[]> => {
  const list = await getCollection<Service>('services');
  return list.map(optimizeService);
};
export const getFeaturedServices = async (): Promise<Service[]> => {
  const list = await fetchWithCache('services_featured', async () => {
    const q = query(collection(db, 'services'), where('featured', '==', true));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Service));
  });
  return list.map(optimizeService);
};
export const getServiceById = async (id: string): Promise<Service | null> => {
  const item = await getDocById<Service>('services', id);
  return item ? optimizeService(item) : null;
};
export const createService = (data: Record<string, unknown>) => createDocument('services', data);
export const updateService = (id: string, data: Record<string, unknown>) => updateDocument('services', id, data);
export const deleteService = (id: string) => deleteDocument('services', id);

// ─── Workshops ──────────────────────────────────────────────

function optimizeWorkshop(w: Workshop): Workshop {
  return { ...w, image: resolveOptimizedImage(w.image) };
}

export const getWorkshops = async (): Promise<Workshop[]> => {
  const list = await getCollection<Workshop>('workshops');
  return list.map(optimizeWorkshop);
};
export const getUpcomingWorkshops = async (): Promise<Workshop[]> => {
  const list = await fetchWithCache('workshops_upcoming', async () => {
    const today = new Date().toISOString().split('T')[0];
    const q = query(
      collection(db, 'workshops'),
      where('date', '>=', today),
      orderBy('date', 'asc'),
      limit(6)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Workshop));
  }, { staleMs: 3 * 60 * 1000 });
  return list.map(optimizeWorkshop);
};
export const getWorkshopById = (id: string) => getDocById<Workshop>('workshops', id);
export const createWorkshop = (data: Record<string, unknown>) => createDocument('workshops', data);
export const updateWorkshop = (id: string, data: Record<string, unknown>) => updateDocument('workshops', id, data);
export const deleteWorkshop = (id: string) => deleteDocument('workshops', id);

// ─── Events ─────────────────────────────────────────────────

function optimizeEvent(e: Event): Event {
  return { ...e, poster: resolveOptimizedImage(e.poster) };
}

export const getEvents = async (): Promise<Event[]> => {
  const list = await getCollection<Event>('events');
  return list.map(optimizeEvent);
};
export const getUpcomingEvents = async (): Promise<Event[]> => {
  const list = await fetchWithCache('events_upcoming', async () => {
    const today = new Date().toISOString().split('T')[0];
    const q = query(
      collection(db, 'events'),
      where('date', '>=', today),
      orderBy('date', 'asc'),
      limit(6)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Event));
  });
  return list.map(optimizeEvent);
};
export const getEventById = (id: string) => getDocById<Event>('events', id);
export const createEvent = (data: Record<string, unknown>) => createDocument('events', data);
export const updateEvent = (id: string, data: Record<string, unknown>) => updateDocument('events', id, data);
export const deleteEvent = (id: string) => deleteDocument('events', id);

// ─── Blogs ──────────────────────────────────────────────────

function optimizeBlog(b: Blog): Blog {
  return { ...b, coverImage: resolveOptimizedImage(b.coverImage) };
}

export const getBlogs = async (): Promise<Blog[]> => {
  const list = await getCollection<Blog>('blogs', 'publishedAt');
  return list.map(optimizeBlog);
};
export const getBlogBySlug = async (slug: string): Promise<Blog | null> => {
  const item = await fetchWithCache(`blog_slug_${slug}`, async () => {
    const q = query(collection(db, 'blogs'), where('slug', '==', slug), limit(1));
    const snapshot = await getDocs(q);
    if (snapshot.empty) return null;
    const d = snapshot.docs[0];
    return { id: d.id, ...d.data() } as Blog;
  });
  return item ? optimizeBlog(item) : null;
};
export const getBlogById = (id: string) => getDocById<Blog>('blogs', id);
export const createBlog = (data: Record<string, unknown>) => createDocument('blogs', data);
export const updateBlog = (id: string, data: Record<string, unknown>) => updateDocument('blogs', id, data);
export const deleteBlog = (id: string) => deleteDocument('blogs', id);

// ─── Testimonials ───────────────────────────────────────────

export const getTestimonials = async (): Promise<Testimonial[]> => {
  const list = await getCollection<Testimonial>('testimonials');
  return list.map((item) => ({ ...item, photo: resolveOptimizedImage(item.photo) }));
};
export const getTestimonialById = (id: string) => getDocById<Testimonial>('testimonials', id);
export const createTestimonial = (data: Record<string, unknown>) => createDocument('testimonials', data);
export const updateTestimonial = (id: string, data: Record<string, unknown>) =>
  updateDocument('testimonials', id, data);
export const deleteTestimonial = (id: string) => deleteDocument('testimonials', id);

// ─── Gallery ────────────────────────────────────────────────

export const getGalleryImages = async (): Promise<GalleryImage[]> => {
  const list = await getCollection<GalleryImage>('gallery');
  return list.map((item) => ({ ...item, url: resolveOptimizedImage(item.url) }));
};
export const createGalleryImage = (data: Record<string, unknown>) => createDocument('gallery', data);
export const deleteGalleryImage = (id: string) => deleteDocument('gallery', id);

// ─── Contacts / Leads ──────────────────────────────────────

export const getContacts = () => getCollection<ContactSubmission>('contacts');
export const createContact = (data: Record<string, unknown>) => createDocument('contacts', data);
export const deleteLead = (id: string) => deleteDocument('contacts', id);
export const markLeadAsContacted = (id: string, contacted: boolean) => updateDocument('contacts', id, { contacted });
export const updateLead = (id: string, data: Record<string, unknown>) => updateDocument('contacts', id, data);
export const updateLeadStatus = (id: string, status: LeadStatus) =>
  updateDocument('contacts', id, { status, contacted: status !== 'new' });
export const updateLeadNotes = (id: string, notes: string) => updateDocument('contacts', id, { notes });
export const updateLeadFollowUp = (id: string, followUpDate: string) =>
  updateDocument('contacts', id, { followUpDate });

// ─── Appointments ───────────────────────────────────────────

export const getAppointments = () => getCollection<Appointment>('appointments');
export const createAppointment = (data: Record<string, unknown>) => createDocument('appointments', data);
export const updateAppointment = (id: string, data: Record<string, unknown>) =>
  updateDocument('appointments', id, data);
export const deleteAppointment = (id: string) => deleteDocument('appointments', id);

// ─── Workshop Registrations ─────────────────────────────────

export const getRegistrations = () => getCollection<WorkshopRegistration>('registrations');
export const updateRegistration = (id: string, data: Record<string, unknown>) =>
  updateDocument('registrations', id, data);
export const deleteRegistration = (id: string) => deleteDocument('registrations', id);

/**
 * Registers a participant for a workshop and decrements the seat count
 * atomically. Throws 'SEATS_FULL' if no seats remain.
 */
export async function registerForWorkshop(
  workshopId: string,
  data: { name: string; phone: string; email: string }
): Promise<void> {
  const workshopRef = doc(db, 'workshops', workshopId);
  const registrationRef = doc(collection(db, 'registrations'));

  await runTransaction(db, async (transaction) => {
    const workshopSnap = await transaction.get(workshopRef);
    if (!workshopSnap.exists()) throw new Error('WORKSHOP_NOT_FOUND');

    const workshop = workshopSnap.data() as Workshop;
    if (!workshop.availableSeats || workshop.availableSeats <= 0) {
      throw new Error('SEATS_FULL');
    }

    transaction.update(workshopRef, { availableSeats: workshop.availableSeats - 1 });
    transaction.set(registrationRef, {
      workshopId,
      workshopTitle: workshop.title,
      name: data.name,
      phone: data.phone,
      email: data.email,
      status: 'registered',
      paid: false,
      createdAt: Timestamp.now().toDate().toISOString(),
    });
  });
  invalidateCache('workshops');
}

// ─── Products (Catalogue) ───────────────────────────────────

function optimizeProduct(product: Product): Product {
  return {
    ...product,
    image: resolveOptimizedImage(product.image),
    ...(Array.isArray(product.images)
      ? { images: product.images.map((img) => resolveOptimizedImage(img)) }
      : {}),
  };
}

export const getProducts = async (): Promise<Product[]> => {
  const list = await getCollection<Product>('products');
  return list.map(optimizeProduct);
};
export const getProductsByCategory = async (category: string): Promise<Product[]> => {
  const list = await fetchWithCache(`products_cat_${category}`, async () => {
    const q = query(collection(db, 'products'), where('category', '==', category), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Product));
  });
  return list.map(optimizeProduct);
};
export const getProductById = async (id: string): Promise<Product | null> => {
  const product = await getDocById<Product>('products', id);
  return product ? optimizeProduct(product) : null;
};
export const createProduct = (data: Record<string, unknown>) => createDocument('products', data);
export const updateProduct = (id: string, data: Record<string, unknown>) => updateDocument('products', id, data);
export const deleteProduct = (id: string) => deleteDocument('products', id);

// ─── Certificates ───────────────────────────────────────────

export const getCertificates = () => getCollection<Certificate>('certificates');
export const getCertificateById = (id: string) => getDocById<Certificate>('certificates', id);
export const createCertificate = (data: Record<string, unknown>) => createDocument('certificates', data);
export const updateCertificate = (id: string, data: Record<string, unknown>) => updateDocument('certificates', id, data);
export const deleteCertificate = (id: string) => deleteDocument('certificates', id);

// ─── Orders ─────────────────────────────────────────────────

export const getOrders = () => getCollection<Order>('orders');
export const getOrderById = (id: string) => getDocById<Order>('orders', id);
export const createOrder = (data: Record<string, unknown>) => createDocument('orders', data);
export const updateOrder = (id: string, data: Record<string, unknown>) => updateDocument('orders', id, data);
export const deleteOrder = (id: string) => deleteDocument('orders', id);


// ─── Offers ──────────────────────────────────────────────────

export const getOffers = () => getCollection<Offer>('offers');
export const getActiveOffers = async (): Promise<Offer[]> => {
  return fetchWithCache('offers_active', async () => {
    const q = query(collection(db, 'offers'), where('active', '==', true));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Offer));
  }, { staleMs: 3 * 60 * 1000 });
};
export const getOfferById = (id: string) => getDocById<Offer>('offers', id);
export const createOffer = (data: Record<string, unknown>) => createDocument('offers', data);
export const updateOffer = (id: string, data: Record<string, unknown>) => updateDocument('offers', id, data);
export const deleteOffer = (id: string) => deleteDocument('offers', id);

// ─── Dashboard Stats ────────────────────────────────────────

async function getCollectionCount(collectionName: string): Promise<number> {
  try {
    const coll = collection(db, collectionName);
    const snapshot = await getCountFromServer(coll);
    return snapshot.data().count;
  } catch {
    try {
      const coll = collection(db, collectionName);
      const snapshot = await getDocs(coll);
      return snapshot.size;
    } catch (e) {
      console.warn(`Failed to fetch count for collection "${collectionName}":`, e);
      return 0;
    }
  }
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const [blogs, events, workshops, contacts, products, orders, offers] = await Promise.all([
    getCollectionCount('blogs'),
    getCollectionCount('events'),
    getCollectionCount('workshops'),
    getCollectionCount('contacts'),
    getCollectionCount('products'),
    getCollectionCount('orders'),
    getCollectionCount('offers'),
  ]);
  return {
    totalPosts: blogs,
    totalEvents: events,
    totalWorkshops: workshops,
    totalLeads: contacts,
    totalProducts: products,
    totalOrders: orders,
    totalOffers: offers,
  };
}

// ─── Site Settings (Section Visibility) ─────────────────────

export interface SectionVisibility {
  services: boolean;
  workshops: boolean;
  events: boolean;
  blog: boolean;
  gallery: boolean;
  testimonials: boolean;
  catalogue: boolean;
  offers: boolean;
}

export const DEFAULT_VISIBILITY: SectionVisibility = {
  services: true,
  workshops: true,
  events: true,
  blog: true,
  gallery: true,
  testimonials: true,
  catalogue: true,
  offers: true,
};

export async function getSectionVisibility(): Promise<SectionVisibility> {
  return fetchWithCache('settings_visibility', async () => {
    try {
      const docRef = doc(db, 'siteSettings', 'visibility');
      const snapshot = await getDoc(docRef);
      if (!snapshot.exists()) return DEFAULT_VISIBILITY;
      return { ...DEFAULT_VISIBILITY, ...snapshot.data() } as SectionVisibility;
    } catch (error) {
      console.warn('Failed to fetch section visibility settings, using defaults:', error);
      return DEFAULT_VISIBILITY;
    }
  });
}

export async function updateSectionVisibility(data: Partial<SectionVisibility>): Promise<void> {
  const docRef = doc(db, 'siteSettings', 'visibility');
  await setDoc(docRef, data, { merge: true });
  invalidateCache('settings_visibility');
}

// ─── Site Settings (General: contact, social, hero) ─────────

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  phone: '+91 98224 92488',
  whatsapp: '919822492488',
  email: 'info@divyaurja.in',
  address: 'Pune, Maharashtra, India',
  workingHours: 'Mon - Sat: 10AM - 7PM',
  facebook: '',
  instagram: '',
  youtube: 'https://www.youtube.com/@divyaurja',
  heroTitle: 'Unlock Your Destiny Through Numerology & Vastu Shastra',
  heroSubtitle:
    'Discover the hidden power of Numerology, Vastu Shastra, and ancient energy sciences. Transform your life, career, and relationships with personalized expert guidance.',
};

export async function getSiteSettings(): Promise<SiteSettings> {
  return fetchWithCache('settings_general', async () => {
    try {
      const docRef = doc(db, 'siteSettings', 'general');
      const snapshot = await getDoc(docRef);
      if (!snapshot.exists()) return DEFAULT_SITE_SETTINGS;
      return { ...DEFAULT_SITE_SETTINGS, ...snapshot.data() } as SiteSettings;
    } catch (error) {
      console.warn('Failed to fetch general site settings, using defaults:', error);
      return DEFAULT_SITE_SETTINGS;
    }
  });
}

export async function updateSiteSettings(data: Partial<SiteSettings>): Promise<void> {
  const docRef = doc(db, 'siteSettings', 'general');
  await setDoc(docRef, data, { merge: true });
  invalidateCache('settings_general');
}
