package websocket

import (
	"log"
)

func ReadPump(
	hub *Hub,
	client *Client,
) {

	defer func() {

		hub.Unregister <- client

		client.Conn.Close()
	}()

	for {

		_, message, err :=
			client.Conn.ReadMessage()

		if err != nil {
			break
		}

		log.Println(
			"message:",
			string(message),
		)
	}
}