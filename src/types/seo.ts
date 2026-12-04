export type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
};

export type JsonLdNode = Record<string, unknown>;

export type BreadcrumbItem = {
  name: string;
  path: string;
};
