export interface UserOut {
  id: number;
  email: string;
  created_at: string;
}

export interface Token {
  access_token: string;
  token_type: string;
}

export interface PathEventCreate {
  session_id: string;
  event_type: string;
  page: string;
  product_id?: string;
  search_query?: string;
  timestamp?: string;
}

export interface PathEventOut extends PathEventCreate {
  id: number;
  timestamp: string;
}

export interface CommonPath {
  path: string[];
  count: number;
  conversion_rate: number;
}

export interface DropoffStep {
  page: string;
  entered: number;
  exited: number;
  dropoff_rate: number;
}

export interface SankeyNode {
  name: string;
}

export interface SankeyLink {
  source: number;
  target: number;
  value: number;
}

export interface SankeyData {
  nodes: SankeyNode[];
  links: SankeyLink[];
}

export interface AnalysisSummary {
  total_sessions: number;
  converted_sessions: number;
  conversion_rate: number;
  avg_path_length: number;
  avg_time_to_convert_seconds: number;
}
