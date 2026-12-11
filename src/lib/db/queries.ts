import { getSql } from "./client";
import type {
  Testimonial,
  TeamMember,
  ContactInfo,
  SocialLink,
  HeroSlide,
  ClientLogo,
  ClientCaseStudy,
} from "@/lib/data";

function rowToTestimonial(row: Record<string, unknown>): Testimonial {
  return {
    id: row.id as string,
    quote: row.quote as string,
    author: row.author as string,
    role: row.role as string,
    company: row.company as string,
    category: row.category as string,
    rating: row.rating as number,
    initials: row.initials as string,
  };
}

function rowToTeamMember(row: Record<string, unknown>): TeamMember {
  return {
    id: row.id as number,
    name: row.name as string,
    role: row.role as string,
    tag: row.tag as string,
    image: row.image as string,
    bioIntro: row.bio_intro as string,
    bioBody: row.bio_body as string,
    isFounder: row.is_founder as boolean,
  };
}

function rowToContactInfo(row: Record<string, unknown>): ContactInfo {
  return {
    phone: row.phone as string,
    whatsappNumber: row.whatsapp_number as string,
    email: row.email as string,
    founderEmail: row.founder_email as string,
    address: row.address as string,
  };
}

function rowToSocialLink(row: Record<string, unknown>): SocialLink {
  return {
    id: row.id as number,
    platform: row.platform as string,
    handle: row.handle as string,
    url: row.url as string,
  };
}

function rowToHeroSlide(row: Record<string, unknown>): HeroSlide {
  return {
    id: row.id as number,
    type: row.type as "image" | "video",
    url: row.url as string,
    caption: row.caption as string,
  };
}

function rowToClientLogo(row: Record<string, unknown>): ClientLogo {
  return {
    id: row.id as number,
    name: row.name as string,
    sector: row.sector as string,
    logoUrl: row.logo_url as string,
  };
}

function rowToProject(row: Record<string, unknown>): ClientCaseStudy {
  return {
    id: row.id as string,
    name: row.name as string,
    service: row.service as string,
    tagline: row.tagline as string,
    description: row.description as string,
    images: row.images as string[],
    video: (row.video as string | null) ?? undefined,
    stat: row.stat as string,
    category: row.category as string,
    location: row.location as string,
    deliverables: row.deliverables as string[],
    metrics: row.metrics as { label: string; val: string }[],
    clientQuote: (row.client_quote as string | null) ?? undefined,
  };
}

// ---------- Testimonials ----------

export async function listTestimonials(): Promise<Testimonial[]> {
  const sql = getSql();
  const rows = await sql`SELECT * FROM testimonials ORDER BY sort_order ASC, created_at ASC`;
  return rows.map(rowToTestimonial);
}

export async function createTestimonial(input: Testimonial & { sortOrder?: number }) {
  const sql = getSql();
  await sql`
    INSERT INTO testimonials (id, quote, author, role, company, category, rating, initials, sort_order)
    VALUES (${input.id}, ${input.quote}, ${input.author}, ${input.role}, ${input.company}, ${input.category}, ${input.rating}, ${input.initials}, ${input.sortOrder ?? 0})
  `;
}

export async function updateTestimonial(id: string, input: Testimonial) {
  const sql = getSql();
  await sql`
    UPDATE testimonials
    SET quote = ${input.quote}, author = ${input.author}, role = ${input.role},
        company = ${input.company}, category = ${input.category}, rating = ${input.rating},
        initials = ${input.initials}
    WHERE id = ${id}
  `;
}

export async function deleteTestimonial(id: string) {
  const sql = getSql();
  await sql`DELETE FROM testimonials WHERE id = ${id}`;
}

// ---------- Team members ----------

export async function listTeamMembers(): Promise<TeamMember[]> {
  const sql = getSql();
  const rows = await sql`SELECT * FROM team_members ORDER BY sort_order ASC, created_at ASC`;
  return rows.map(rowToTeamMember);
}

export async function createTeamMember(input: Omit<TeamMember, "id"> & { sortOrder?: number }) {
  const sql = getSql();
  const rows = await sql`
    INSERT INTO team_members (name, role, tag, image, bio_intro, bio_body, is_founder, sort_order)
    VALUES (${input.name}, ${input.role}, ${input.tag}, ${input.image}, ${input.bioIntro}, ${input.bioBody}, ${input.isFounder}, ${input.sortOrder ?? 0})
    RETURNING id
  `;
  return rows[0].id as number;
}

export async function updateTeamMember(id: number, input: Omit<TeamMember, "id">) {
  const sql = getSql();
  await sql`
    UPDATE team_members
    SET name = ${input.name}, role = ${input.role}, tag = ${input.tag}, image = ${input.image},
        bio_intro = ${input.bioIntro}, bio_body = ${input.bioBody}, is_founder = ${input.isFounder}
    WHERE id = ${id}
  `;
}

export async function deleteTeamMember(id: number) {
  const sql = getSql();
  await sql`DELETE FROM team_members WHERE id = ${id}`;
}

// ---------- Contact info (singleton) ----------

export async function getContactInfo(): Promise<ContactInfo | null> {
  const sql = getSql();
  const rows = await sql`SELECT * FROM contact_info WHERE id = 1`;
  if (rows.length === 0) return null;
  return rowToContactInfo(rows[0]);
}

