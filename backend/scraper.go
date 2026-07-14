package main

import (
	"math/rand"
	"sync"
	"time"
)

var MockComponents = map[string]Component{
	"cpu-am5-7500f": {ID: "cpu-am5-7500f", Type: "CPU", Name: "AMD Ryzen 7 7500F", Price: 179.99, Store: "Amazon"},
	"gpu-rtx-5060":  {ID: "gpu-rtx-5060", Type: "GPU", Name: "NVIDIA RTX 5060 8GB", Price: 329.99, Store: "Newegg"},
	"mobo-b650":     {ID: "mobo-b650", Type: "Motherboard", Name: "MSI PRO B650-P WIFI", Price: 159.99, Store: "Microcenter"},
}

func mockScrape(store string, compID string, basePrice float64, ch chan<- ScrapeResult, wg *sync.WaitGroup) {
	defer wg.Done()
	time.Sleep(time.Duration(rand.Intn(500)+100) * time.Millisecond)

	fluctuation := (rand.Float64() * 20) - 15 
	newPrice := basePrice + fluctuation

	if newPrice < basePrice*0.8 {
		newPrice = basePrice * 0.8
	}

	ch <- ScrapeResult{
		ComponentID: compID,
		Price:       newPrice,
		Store:       store,
		Error:       nil,
	}
}

func RunScrapingCycle() {
	for {
		var wg sync.WaitGroup
		results := make(chan ScrapeResult, 10)

		stores := []string{"Amazon", "Newegg", "Microcenter"}

		for compID, comp := range MockComponents {
			for _, store := range stores {
				wg.Add(1)
				go mockScrape(store, compID, comp.Price, results, &wg)
			}
		}

		go func() {
			wg.Wait()
			close(results)
		}()

		for res := range results {
			if res.Error == nil {
				CheckAlertThresholds(res)
			}
		}

		time.Sleep(10 * time.Second)
	}
}
