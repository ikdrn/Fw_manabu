package main

import "github.com/gin-gonic/gin"

func main() {
	r := gin.Default()
	deliveries := []gin.H{{"id": 1, "status": "pending"}}

	r.GET("/deliveries", func(c *gin.Context) {
		c.JSON(200, deliveries)
	})

	r.POST("/deliveries", func(c *gin.Context) {
		c.JSON(201, gin.H{"message": "created"})
	})

	r.Run(":8083")
}