export async function upsertContactInfo(input: ContactInfo) {
  const sql = getSql();
  await sql`
    INSERT INTO contact_info (id, phone, whatsapp_number, email, founder_email, address)
    VALUES (1, ${input.phone}, ${input.whatsappNumber}, ${input.email}, ${input.founderEmail}, ${input.address})
    ON CONFLICT (id) DO UPDATE SET
      phone = ${input.phone}, whatsapp_number = ${input.whatsappNumber}, email = ${input.email},
      founder_email = ${input.founderEmail}, address = ${input.address}
  `;
}

// ---------- Social links ----------

export async function listSocialLinks(): Promise<SocialLink[]> {
  const sql = getSql();
  const rows = await sql`SELECT * FROM social_links ORDER BY sort_order ASC, id ASC`;
  return rows.map(rowToSocialLink);
}

export async function createSocialLink(input: Omit<SocialLink, "id"> & { sortOrder?: number }) {
  const sql = getSql();
  const rows = await sql`
    INSERT INTO social_links (platform, handle, url, sort_order)
    VALUES (${input.platform}, ${input.handle}, ${input.url}, ${input.sortOrder ?? 0})
    RETURNING id
  `;
  return rows[0].id as number;
}

export async function updateSocialLink(id: number, input: Omit<SocialLink, "id">) {
  const sql = getSql();
  await sql`
    UPDATE social_links
    SET platform = ${input.platform}, handle = ${input.handle}, url = ${input.url}
    WHERE id = ${id}
  `;
}

export async function deleteSocialLink(id: number) {
  const sql = getSql();
  await sql`DELETE FROM social_links WHERE id = ${id}`;
}

// ---------- Hero slides ----------

export async function listHeroSlides(): Promise<HeroSlide[]> {
  const sql = getSql();
  const rows = await sql`SELECT * FROM hero_slides ORDER BY sort_order ASC, id ASC`;
  return rows.map(rowToHeroSlide);
}

export async function createHeroSlide(input: Omit<HeroSlide, "id"> & { sortOrder?: number }) {
  const sql = getSql();
  const rows = await sql`
    INSERT INTO hero_slides (type, url, caption, sort_order)
    VALUES (${input.type}, ${input.url}, ${input.caption}, ${input.sortOrder ?? 0})
    RETURNING id
  `;
  return rows[0].id as number;
}

export async function updateHeroSlide(id: number, input: Omit<HeroSlide, "id">) {
  const sql = getSql();
  await sql`
    UPDATE hero_slides
    SET type = ${input.type}, url = ${input.url}, caption = ${input.caption}
    WHERE id = ${id}
  `;
}

export async function deleteHeroSlide(id: number) {
  const sql = getSql();
  await sql`DELETE FROM hero_slides WHERE id = ${id}`;
}

// ---------- Client logos ----------

export async function listClientLogos(): Promise<ClientLogo[]> {
  const sql = getSql();
  const rows = await sql`SELECT * FROM client_logos ORDER BY sort_order ASC, id ASC`;
  return rows.map(rowToClientLogo);
}

export async function createClientLogo(input: Omit<ClientLogo, "id"> & { sortOrder?: number }) {
  const sql = getSql();
  const rows = await sql`
    INSERT INTO client_logos (name, sector, logo_url, sort_order)
    VALUES (${input.name}, ${input.sector}, ${input.logoUrl}, ${input.sortOrder ?? 0})
    RETURNING id
  `;
  return rows[0].id as number;
}

export async function updateClientLogo(id: number, input: Omit<ClientLogo, "id">) {
  const sql = getSql();
  await sql`
    UPDATE client_logos
    SET name = ${input.name}, sector = ${input.sector}, logo_url = ${input.logoUrl}
    WHERE id = ${id}
  `;
}

export async function deleteClientLogo(id: number) {
  const sql = getSql();
  await sql`DELETE FROM client_logos WHERE id = ${id}`;
}

// ---------- Projects (portfolio / case studies) ----------

export async function listProjects(): Promise<ClientCaseStudy[]> {
  const sql = getSql();
  const rows = await sql`SELECT * FROM projects ORDER BY sort_order ASC, created_at ASC`;
  return rows.map(rowToProject);
}

export async function createProject(input: ClientCaseStudy & { sortOrder?: number }) {
  const sql = getSql();
  await sql`
    INSERT INTO projects (id, name, service, tagline, description, images, video, stat, category, location, deliverables, metrics, client_quote, sort_order)
    VALUES (
      ${input.id}, ${input.name}, ${input.service}, ${input.tagline}, ${input.description},
      ${JSON.stringify(input.images)}::jsonb, ${input.video ?? null}, ${input.stat}, ${input.category}, ${input.location},
      ${JSON.stringify(input.deliverables)}::jsonb, ${JSON.stringify(input.metrics)}::jsonb, ${input.clientQuote ?? null},
      ${input.sortOrder ?? 0}
    )
  `;
}

export async function updateProject(id: string, input: ClientCaseStudy) {
  const sql = getSql();
  await sql`
    UPDATE projects
    SET name = ${input.name}, service = ${input.service}, tagline = ${input.tagline}, description = ${input.description},
        images = ${JSON.stringify(input.images)}::jsonb, video = ${input.video ?? null}, stat = ${input.stat},
        category = ${input.category}, location = ${input.location},
        deliverables = ${JSON.stringify(input.deliverables)}::jsonb, metrics = ${JSON.stringify(input.metrics)}::jsonb,
        client_quote = ${input.clientQuote ?? null}
    WHERE id = ${id}
  `;
}

export async function deleteProject(id: string) {
  const sql = getSql();
  await sql`DELETE FROM projects WHERE id = ${id}`;
}
