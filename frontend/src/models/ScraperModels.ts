export interface Component {
  id: string;
  type: string;
  name: string;
  price: number;
  store: string;
}

export interface Build {
  id: string;
  name: string;
  components: Component[];
}

export interface PriceAlert {
  component_id: string;
  target_price: number;
  current_price: number;
  store: string;
  timestamp: string;
}

export interface PriceHistoryPoint {
  date: string;
  price: number;
}
