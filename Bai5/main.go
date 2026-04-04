package main

import (
	"fmt"
	"net/http"
)

func main() {
	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintf(w, "Ứng dụng Go đang chạy trong Docker.")
	})

	fmt.Println("Server đang chạy tại cổng 8081...")
	http.ListenAndServe(":8081", nil)
}