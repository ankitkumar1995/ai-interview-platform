package main

import (
	"log"
	"net/http"

	"github.com/ankitkumar1995/ai-interview-platform/go-realtime/internal/config"
)

func healthHandler(
	w http.ResponseWriter,
	r *http.Request,
) {

	w.WriteHeader(http.StatusOK)

	w.Write([]byte("OK"))
}

func main() {
	cfg := config.LoadConfig()

	http.HandleFunc(
		"/health",
		healthHandler,
	)

	log.Println(
		"Realtime server running on :" +
			cfg.PORT,
	)

	log.Fatal(
		http.ListenAndServe(
			":8081",
			nil,
		),
	)
}