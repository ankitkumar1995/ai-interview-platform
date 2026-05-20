package websocket

import (
	"net/http"

	"github.com/google/uuid"
	"github.com/gorilla/websocket"
)

var upgrader =
	websocket.Upgrader{

	CheckOrigin: func(
		r *http.Request,
	) bool {

		return true
	},
}

func ServeWS(
	hub *Hub,
	w http.ResponseWriter,
	r *http.Request,
) {

	conn, err :=
		upgrader.Upgrade(
			w,
			r,
			nil,
		)

	if err != nil {
		return
	}

	client := &Client{
		ID:
			uuid.NewString(),

		UserID:
			r.URL.Query().Get(
				"userId",
			),

		Conn: conn,

		Send:
			make(chan []byte),
	}

	hub.Register <- client

	go WritePump(client)

	go ReadPump(
		hub,
		client,
	)
}