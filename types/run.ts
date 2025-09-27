
export interface RunResponse{
  provider: string;
  model: string;
  query: string;
  report: string;
  citations: { [key: string]: any }[];
  metrics: {
    research_costs: number | null;
    latency_ms: number | null;
    errors: string | null;
    num_images: number;
    num_sources: number;
  };
}

export interface Run {
  id: number;
  provider: string;
  model: string;
  query: string;
  report: string;
  source_urls: string[];
  research_sources: { url: string; published?: string | null }[];
  num_images: number;
  num_sources: number;
  research_costs: number | null;
  latency_ms: number | null;
  errors: string | null;
  created_at: string; }