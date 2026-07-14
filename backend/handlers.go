package main

import (
	"encoding/json"
	"net/http"
)

func GetBuildPrices(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Access-Control-Allow-Origin", "*")

	build := Build{
		ID:   "build-am5-budget",
		Name: "AM5 1080p Beast",
		Components: []Component{
			MockComponents["cpu-am5-7500f"],
			MockComponents["gpu-rtx-5060"],
			MockComponents["mobo-b650"],
		},
	}

	json.NewEncoder(w).Encode(build)
}
