package main

import (
	"log"
	"net/http"
)

func main() {
	go AlertHub.Run()
	go RunScrapingCycle()

	http.HandleFunc("/api/v1/builds/", func(w http.ResponseWriter, r *http.Request) {
		if r.Method == http.MethodGet {
			GetBuildPrices(w, r)
		} else {
			http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		}
	})

	http.HandleFunc("/ws", ServeWs)

	port := ":8080"
	log.Printf("Server listening on port %s", port)
	log.Fatal(http.ListenAndServe(port, nil))
}
