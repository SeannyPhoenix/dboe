package main

import (
	"fmt"

	"github.com/seannyphoenix/dboe/pkg/core/serde"
)

func main() {
	f := float64(123.456)

	b, l, err := serde.Float64.Ser(f)
	if err != nil {
		panic(err)
	}
	fmt.Printf("Serialized bytes: %x\n", b)
	fmt.Printf("Length: %v\n", l)

	f2, l2, err := serde.Float64.De(b)
	if err != nil {
		panic(err)
	}
	fmt.Printf("Deserialized value: %v\n", f2)
	fmt.Printf("Length: %v\n", l2)
}
