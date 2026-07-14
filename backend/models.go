package main

type Component struct {
	ID    string  `json:"id"`
	Type  string  `json:"type"`
	Name  string  `json:"name"`
	Price float64 `json:"price"`
	Store string  `json:"store"`
}

type PriceAlert struct {
	ComponentID   string  `json:"component_id"`
	TargetPrice   float64 `json:"target_price"`
	CurrentPrice  float64 `json:"current_price"`
	Store         string  `json:"store"`
	Timestamp     string  `json:"timestamp"`
}

type Build struct {
	ID         string      `json:"id"`
	Name       string      `json:"name"`
	Components []Component `json:"components"`
}

type ScrapeResult struct {
	ComponentID string
	Price       float64
	Store       string
	Error       error
}
