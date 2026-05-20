package websocket
import "github.com/gorilla/websocket"

func WritePump(
	client *Client,
) {

	defer client.Conn.Close()

	for {

		message, ok :=
			<-client.Send

		if !ok {
			return
		}

		err :=
			client.Conn.WriteMessage(
				websocket.TextMessage,
				message,
			)

		if err != nil {
			return
		}
	}
}