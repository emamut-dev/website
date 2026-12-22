import { GraphQLClient } from "graphql-request";

const endpoint = "https://graphql.datocms.com/";
const rawToken =
  import.meta.env.DATOCMS_TOKEN ??
  globalThis.process?.env?.DATOCMS_TOKEN ??
  "";
const token = String(rawToken).trim();

const client = token
  ? new GraphQLClient(endpoint, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
  : null;

let hasWarnedMissingToken = false;

async function requestOrFallback(query, fallback) {
  if (!client) {
    if (!hasWarnedMissingToken) {
      hasWarnedMissingToken = true;
      console.warn(
        "[DatoCMS] DATOCMS_TOKEN is not configured. Copy .env.example to .env and set your DatoCMS Read-only API token to fetch content."
      );
    }
    return fallback;
  }
  return client.request(query);
}

export async function getFeatures() {
  const query = `
    {
      allFeatures {
        title
        body
        icon
      }
    }
  `;
  const data = await requestOrFallback(query, { allFeatures: [] });
  return data;
}

export async function getPortfolio() {
  const query = `
    {
      allPortfolios(orderBy: position_ASC) {
        title
        link
        activo
        tags
        caption
        image {
          url
        }
      }
    }
  `;
  const data = await requestOrFallback(query, { allPortfolios: [] });
  return data;
}

export async function getSocialNetworks() {
  const query = `
    {
      allSocialNetworks {
        icon
        url
      }

      _allSocialNetworksMeta {
        count
      }
    }
  `;
  const data = await requestOrFallback(query, {
    allSocialNetworks: [],
    _allSocialNetworksMeta: { count: 0 },
  });
  return data;
}

export async function getHomePosts() {
  const query = `
    query MyQuery {
      allBlogs(orderBy: _createdAt_DESC, first: "3") {
        title
        content
        slug
        tags
        thumbnail {
          responsiveImage(imgixParams: {auto: format, w: 500, h: 200, fit: fill}) {
            srcSet
            webpSrcSet
            sizes
            src
            width
            height
            alt
            title
          }
        }
      }
      _allBlogsMeta(filter: {_status: {eq: published}}) {
        count
      }
    }
  `;
  const data = await requestOrFallback(query, {
    allBlogs: [],
    _allBlogsMeta: { count: 0 },
  });
  return data;
}

export async function getArchivePosts() {
  const query = `
    query MyQuery {
      allBlogs(orderBy: _createdAt_DESC) {
        title
        content
        slug
        tags
        thumbnail {
          responsiveImage(imgixParams: {auto: format, w: 500, h: 200, fit: fill}) {
            srcSet
            webpSrcSet
            sizes
            src
            width
            height
            alt
            title
          }
        }
      }
      _allBlogsMeta(filter: {_status: {eq: published}}) {
        count
      }
    }
  `;
  const data = await requestOrFallback(query, {
    allBlogs: [],
    _allBlogsMeta: { count: 0 },
  });
  return data;
}

export async function getPosts() {
  const query = `
    query MyQuery {
      allBlogs(orderBy: _createdAt_DESC) {
        title
        content
        slug
        tags
        thumbnail {
          responsiveImage(imgixParams: {auto: format, w: 1200, h: 600, fit: crop}) {
            srcSet
            webpSrcSet
            sizes
            src
            width
            height
            alt
            title
          }
        }
      }
      _allBlogsMeta(filter: {_status: {eq: published}}) {
        count
      }
    }
  `;
  const data = await requestOrFallback(query, {
    allBlogs: [],
    _allBlogsMeta: { count: 0 },
  });
  return data;
}
