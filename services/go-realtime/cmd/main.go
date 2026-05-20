package main

import (
	"log"
	"net/http"

	"github.com/ankitkumar1995/ai-interview-platform/go-realtime/internal/config"
	ws "github.com/ankitkumar1995/ai-interview-platform/go-realtime/internal/websocket"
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

	hub := ws.NewHub()

	go hub.Run()

	http.HandleFunc(
		"/health",
		healthHandler,
	)

	http.HandleFunc(
		"/ws",
		func(
			w http.ResponseWriter,
			r *http.Request,
		) {

			ws.ServeWS(
				hub,
				w,
				r,
			)
		},
	)

	log.Println(
		"Realtime server running on :" +
			cfg.PORT,
	)

	log.Fatal(
		http.ListenAndServe(
			":"+cfg.PORT,
			nil,
		),
	)
}