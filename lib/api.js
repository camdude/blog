import client, { previewClient } from "./sanity";
import { createImageUrlBuilder } from '@sanity/image-url'

const blogFields = `
    protected,
    isProtected,
    title,
    'coverImage': coverImage.asset->,
    'author': author->{name, 'avatar': avatar.asset->url},
    date,
    description,
    'tags': tags->name,
    'slug': slug.current,
`;

// Excludes password-protected/hidden posts and Sanity draft documents.
// Applies to listing queries only — never to getBlogBySlug, which needs both.
const visibleBlogFilter = `_type == "blog" && protected.isHidden != true && !(_id in path("drafts.**"))`;

const builder = createImageUrlBuilder(client)
const getClient = (preview) => (preview ? previewClient : client);

export function urlFor(source) {
  return builder.image(source);
}

export async function getAllBlogs() {
  const results = await client.fetch(
    `*[${visibleBlogFilter}] | order(date desc) {${blogFields}}`
  );
  return results;
}

// Used by the RSS/Atom/JSON feeds, which can't check a subscriber's cookie,
// so subscriber-only posts are left out entirely.
export async function getAllBlogsWithContent() {
  const results = await client.fetch(
    `*[${visibleBlogFilter} && isProtected != true] | order(date desc) {${blogFields} content[]{..., "asset": asset->, "image": image.asset->, images[]{..., "image": asset->}}}`
  );

  return results;
}

export async function getPaginatedBlogs(
  { offset = 0, date = "desc" } = { offset: 0, date: "desc" }
) {
  const results = await client.fetch(
    `*[${visibleBlogFilter}] | order(date ${date}) {${blogFields}}[${offset}...${offset + 6
    }]`
  );
  return results;
}

export async function getPaginatedBlogsByTag(
  { offset = 0, date = "desc", tag = "" } = { offset: 0, date: "desc", tag: "" }
) {
  const results = await client.fetch(
    `*[${visibleBlogFilter} && tags->name == $tag] | order(date ${date}) {${blogFields}}[${offset}...${offset + 6
    }]`,
    { tag }
  );
  return results;
}

export async function getBlogBySlug(slug, preview) {
  const currentClient = getClient(preview);
  const result = await currentClient
    .fetch(
      `*[_type == "blog" && slug.current == $slug] {
        ${blogFields}
        content[]{..., "asset": asset->, "image": image.asset->, images[]{..., "image": asset->}}
      }`,
      { slug }
    )
    .then((res) => (preview ? (res?.[1] ? res[1] : res[0]) : res?.[0]));

  return result;
}

// Only published tags that at least one listed post uses, so the filter
// dropdown never offers a tag that would show no results.
export async function getAllTags() {
  const results = await client.fetch(
    `*[_type == "tag" && !(_id in path("drafts.**")) && count(*[${visibleBlogFilter} && references(^._id)]) > 0] | order(name asc) {name}`
  );
  return results;
}

export async function getSupport() {
  const results = await client.fetch(`*[_type == "support"]`);
  return results;
}

// Mailchimp can call the webhook several times for one signup, seconds apart.
// The document id comes from the member's Mailchimp id, so repeat calls (even
// simultaneous ones) land on one document and everyone gets the same token.
export async function getOrCreateSubscriber({ name, email, mailchimpId, token }) {
  // Skips the CDN, which could miss a document written a moment ago
  const freshClient = client.withConfig({ useCdn: false })

  // Subscribers added before ids were keyed have random ids, so match by email too
  const existing = await freshClient.fetch(
    `*[_type == "subscriber" && lower(email) == $email] | order(_createdAt asc)[0]{ token }`,
    { email: email.toLowerCase() }
  )

  if (existing?.token) {
    return existing
  }

  const _id = `subscriber-${mailchimpId}`

  await freshClient.createIfNotExists({
    _id,
    _type: 'subscriber',
    name,
    email,
    token,
    active: true,
    mailchimpId,
  })

  // Another call may have created it first, so read back whichever token won
  return freshClient.getDocument(_id)
}

// *** Authentication ***
export async function getSubscriberByToken(token) {
  const results = await client.fetch(
    `*[_type == "subscriber" && token == $token][0]{ _id, email }`,
    { token }
  )
  return results;
}

export async function checkProtection(slug) {
  const results = await client.fetch(
    `*[_type == "blog" && slug.current == $slug][0]{ isProtected, "slug": slug.current }`,
    { slug }
  )
  return results;
}
