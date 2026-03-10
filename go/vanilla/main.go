package main

import (
	"encoding/json"
	"net/http"
)

var deliveries = []map[string]any{{"id": 1, "status": "pending"}}

func deliveriesHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	if r.Method == http.MethodGet {
		_ = json.NewEncoder(w).Encode(deliveries)
		return
	}
	http.Error(w, `{"message":"Not Found"}`, http.StatusNotFound)
}

func main() {
	http.HandleFunc("/deliveries", deliveriesHandler)
	http.ListenAndServe(":8082", nil)
}
