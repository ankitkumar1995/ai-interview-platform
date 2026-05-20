package config

import (
	"log"
	"os"

	"github.com/joho/godotenv"
)

type Config struct {
	PORT string

	REDIS_HOST string
	REDIS_PORT string

	NODE_API_URL string
}

func LoadConfig() *Config {

	err := godotenv.Load()

	if err != nil {
		log.Println(".env not found")
	}

	return &Config{
		PORT:
			getEnv("PORT", "8081"),

		REDIS_HOST:
			getEnv(
				"REDIS_HOST",
				"localhost",
			),

		REDIS_PORT:
			getEnv(
				"REDIS_PORT",
				"6379",
			),

		NODE_API_URL:
			getEnv(
				"NODE_API_URL",
				"http://localhost:8000",
			),
	}
}

func getEnv(
	key string,
	fallback string,
) string {

	value := os.Getenv(key)

	if value == "" {
		return fallback
	}

	return value
}