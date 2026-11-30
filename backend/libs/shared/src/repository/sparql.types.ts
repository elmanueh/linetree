import type { TripleRdf } from './triple-rdf';

export interface SparqlBinding {
  subject?: { value: string };
  predicate?: { value: string };
  object?: { value: string };
}

export interface SparqlResponse {
  results: {
    bindings: SparqlBinding[];
  };
}

export interface SparqlResultTriple {
  subject: string | undefined;
  predicate: string | undefined;
  object: string | undefined;
  context: TripleRdf['context'];
}
